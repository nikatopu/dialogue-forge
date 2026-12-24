"use client";

import { useGraphStore } from "./useGraphStore";
import { useVariableStore } from "./useVariableStore";
import { useEditorStore } from "./useEditorStore";
import { holdLocalDraft, releaseLocalDraft } from "./localDraft";
import { migrateProject } from "@/lib/migrations";
import type {
  ForgeNode,
  DialogueEdge,
  ProjectChapter,
  ProjectCharacter,
  ProjectContent,
  ProjectQuest,
  ProjectSettings,
  ProjectVariable,
  SerialNode,
  SerialEdge,
} from "@/types";

/**
 * A project's content lives in two stores: the graph store (nodes, edges,
 * characters, settings) and the variable store. These helpers move a whole
 * project in or out at once, so no load path forgets a part of it.
 */

/**
 * Open a project's content in the editor.
 *
 * `variables` is optional on purpose. Cloud projects saved before v1.5 never
 * stored their variables: the editor showed whatever the browser's variable
 * list held. For those, the current list is kept, and the next autosave
 * writes it into the project, instead of wiping it.
 */
export function applyProjectContent(content: Partial<ProjectContent> & Pick<ProjectContent, "nodes" | "edges">): void {
  useGraphStore.getState().loadProject({
    nodes: content.nodes,
    edges: content.edges,
    characters: content.characters ?? [],
    quests: content.quests ?? [],
    chapters: content.chapters ?? [],
    settings: content.settings ?? {},
  });
  if (content.variables) useVariableStore.getState().setVariables(content.variables);
}

/**
 * Open a cloud project in the editor without touching the local draft
 * (B-09). The draft is held: the stores show the cloud project, but nothing
 * is written to the draft's localStorage keys until `restoreLocalDraft`.
 */
export function openCloudProjectContent(
  content: Partial<ProjectContent> & Pick<ProjectContent, "nodes" | "edges">,
): void {
  holdLocalDraft(useEditorStore.getState().projectName);
  applyProjectContent(content);
}

/** The draft's persisted stores, as zustand's JSON storage writes them. */
interface StoredGraph {
  _graphVersion?: string;
  nodes?: SerialNode[];
  edges?: SerialEdge[];
  characters?: ProjectCharacter[];
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
  settings?: ProjectSettings;
}

function readStoredState<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return (JSON.parse(raw) as { state?: T }).state ?? null;
  } catch {
    return null;
  }
}

/**
 * Leave a cloud project: put the local draft back in the editor, exactly as
 * it was saved before the project opened, with an empty undo history (so
 * undo can't step back into the cloud project). Synchronous on purpose:
 * going straight from one cloud project to another holds the draft again
 * right after this, and must see the draft's name, not the last project's.
 */
export function restoreLocalDraft(): void {
  const name = releaseLocalDraft();
  if (name === null) return;

  const stored = readStoredState<StoredGraph>("dialogue-forge-graph");
  if (stored) {
    const { graph } = migrateProject(
      {
        version: stored._graphVersion,
        nodes: stored.nodes ?? [],
        edges: stored.edges ?? [],
        characters: stored.characters ?? [],
        quests: stored.quests ?? [],
        chapters: stored.chapters ?? [],
        settings: stored.settings ?? {},
      },
      "local-draft",
    );
    useGraphStore.getState().loadProject({
      nodes: graph.nodes,
      edges: graph.edges,
      characters: graph.characters,
      quests: graph.quests,
      chapters: graph.chapters,
      settings: graph.settings,
    });
  } else {
    useGraphStore.getState().loadProject({ nodes: [], edges: [] });
  }

  const storedVariables = readStoredState<{ variables?: ProjectVariable[] }>("dialogue-forge-variables");
  useVariableStore.getState().setVariables(storedVariables?.variables ?? []);
  useEditorStore.getState().setProjectName(name);
}

/** The project open in the editor, in its saved (serialisable) form. */
export function readProjectContent(): ProjectContent {
  const { nodes, edges, characters, quests, chapters, settings } = useGraphStore.getState();
  const { variables } = useVariableStore.getState();
  return {
    nodes: toSerialNodes(nodes),
    edges: toSerialEdges(edges),
    variables,
    characters,
    quests,
    chapters,
    settings,
  };
}

/** Empty the editor: graph, cast, quests, chapters, settings and variables. */
export function clearProjectContent(): void {
  useGraphStore.getState().clearGraph();
  useVariableStore.getState().clearVariables();
  // The local draft starts over, so its name does too. A cloud project keeps
  // its name: clearing its content shouldn't rename it.
  const editor = useEditorStore.getState();
  if (!editor.currentProjectId) editor.setProjectName("Untitled Project");
}

/** Strip React Flow's runtime fields (selection, measured size) from nodes. */
export function toSerialNodes(nodes: ForgeNode[]): SerialNode[] {
  return nodes.map(({ id, type, position, data }) => ({
    id,
    type: type as SerialNode["type"],
    position,
    data,
  }));
}

export function toSerialEdges(edges: DialogueEdge[]): SerialEdge[] {
  return edges.map(({ id, source, target, type, data }) => ({
    id,
    source,
    target,
    type: type ?? "dialogue",
    data: data ?? { optionText: "", conditions: {}, conditionGroup: null, metadata: {} },
  }));
}
