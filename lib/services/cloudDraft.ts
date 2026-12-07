"use client";

import { projectService } from "@/lib/services/projectService";
import { ensureProjectPortraits } from "@/lib/services/portraitService";
import type { Json } from "@/lib/supabase/types";
import type { CloudProject, ProjectContent } from "@/types";

/**
 * Save local project content as a new cloud project: graph, characters,
 * settings and variables, with portraits kept in this browser uploaded to the
 * new project. Returns the project and the portrait references that changed
 * (old → new), for callers that keep editing the same content.
 */
export async function saveContentToCloud(
  content: ProjectContent,
  name: string,
  theme?: string | null,
): Promise<{ project: CloudProject; changed: Map<string, string> }> {
  const project = await projectService.create({
    name,
    graph: content as unknown as Json,
    mode: "cloud",
    theme: theme ?? null,
  });
  const { content: uploaded, changed } = await ensureProjectPortraits(content, project.id);
  if (changed.size > 0) await projectService.saveGraph(project.id, uploaded, name);
  return { project, changed };
}
