"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge as rfAddEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from "@xyflow/react";
import type {
  ForgeNode,
  DialogueEdge,
  ForgeNodeType,
  CharacterNodeData,
  ActionNodeData,
  StartNodeData,
  AttributeDefinition,
  AttributeType,
  SerialNode,
  SerialEdge,
  ProjectCharacter,
  ProjectSettings,
  ProjectQuest,
  ProjectChapter,
} from "@/types";
import { migrateProject, CURRENT_VERSION } from "@/lib/migrations";
import { localDraftStorage } from "./localDraft";
import {
  createCharacter,
  charactersUsedBy,
  mergeCharacters,
  relinkNodes,
} from "@/lib/characters/library";
import { createQuest } from "@/lib/quests";
import { createChapter } from "@/lib/chapters";
import { newEdge, planBranchOption, planChoiceAfter } from "@/lib/choiceShortcuts";

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function defaultCharacterData(): CharacterNodeData {
  return {
    name: "",
    dialogue: "",
    emotion: "",
    attributeSchema: [],
    attributes: {},
  };
}

function defaultActionData(): ActionNodeData {
  return {
    actionType: "trigger",
    label: "New Action",
    attributeSchema: [],
    attributes: {},
  };
}

function defaultStartData(): StartNodeData {
  return { name: "Entry Point" };
}

function makeNode(type: ForgeNodeType, position: { x: number; y: number }, initialData?: Partial<ActionNodeData>): ForgeNode {
  const id = uid(type);
  return type === "character"
    ? { id, type: "character", position, data: defaultCharacterData() }
    : type === "start"
    ? { id, type: "start", position, data: defaultStartData() }
    : { id, type: "action", position, data: { ...defaultActionData(), ...initialData } };
}

interface GraphSnapshot {
  nodes: ForgeNode[];
  edges: DialogueEdge[];
  characters: ProjectCharacter[];
  quests: ProjectQuest[];
  chapters: ProjectChapter[];
}

type SnapshotSource = Pick<GraphStore, "nodes" | "edges" | "characters" | "quests" | "chapters">;

/** The undoable part of the project, as one history entry. */
function snapshotOf(s: SnapshotSource): GraphSnapshot {
  return { nodes: s.nodes, edges: s.edges, characters: s.characters, quests: s.quests, chapters: s.chapters };
}

/** Push current graph onto the past stack and clear redo */
function snap(
  s: SnapshotSource & Pick<GraphStore, "past">,
): Pick<GraphStore, "past" | "future"> {
  return {
    past: [...s.past.slice(-49), snapshotOf(s)],
    future: [],
  };
}

/** Project content as React Flow nodes, typed by node kind. */
function toForgeNodes(nodes: SerialNode[]): ForgeNode[] {
  return nodes.map((n) =>
    n.type === "character"
      ? ({ ...n, data: n.data as CharacterNodeData } as ForgeNode)
      : n.type === "start"
      ? ({ ...n, data: n.data as StartNodeData } as ForgeNode)
      : ({ ...n, data: n.data as ActionNodeData } as ForgeNode),
  );
}

interface GraphStore {
  nodes: ForgeNode[];
  edges: DialogueEdge[];

  /** The project's character library. Character nodes link to it by `characterId`. */
  characters: ProjectCharacter[];
  /** Quests (v1.6): ordered stages, moved by Set Variable nodes. */
  quests: ProjectQuest[];
  /** Chapters (v1.6), in story order. Start nodes join one by `chapterId`. */
  chapters: ProjectChapter[];
  /** Project-wide settings (validation switches). */
  settings: ProjectSettings;

  /**
   * Bumped by every bulk load (`loadGraph`, `insertGraph`) and never persisted.
   * Lets activation tracking tell a branch the user built from one that
   * arrived with the demo, a template, an import or a cloud project.
   */
  graphLoads: number;

  /* Undo/redo */
  past: GraphSnapshot[];
  future: GraphSnapshot[];
  undo: () => void;
  redo: () => void;
  saveSnapshot: () => void;

