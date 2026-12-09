"use client";

import { useGraphStore } from "./useGraphStore";
import { useVariableStore } from "./useVariableStore";
import type {
  ForgeNode,
  DialogueEdge,
  ProjectContent,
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
