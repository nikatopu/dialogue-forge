import type {
  SerialNode, SerialEdge, ProjectVariable, ProjectCharacter, ProjectSettings,
  ProjectQuest, ProjectChapter,
} from "@/types";

export type ProjectVersion = string;

export const CURRENT_VERSION: ProjectVersion = "1.6.0";

export interface VersionedGraph {
  version: ProjectVersion;
  nodes: SerialNode[];
  edges: SerialEdge[];
  variables?: ProjectVariable[];
  characters?: ProjectCharacter[];
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
  settings?: ProjectSettings;
  metadata?: Record<string, unknown>;
}

export interface Migration {
  from: ProjectVersion;
  to: ProjectVersion;
  up: (graph: VersionedGraph) => VersionedGraph;
}

export interface MigrationReport {
  originalVersion: ProjectVersion;
  finalVersion: ProjectVersion;
  appliedMigrations: string[];
  repairs: string[];
  removedNodes: number;
  removedEdges: number;
  wasModified: boolean;
}