  /* Clipboard — stores a subgraph (nodes + edges between them) and the characters it uses */
  clipboard: { nodes: ForgeNode[]; edges: DialogueEdge[]; characters: ProjectCharacter[] } | null;
  copySelected: (nodeIds: string[]) => void;
  pasteSelected: (offset?: { x: number; y: number }) => string[];

  /* Bulk delete */
  removeNodes: (nodeIds: string[], edgeIds?: string[]) => void;

  /* Bulk import (append, remap IDs, offset positions, merge characters by name) */
  insertGraph: (
    nodes: SerialNode[],
    edges: SerialEdge[],
    characters?: ProjectCharacter[],
    /** Quests and chapters the inserted nodes use; added unless the project has them (by id). */
    extra?: { quests?: ProjectQuest[]; chapters?: ProjectChapter[] },
  ) => void;

  /* React Flow change handlers */
  onNodesChange: (changes: NodeChange<ForgeNode>[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  /* Node CRUD */
  addNode: (type: ForgeNodeType, position: { x: number; y: number }, initialData?: Partial<ActionNodeData>) => string;
  /**
   * A node at the end of a connection dropped on empty canvas, connected to
   * the node the drag started from: below it from an output, above it from an
   * input. One undo step.
   */
  addConnectedNode: (
    from: { nodeId: string; handle: "source" | "target" },
    type: ForgeNodeType,
    position: { x: number; y: number },
    initialData?: Partial<ActionNodeData>,
  ) => string;
  /** "Add a choice" after a line or Start (lib/choiceShortcuts). Returns the new Branch's id, or null. One undo step. */
  addChoiceAfter: (nodeId: string) => string | null;
  /** "Add option" on a Branch: a new reply as its next option. Returns the reply's id, or null. One undo step. */
  addBranchOption: (branchId: string) => string | null;
  updateNodeData: (
    id: string,
    patch: Partial<CharacterNodeData | ActionNodeData>,
  ) => void;
  removeNode: (id: string) => void;
  duplicateNode: (id: string) => void;

  /* Attribute schema management */
  addAttribute: (
    nodeId: string,
    def: Omit<AttributeDefinition, "id">,
  ) => string;
  removeAttribute: (nodeId: string, attrId: string) => void;
  renameAttribute: (nodeId: string, attrId: string, name: string) => void;
  changeAttributeType: (
    nodeId: string,
    attrId: string,
    type: AttributeType,
    options?: string[],
  ) => void;
  setAttributeOptions: (
    nodeId: string,
    attrId: string,
    options: string[],
  ) => void;

  /* Attribute value management */
  setAttributeValue: (nodeId: string, attrId: string, value: unknown) => void;

  /* Edge CRUD */
  updateEdgeLabel: (id: string, optionText: string) => void;
  updateEdgeConditions: (id: string, conditionGroup: import("@/types").ConditionGroup | null) => void;
  removeEdge: (id: string) => void;
  setJumpTarget: (sourceId: string, targetId: string | null) => void;

  /* Layout */
  setNodePositions: (
    positions: Record<string, { x: number; y: number }>,
  ) => void;

  /* Character library */
  /**
   * Add a character and return its id. With `speakerOf`, that character line
   * is assigned to the new character in the same undo step.
   */
  addCharacter: (fields: Partial<Omit<ProjectCharacter, "id">>, speakerOf?: string) => string;
  /** Edit a character. A rename is written through to every line it speaks. */
  updateCharacter: (id: string, patch: Partial<Omit<ProjectCharacter, "id">>) => void;
  /**
   * Remove a character. Its lines keep their (now dangling) `characterId` and
   * name, so validation can point at them and undo restores everything.
   */
  removeCharacter: (id: string) => void;
  /** Put a removed character back under its old id, relinking its lines. */
  restoreCharacter: (id: string, name: string) => void;
  /** Set (or clear, with null) the speaker of a character line. */
  setNodeCharacter: (nodeId: string, characterId: string | null) => void;
  setProjectSettings: (patch: Partial<ProjectSettings>) => void;

  /* Quests (v1.6) */
  /** Add a quest (two stages unless given) and return its id. */
  addQuest: (fields?: Partial<Omit<ProjectQuest, "id">>) => string;
  /** Edit a quest; pass `stages` to add, rename, reorder or remove stages. */
  updateQuest: (id: string, patch: Partial<Omit<ProjectQuest, "id">>) => void;
  /**
   * Remove a quest. Nodes and conditions that use it keep pointing at it, so
   * validation can list them and undo brings everything back.
   */
  removeQuest: (id: string) => void;

  /* Chapters (v1.6) */
  addChapter: (name?: string) => string;
  updateChapter: (id: string, patch: Partial<Omit<ProjectChapter, "id">>) => void;
  /** Remove a chapter; its Start nodes are left without one. */
  removeChapter: (id: string) => void;
  /** Move a chapter up (-1) or down (+1) in story order. */
  moveChapter: (id: string, delta: -1 | 1) => void;
  /** Put a Start node in a chapter, or take it out with null. */
  setStartChapter: (nodeId: string, chapterId: string | null) => void;

  /**
   * Swap portrait references (old → new) everywhere, undo history included.
   * Used after an upload moves a browser-only image to the cloud. Not an undo step.
   */
  replacePortraitRefs: (changed: Map<string, string>) => void;

  /* Bulk operations */
  /**
   * Replace nodes and edges, keeping the character library. For edits that
   * rewrite the graph in place (e.g. a variable rename). To open a different
   * project use `loadProject`.
   */
  loadGraph: (nodes: SerialNode[], edges: SerialEdge[]) => void;
  /** Replace everything: open another project, the demo, a template or an import. */
  loadProject: (content: {
    nodes: SerialNode[];
    edges: SerialEdge[];
    characters?: ProjectCharacter[];
    quests?: ProjectQuest[];
    chapters?: ProjectChapter[];
    settings?: ProjectSettings;
  }) => void;
  clearGraph: () => void;
  /**
   * Make one node the canvas selection (or none), with every edge deselected.
   * For selections made outside React Flow (a new node, search, the quest
   * map), so the canvas highlight, Delete and Copy agree with the inspector.
   * Not an undo step.
   */
  selectOnlyNode: (id: string | null) => void;
}

function patchNode(
  nodes: ForgeNode[],
  id: string,
  patchFn: (
    data: CharacterNodeData | ActionNodeData,
  ) => CharacterNodeData | ActionNodeData,
): ForgeNode[] {
  return nodes.map((n) =>
    n.id === id
      ? ({
          ...n,
          data: patchFn(n.data as CharacterNodeData | ActionNodeData),
        } as ForgeNode)
      : n,
  );
}

export const useGraphStore = create<GraphStore>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      characters: [],
      quests: [],
      chapters: [],
      settings: {},
      graphLoads: 0,
      past: [],
      future: [],
      clipboard: null,

      /* ── Undo / redo ── */

      saveSnapshot: () => set((s) => snap(s)),

      undo: () =>
        set((s) => {
          if (s.past.length === 0) return s;
          const prev = s.past[s.past.length - 1];
          return {
            past: s.past.slice(0, -1),
            future: [snapshotOf(s), ...s.future.slice(0, 49)],
            ...prev,
          };
        }),

      redo: () =>
        set((s) => {
          if (s.future.length === 0) return s;
          const next = s.future[0];
          return {
            past: [...s.past.slice(-49), snapshotOf(s)],
            future: s.future.slice(1),
            ...next,
          };
        }),

      /* ── Clipboard ── */

      copySelected: (nodeIds) => {
        const { nodes, edges, characters } = get();
        const nodeSet = new Set(nodeIds);
        const selectedNodes = nodes.filter((n) => nodeSet.has(n.id));
        const selectedEdges = edges.filter(
          (e) => nodeSet.has(e.source) && nodeSet.has(e.target),
        );
        if (selectedNodes.length > 0) {
          set({
            clipboard: {
              nodes: selectedNodes,
              edges: selectedEdges,
              // Carried along so a paste into another project brings its cast.
              characters: charactersUsedBy(selectedNodes, characters),
            },
          });
        }
      },

      pasteSelected: (offset = { x: 40, y: 40 }) => {
        const { clipboard } = get();
        if (!clipboard || clipboard.nodes.length === 0) return [];

        // Same project: every id already resolves, so nothing changes. Another
        // project: characters are matched by name or added.
        const merged = mergeCharacters(get().characters, clipboard.characters);
        const sourceNodes = relinkNodes(clipboard.nodes, merged.idMap);

        const idMap = new Map<string, string>();
        const newNodes: ForgeNode[] = sourceNodes.map((n) => {
          const newId = uid(n.type as string);
          idMap.set(n.id, newId);
          return {
            ...n,
            id: newId,
            position: {
              x: n.position.x + offset.x,
              y: n.position.y + offset.y,
            },
            selected: true,
          };
        });

        const newEdges: DialogueEdge[] = clipboard.edges
          .filter((e) => idMap.has(e.source) && idMap.has(e.target))
          .map((e) => ({
            ...e,
            id: uid("edge"),
            source: idMap.get(e.source)!,
            target: idMap.get(e.target)!,
            selected: true,
          }));

        set((s) => ({
          ...snap(s),
          characters: merged.characters,
          nodes: [
            ...s.nodes.map((n) => ({ ...n, selected: false })),
            ...newNodes,
          ],
          edges: [
            ...s.edges.map((e) => ({ ...e, selected: false })),
            ...newEdges,
          ],
        }));

        return newNodes.map((n) => n.id);
      },

      removeNodes: (nodeIds, edgeIds = []) => {
        const nodeSet = new Set(nodeIds);
        const edgeSet = new Set(edgeIds);
        set((s) => ({
          ...snap(s),
          nodes: s.nodes.filter((n) => !nodeSet.has(n.id)),
          edges: s.edges.filter(
            (e) =>
              !edgeSet.has(e.id) &&
              !nodeSet.has(e.source) &&
              !nodeSet.has(e.target),
          ),
        }));
      },

      /* ── React Flow handlers ── */

      onNodesChange: (changes) =>
        set((s) => ({
          nodes: applyNodeChanges(changes, s.nodes) as ForgeNode[],
        })),

      onEdgesChange: (changes) =>
        set((s) => ({
          edges: applyEdgeChanges(changes, s.edges) as DialogueEdge[],
        })),

      onConnect: (connection) =>
        set((s) => ({
          ...snap(s),
          edges: rfAddEdge(
            {
              ...connection,
              type: "dialogue",
              animated: false,
              data: { optionText: "", conditions: {}, metadata: {} },
            },
            s.edges,
          ) as DialogueEdge[],
        })),

      /* ── Node CRUD ── */

      addNode: (type, position, initialData?) => {
        const node = makeNode(type, position, initialData);
        set((s) => ({
          ...snap(s),
          nodes: [...s.nodes, node],
        }));
        return node.id;
      },

      addConnectedNode: (from, type, position, initialData?) => {
        const node = makeNode(type, position, initialData);
        const edge = from.handle === "source" ? newEdge(uid, from.nodeId, node.id) : newEdge(uid, node.id, from.nodeId);
        set((s) => ({
          ...snap(s),
          nodes: [...s.nodes, node],
          edges: [...s.edges, edge],
        }));
        return node.id;
      },

      addChoiceAfter: (nodeId) => {
        const plan = planChoiceAfter(get().nodes, get().edges, nodeId, uid);
        if (!plan) return null;
        set((s) => ({ ...snap(s), nodes: plan.nodes, edges: plan.edges }));
        return plan.focusId;
      },

      addBranchOption: (branchId) => {
        const plan = planBranchOption(get().nodes, get().edges, branchId, uid);
        if (!plan) return null;
        set((s) => ({ ...snap(s), nodes: plan.nodes, edges: plan.edges }));
        return plan.focusId;
      },

      updateNodeData: (id, patch) =>
        set((s) => ({
          ...snap(s),
          nodes: patchNode(s.nodes, id, (data) => ({ ...data, ...patch })),
        })),

      removeNode: (id) =>
        set((s) => ({
          ...snap(s),
          nodes: s.nodes.filter((n) => n.id !== id),
          edges: s.edges.filter((e) => e.source !== id && e.target !== id),
        })),

      duplicateNode: (id) => {
        const src = get().nodes.find((n) => n.id === id);
        if (!src) return;
        const newId = uid(src.type as string);
        const clone: ForgeNode = {
          ...src,
          id: newId,
          position: { x: src.position.x + 32, y: src.position.y + 32 },
          selected: false,
        };
        set((s) => ({
          ...snap(s),
          nodes: [...s.nodes, clone],
        }));
      },

      /* ── Attribute schema ── */

      addAttribute: (nodeId, def) => {
        const attrId = uid("attr");
        const full: AttributeDefinition = { ...def, id: attrId };
        set((s) => ({
          ...snap(s),
          nodes: patchNode(s.nodes, nodeId, (data) => ({
            ...data,
            attributeSchema: [...(data.attributeSchema ?? []), full],
            attributes: {
              ...data.attributes,
              [attrId]: def.defaultValue ?? getDefaultForType(def.type),
            },
          })),
        }));
        return attrId;
      },

      removeAttribute: (nodeId, attrId) =>
        set((s) => ({
          ...snap(s),
          nodes: patchNode(s.nodes, nodeId, (data) => {
            const rest = { ...data.attributes };
            delete rest[attrId];
            return {
              ...data,
              attributeSchema: (data.attributeSchema ?? []).filter(
                (a) => a.id !== attrId,
              ),
              attributes: rest,
            };
          }),
        })),

      renameAttribute: (nodeId, attrId, name) =>
        set((s) => ({
          nodes: patchNode(s.nodes, nodeId, (data) => ({
            ...data,
            attributeSchema: (data.attributeSchema ?? []).map((a) =>
              a.id === attrId ? { ...a, name } : a,
            ),
          })),
        })),

      changeAttributeType: (nodeId, attrId, type, options) =>
        set((s) => ({
          ...snap(s),
          nodes: patchNode(s.nodes, nodeId, (data) => ({
            ...data,
            attributeSchema: (data.attributeSchema ?? []).map((a) =>
              a.id === attrId
                ? { ...a, type, options: options ?? a.options }
                : a,
            ),
            attributes: {
              ...data.attributes,
              [attrId]: getDefaultForType(type),
            },
          })),
        })),

      setAttributeOptions: (nodeId, attrId, options) =>
        set((s) => ({
          nodes: patchNode(s.nodes, nodeId, (data) => ({
            ...data,
            attributeSchema: (data.attributeSchema ?? []).map((a) =>
              a.id === attrId ? { ...a, options } : a,
            ),
          })),
        })),

      setAttributeValue: (nodeId, attrId, value) =>
        set((s) => ({
          nodes: patchNode(s.nodes, nodeId, (data) => ({
            ...data,
            attributes: { ...data.attributes, [attrId]: value },
          })),
        })),

      /* ── Edges ── */

      updateEdgeLabel: (id, optionText) =>
        set((s) => ({
          edges: s.edges.map((e) =>
            e.id === id
              ? ({ ...e, data: { ...e.data, optionText } } as DialogueEdge)
              : e,
          ),
        })),

      updateEdgeConditions: (id, conditionGroup) =>
        set((s) => ({
          ...snap(s),
          edges: s.edges.map((e) =>
            e.id === id
              ? ({ ...e, data: { ...e.data, conditionGroup } } as DialogueEdge)
              : e,
          ),
        })),

      removeEdge: (id) =>
        set((s) => ({
          ...snap(s),
          edges: s.edges.filter((e) => e.id !== id),
        })),

      setJumpTarget: (sourceId, targetId) =>
        set((s) => {
          const withoutOld = s.edges.filter((e) => e.source !== sourceId);
          const newEdges =
            targetId === null
              ? withoutOld
              : ([
                  ...withoutOld,
                  {
                    id: uid("edge"),
                    source: sourceId,
                    target: targetId,
                    type: "dialogue",
                    animated: false,
                    data: { optionText: "", conditions: {}, metadata: {} },
                  } satisfies DialogueEdge,
                ] as DialogueEdge[]);
          return { ...snap(s), edges: newEdges };
        }),

      /* ── Layout ── */

      setNodePositions: (positions) =>
        set((s) => ({
          ...snap(s),
          nodes: s.nodes.map((n) =>
            positions[n.id] ? { ...n, position: positions[n.id] } : n,
          ),
        })),

      /* ── Character library ── */

      addCharacter: (fields, speakerOf) => {
        const character = createCharacter(fields, get().characters);
        set((s) => ({
          ...snap(s),
          characters: [...s.characters, character],
          nodes: speakerOf
            ? patchNode(s.nodes, speakerOf, (data) => ({
                ...(data as CharacterNodeData),
                characterId: character.id,
                name: character.name,
              }))
            : s.nodes,
        }));
        return character.id;
      },

      updateCharacter: (id, patch) =>
        set((s) => {
          const current = s.characters.find((c) => c.id === id);
          if (!current) return s;
          const next: ProjectCharacter = {
            ...current,
            ...patch,
            name: patch.name !== undefined ? patch.name.trim() : current.name,
          };
          const renamed = next.name !== current.name;
          return {
            ...snap(s),
            characters: s.characters.map((c) => (c.id === id ? next : c)),
            nodes: renamed
              ? s.nodes.map((n) =>
                  n.type === "character" && (n.data as CharacterNodeData).characterId === id
                    ? ({ ...n, data: { ...n.data, name: next.name } } as ForgeNode)
                    : n,
                )
              : s.nodes,
          };
        }),

      removeCharacter: (id) =>
        set((s) => ({
          ...snap(s),
          characters: s.characters.filter((c) => c.id !== id),
        })),

      restoreCharacter: (id, name) =>
        set((s) => {
          if (s.characters.some((c) => c.id === id)) return s;
          return {
            ...snap(s),
            characters: [...s.characters, createCharacter({ id, name }, s.characters)],
          };
        }),

      setNodeCharacter: (nodeId, characterId) =>
        set((s) => {
          const character = characterId
            ? s.characters.find((c) => c.id === characterId)
            : undefined;
          if (characterId && !character) return s;
          return {
            ...snap(s),
            nodes: patchNode(s.nodes, nodeId, (data) => {
              const d = data as CharacterNodeData;
              return character
                ? { ...d, characterId: character.id, name: character.name }
                : { ...d, characterId: undefined, name: "" };
            }),
          };
        }),

      setProjectSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      /* ── Quests ── */

      addQuest: (fields = {}) => {
        const quest = createQuest(fields);
        set((s) => ({ ...snap(s), quests: [...s.quests, quest] }));
        return quest.id;
      },

      updateQuest: (id, patch) =>
        set((s) => {
          if (!s.quests.some((q) => q.id === id)) return s;
          return { ...snap(s), quests: s.quests.map((q) => (q.id === id ? { ...q, ...patch } : q)) };
        }),

      removeQuest: (id) =>
        set((s) => ({ ...snap(s), quests: s.quests.filter((q) => q.id !== id) })),

      /* ── Chapters ── */

      addChapter: (name = "") => {
        const chapter = createChapter(name, get().chapters);
        set((s) => ({ ...snap(s), chapters: [...s.chapters, chapter] }));
        return chapter.id;
      },

      updateChapter: (id, patch) =>
        set((s) => {
          if (!s.chapters.some((c) => c.id === id)) return s;
          return {
            ...snap(s),
            chapters: s.chapters.map((c) =>
              c.id === id ? { ...c, ...patch, name: patch.name !== undefined ? patch.name.trim() : c.name } : c,
            ),
          };
        }),

      removeChapter: (id) =>
        set((s) => ({
          ...snap(s),
          chapters: s.chapters.filter((c) => c.id !== id),
          nodes: s.nodes.map((n) =>
            n.type === "start" && (n.data as StartNodeData).chapterId === id
              ? ({ ...n, data: { ...n.data, chapterId: undefined } } as ForgeNode)
              : n,
          ),
        })),

      moveChapter: (id, delta) =>
        set((s) => {
          const from = s.chapters.findIndex((c) => c.id === id);
          const to = from + delta;
          if (from < 0 || to < 0 || to >= s.chapters.length) return s;
          const chapters = [...s.chapters];
          [chapters[from], chapters[to]] = [chapters[to], chapters[from]];
          return { ...snap(s), chapters };
        }),

      setStartChapter: (nodeId, chapterId) =>
        set((s) => {
          if (chapterId && !s.chapters.some((c) => c.id === chapterId)) return s;
          return {
            ...snap(s),
            nodes: s.nodes.map((n) =>
              n.id === nodeId && n.type === "start"
                ? ({ ...n, data: { ...n.data, chapterId: chapterId ?? undefined } } as ForgeNode)
                : n,
            ),
          };
        }),

      replacePortraitRefs: (changed) =>
        set((s) => {
          if (changed.size === 0) return s;
          const swap = (ref: string | undefined) => (ref ? changed.get(ref) ?? ref : ref);
          const fixCharacters = (list: ProjectCharacter[]) =>
            list.map((c) => ({
              ...c,
              portrait: swap(c.portrait) ?? "",
              emotionPortraits: Object.fromEntries(
                Object.entries(c.emotionPortraits).map(([e, ref]) => [e, swap(ref) ?? ""]),
              ),
            }));
          const fixNodes = (list: ForgeNode[]) =>
            list.map((n) => {
              if (n.type !== "character") return n;
              const p = (n.data as CharacterNodeData).portrait;
              return p && changed.has(p)
                ? ({ ...n, data: { ...n.data, portrait: changed.get(p) } } as ForgeNode)
                : n;
            });
          const fixSnapshot = (snapshot: GraphSnapshot): GraphSnapshot => ({
            ...snapshot,
            nodes: fixNodes(snapshot.nodes),
            characters: fixCharacters(snapshot.characters),
          });
          return {
            characters: fixCharacters(s.characters),
            nodes: fixNodes(s.nodes),
            past: s.past.map(fixSnapshot),
            future: s.future.map(fixSnapshot),
          };
        }),

      /* ── Bulk ── */

      loadGraph: (nodes, edges) =>
        set((s) => ({
          graphLoads: s.graphLoads + 1,
          nodes: toForgeNodes(nodes),
          edges: edges.map((e) => ({ ...e }) as DialogueEdge),
          past: [],
          future: [],
        })),

      loadProject: ({ nodes, edges, characters = [], quests = [], chapters = [], settings = {} }) =>
        set((s) => ({
          graphLoads: s.graphLoads + 1,
          nodes: toForgeNodes(nodes),
          edges: edges.map((e) => ({ ...e }) as DialogueEdge),
          characters,
          quests,
          chapters,
          settings,
          past: [],
          future: [],
        })),

      selectOnlyNode: (id) =>
        set((s) => ({
          nodes: s.nodes.map((n) => ((n.id === id) === !!n.selected ? n : { ...n, selected: n.id === id })),
          edges: s.edges.some((e) => e.selected) ? s.edges.map((e) => (e.selected ? { ...e, selected: false } : e)) : s.edges,
        })),

      clearGraph: () =>
        set((s) => ({
          ...snap(s),
          nodes: [],
          edges: [],
          characters: [],
          quests: [],
          chapters: [],
          settings: {},
        })),

      insertGraph: (newNodes, newEdges, incomingCharacters = [], extra = {}) =>
        set((s) => {
          const questIds = new Set(s.quests.map((q) => q.id));
          const chapterIds = new Set(s.chapters.map((c) => c.id));
          const quests = [...s.quests, ...(extra.quests ?? []).filter((q) => !questIds.has(q.id))];
          const chapters = [...s.chapters, ...(extra.chapters ?? []).filter((c) => !chapterIds.has(c.id))];
          const merged = mergeCharacters(s.characters, incomingCharacters);
          newNodes = relinkNodes(newNodes, merged.idMap);

          const maxY = s.nodes.reduce(
            (m, n) => Math.max(m, n.position.y + 200),
            0,
          );
          const offsetY = s.nodes.length === 0 ? 0 : maxY + 120;

          const idMap: Record<string, string> = {};
          for (const n of newNodes) {
            idMap[n.id] = uid(n.type);
          }

          const mapped: ForgeNode[] = newNodes.map((n) => {
            const id = idMap[n.id];
            const pos = { x: n.position.x, y: n.position.y + offsetY };
            if (n.type === "character")
              return { id, type: "character", position: pos, data: n.data as CharacterNodeData };
            if (n.type === "start")
              return { id, type: "start", position: pos, data: n.data as StartNodeData };
            return { id, type: "action", position: pos, data: n.data as ActionNodeData };
          });

          const mappedEdges: DialogueEdge[] = newEdges.map((e) => ({
            ...e,
            id: uid("e"),
            source: idMap[e.source] ?? e.source,
            target: idMap[e.target] ?? e.target,
          }));

          return {
            ...snap(s),
            graphLoads: s.graphLoads + 1,
            characters: merged.characters,
            quests,
            chapters,
            nodes: [...s.nodes, ...mapped],
            edges: [...s.edges, ...mappedEdges],
          };
        }),
    }),
    {
      name: "dialogue-forge-graph",
      // Skips writes while a cloud project is open, so the local draft survives (B-09).
      storage: localDraftStorage,
      partialize: (s) => ({
        _graphVersion: CURRENT_VERSION,
        characters: s.characters,
        quests: s.quests,
        chapters: s.chapters,
        settings: s.settings,
        nodes: s.nodes.map(({ id, type, position, data }) => ({
          id,
          type,
          position,
          data,
        })),
        edges: s.edges.map(({ id, source, target, type, data }) => ({
          id,
          source,
          target,
          type,
          data,
        })),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as unknown as any),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const raw = state as unknown as {
          _graphVersion?: string;
          nodes?: SerialNode[];
          edges?: SerialEdge[];
          characters?: ProjectCharacter[];
          quests?: ProjectQuest[];
          chapters?: ProjectChapter[];
          settings?: ProjectSettings;
        };
        const { graph, report } = migrateProject(
          {
            version: raw._graphVersion,
            nodes: raw.nodes ?? [],
            edges: raw.edges ?? [],
            characters: raw.characters ?? [],
            quests: raw.quests ?? [],
            chapters: raw.chapters ?? [],
            settings: raw.settings ?? {},
          },
          "local-draft",
        );
        // `state` is the live store (actions included). Don't go through
        // `useGraphStore`: localStorage hydrates synchronously, inside
        // create(), before that constant exists, and zustand swallows the throw.
        if (report.wasModified) {
          state.loadProject({
            nodes: graph.nodes,
            edges: graph.edges,
            characters: graph.characters,
            quests: graph.quests,
            chapters: graph.chapters,
            settings: graph.settings,
          });
        }
      },
    },
  ),
);

function getDefaultForType(type: AttributeType): unknown {
  switch (type) {
    case "text":
      return "";
    case "number":
      return 0;
    case "boolean":
      return false;
    case "dropdown":
      return "";
    case "color":
      return "#6366f1";
    case "list":
      return [];
    case "object":
      return {};
  }
}

export type { AttributeType };
