"use client";

import { createClient } from "@/lib/supabase/client";
import { PLANS } from "@/lib/billing/plans";
import type { CloudProject } from "@/types";
import type { Json, ProjectInsert, ProjectUpdate } from "@/lib/supabase/types";
import { migrateProject, CURRENT_VERSION } from "@/lib/migrations";
import { ensureProjectPortraits } from "@/lib/services/portraitService";

/* ─── Helpers ─────────────────────────────────────────────── */

function toCloudProject(row: {
  id: string;
  user_id: string;
  name: string;
  graph: unknown;
  preview_image: string | null;
  mode: string;
  is_template: boolean;
  theme?: string | null;
  created_at: string;
  updated_at: string;
}): CloudProject {
  const graph = (row.graph as Partial<CloudProject["graph"]>) ?? {};
  const nodes = (graph.nodes ?? []) as CloudProject["graph"]["nodes"];
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    graph: {
      nodes,
      edges: (graph.edges ?? []) as CloudProject["graph"]["edges"],
      variables: Array.isArray(graph.variables) ? graph.variables : undefined,
      characters: Array.isArray(graph.characters) ? graph.characters : undefined,
      settings: graph.settings,
    },
    nodeCount: nodes.length,
    previewImage: row.preview_image,
    mode: row.mode as CloudProject["mode"],
    isTemplate: row.is_template,
    theme: row.theme ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Columns needed to render the project dashboard — deliberately excludes `graph`. */
const LIST_COLUMNS =
  "id,user_id,name,node_count,preview_image,mode,is_template,theme,created_at,updated_at";

/** List rows never carry the full graph — `graph` is a placeholder, `nodeCount` is real. */
function toCloudProjectSummary(row: {
  id: string;
  user_id: string;
  name: string;
  node_count: number | null;
  preview_image: string | null;
  mode: string;
  is_template: boolean;
  theme?: string | null;
  created_at: string;
  updated_at: string;
}): CloudProject {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    graph: { nodes: [], edges: [] },
    nodeCount: row.node_count ?? 0,
    previewImage: row.preview_image,
    mode: row.mode as CloudProject["mode"],
    isTemplate: row.is_template,
    theme: row.theme ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/* ─── Graph size guard ────────────────────────────────────────────────────
 * Fails fast, before uploading, when the database would refuse the save.
 * The database decides (projects_graph_size_check and the
 * enforce_project_size trigger); this mirrors its rule so an oversized
 * project isn't re-uploaded on every autosave just to be rejected.
 */

/** The largest project any plan allows: the database's absolute ceiling. */
const MAX_GRAPH_BYTES = Math.max(...Object.values(PLANS).map((p) => p.limits.projectBytes));

/**
 * Size of each project as last loaded or saved here. A project over the
 * plan's limit (after a downgrade) can still be saved as long as it doesn't
 * grow, the same rule as the database's.
 */
const lastSavedBytes = new Map<string, number>();

function graphBytes(graph: unknown): number {
  return graph == null ? 0 : new TextEncoder().encode(JSON.stringify(graph)).length;
}

/**
 * `limitBytes` is the user's plan limit. Without one only the absolute
 * ceiling is checked here, and the database applies the plan.
 */
function assertGraphSize(bytes: number, limitBytes = MAX_GRAPH_BYTES, previousBytes = 0): void {
  const limit = Math.min(limitBytes, MAX_GRAPH_BYTES);
  if (bytes > limit && bytes > previousBytes) {
    throw new Error(
      `This project is too large to save (${(bytes / 1024 / 1024).toFixed(1)} MB; your plan allows ${limit / 1024 / 1024} MB). Split it into smaller projects.`,
    );
  }
}

/**
 * Run the migration pipeline on a raw graph from the database.
 * Returns the migrated graph and whether it was modified (needs re-saving).
 *
 * `variables` stays undefined when the stored graph never had any: projects
 * saved before v1.5 kept their variables only in the browser, and the editor
 * must not mistake that for "this project has no variables".
 */
function migrateGraph(
  projectId: string,
  raw: unknown,
): { graph: CloudProject["graph"]; wasModified: boolean } {
  const hadVariables =
    !!raw && typeof raw === "object" && Array.isArray((raw as Record<string, unknown>).variables);
  const { graph, report } = migrateProject(raw, projectId);
  return {
    graph: {
      version: graph.version,
      nodes: graph.nodes,
      edges: graph.edges,
      variables: hadVariables ? graph.variables : undefined,
      characters: graph.characters ?? [],
      settings: graph.settings ?? {},
    },
    wasModified: report.wasModified,
  };
}

/* ─── Plan limits ─────────────────────────────────────────── */

/** Free plan's cloud projects. Plan-aware code uses useProjectStore's cloudProjectLimit(). */
export const FREE_PLAN_CLOUD_LIMIT = PLANS.free.limits.cloudProjects ?? 5;

/* ─── CRUD ────────────────────────────────────────────────── */

export const projectService = {
  /**
   * List all projects for the current user, newest first.
   * Deliberately excludes `graph` — the dashboard only needs metadata plus
   * the DB-maintained `node_count`, not the full node/edge payload of every
   * project. Call `get(id)` for the full graph of one project.
   */
  async list(): Promise<CloudProject[]> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("projects")
      .select(LIST_COLUMNS)
      .order("updated_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(toCloudProjectSummary);
  },

  /** Get a single project by ID — runs migration pipeline before returning */
  async get(id: string): Promise<CloudProject | null> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error) return null;

    const project = toCloudProject(data);
    lastSavedBytes.set(id, graphBytes(data.graph));
    const { graph, wasModified } = migrateGraph(id, data.graph);

    project.graph = graph;

    // Silently persist the repaired/migrated graph back to the cloud
    if (wasModified) {
      try {
        const supabaseInner = createClient();
        await supabaseInner
          .from("projects")
          .update({ graph: project.graph as unknown as Json })
          .eq("id", id);
      } catch {
        // Non-fatal — editor still gets the migrated data
      }
    }

    return project;
  },

  /** Create a new project */
  async create(
    payload: Omit<ProjectInsert, "user_id">,
    limitBytes?: number,
  ): Promise<CloudProject> {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    // Stamp version on new projects
    const graph = payload.graph as Record<string, unknown> | undefined;
    // `version` goes last so a stale version on the incoming graph cannot
    // survive the stamp.
    const stampedGraph = graph
      ? { ...graph, version: CURRENT_VERSION }
      : { nodes: [], edges: [], version: CURRENT_VERSION };
    const bytes = graphBytes(stampedGraph);
    assertGraphSize(bytes, limitBytes);

    const { data, error } = await supabase
      .from("projects")
      .insert({ ...payload, graph: stampedGraph as unknown as Json, user_id: user.id })
      .select()
      .single();

    if (error) throw error;
    lastSavedBytes.set(data.id, bytes);
    return toCloudProject(data);
  },

  /** Update an existing project */
  async update(id: string, patch: ProjectUpdate): Promise<CloudProject> {
    const bytes = "graph" in patch ? graphBytes(patch.graph) : null;
    if (bytes !== null) assertGraphSize(bytes, undefined, lastSavedBytes.get(id));
    const supabase = createClient();
    const { data, error } = await supabase
      .from("projects")
      .update(patch)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    if (bytes !== null) lastSavedBytes.set(id, bytes);
    return toCloudProject(data);
  },

  /**
   * Save project content (used by autosave): nodes, edges, variables,
   * characters and settings. Always stamps the current graph version.
   */
  async saveGraph(
    id: string,
    graph: CloudProject["graph"],
    name: string,
    limitBytes?: number,
  ): Promise<void> {
    const supabase = createClient();
    const versionedGraph = { ...graph, version: CURRENT_VERSION };
    const bytes = graphBytes(versionedGraph);
    assertGraphSize(bytes, limitBytes, lastSavedBytes.get(id));
    const { error } = await supabase
      .from("projects")
      .update({ graph: versionedGraph as unknown as Json, name })
      .eq("id", id);

    if (error) throw error;
    lastSavedBytes.set(id, bytes);
  },

  /** Delete a project */
  async delete(id: string): Promise<void> {
    const supabase = createClient();
    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },

  /** Duplicate a project */
  async duplicate(id: string): Promise<CloudProject> {
    const original = await projectService.get(id);
    if (!original) throw new Error("Project not found");

    const copy = await projectService.create({
      name: `${original.name} (copy)`,
      graph: original.graph as unknown as ProjectInsert["graph"],
      mode: "cloud",
    });

    // Give the copy its own portrait files, so deleting the original can't break it.
    const g = original.graph;
    const content = {
      nodes: g.nodes,
      edges: g.edges,
      variables: g.variables,
      characters: g.characters ?? [],
      settings: g.settings ?? {},
    };
    try {
      const { content: copied, changed } = await ensureProjectPortraits(content, copy.id);
      if (changed.size > 0) await projectService.saveGraph(copy.id, copied, copy.name);
    } catch {
      // Non-fatal: the copy still points at the original's portraits.
    }
    return copy;
  },

  /** Count cloud projects for the current user (for plan limits) */
  async countCloud(): Promise<number> {
    const supabase = createClient();
    const { count, error } = await supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("mode", "cloud");

    if (error) return 0;
    return count ?? 0;
  },
};
