import type {
  CharacterNodeData,
  ProjectChapter,
  ProjectCharacter,
  ProjectContent,
  ProjectQuest,
  ProjectSettings,
  ProjectVariable,
  SerialEdge,
  SerialNode,
} from "@/types";
import { CURRENT_VERSION } from "@/lib/migrations";

/**
 * The `.forge.json` export. Backward compatible: everything older importers
 * read (`nodes[].data.name`, `dialogue`, `emotion`, `portrait`, edges) is
 * still there. v1.5 adds the `characters` array, plus `characterId`,
 * `voLineId` and `audioFile` on character lines. v1.6 adds `quests` and
 * `chapters`, plus `chapterId` on Start nodes. Documented on /how-to-use.
 */
export interface GraphExport {
  version: string;
  name: string;
  exportedAt: string;
  variables: ProjectVariable[];
  characters: ProjectCharacter[];
  quests: ProjectQuest[];
  chapters: ProjectChapter[];
  settings: ProjectSettings;
  nodes: SerialNode[];
  edges: SerialEdge[];
}

export function serializeProject(
  content: ProjectContent,
  name = "Untitled Project",
): GraphExport {
  const names = new Map(content.characters.map((c) => [c.id, c.name]));
  return {
    version: CURRENT_VERSION,
    name,
    exportedAt: new Date().toISOString(),
    variables: content.variables ?? [],
    characters: content.characters,
    quests: content.quests ?? [],
    chapters: content.chapters ?? [],
    settings: content.settings,
    nodes: content.nodes.map(({ id, type, position, data }) => {
      if (type !== "character") return { id, type, position, data };
      // Guarantee `name` matches the library for importers that only read it.
      const d = data as CharacterNodeData;
      const libraryName = d.characterId ? names.get(d.characterId) : undefined;
      return {
        id,
        type,
        position,
        data: libraryName !== undefined && libraryName !== d.name ? { ...d, name: libraryName } : d,
      };
    }),
    edges: content.edges.map(({ id, source, target, type, data }) => ({
      id,
      source,
      target,
      type: type ?? "dialogue",
      data: data ?? { optionText: "", conditions: {}, conditionGroup: null, metadata: {} },
    })),
  };
}

export function downloadJson(payload: GraphExport, filename?: string) {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename ?? `${slugify(payload.name)}.forge.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "project";
}

/**
 * Download the project as a `.forge.json`. Portraits kept only in this
 * browser are embedded as data URLs, so the file is self-contained.
 */
export async function downloadProjectFile(content: ProjectContent, name: string): Promise<void> {
  const { inlineLocalPortraits } = await import("@/lib/characters/portraits");
  downloadJson(serializeProject(await inlineLocalPortraits(content), name));
}
