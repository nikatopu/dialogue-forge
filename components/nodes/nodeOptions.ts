import { Flag, User, GitBranch, Zap, SkipForward, Square } from "lucide-react";
import type { ForgeNodeType, ActionType } from "@/types";

/**
 * The kinds of node a person can add in one tap: the mobile "Add Node" sheet,
 * and the menu that opens when a connection is dropped on empty canvas.
 */
export interface NodeOption {
  label: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  borderColor: string;
  nodeType: ForgeNodeType;
  actionType?: ActionType;
}

export const NODE_OPTIONS: NodeOption[] = [
  { label: "Start",     description: "Entry point for a dialogue flow",  icon: Flag,      iconColor: "var(--accent-teal)", iconBg: "oklch(0.5 0.15 180 / 15%)",  borderColor: "oklch(0.5 0.15 180 / 25%)", nodeType: "start" },
  { label: "Character", description: "A line of spoken dialogue",         icon: User,      iconColor: "var(--accent-indigo)", iconBg: "oklch(0.52 0.255 262 / 15%)", borderColor: "oklch(0.52 0.255 262 / 25%)", nodeType: "character" },
  { label: "Branch",    description: "Present choices to the player",     icon: GitBranch, iconColor: "var(--accent-orange)",  iconBg: "oklch(0.52 0.18 50 / 15%)",  borderColor: "oklch(0.52 0.18 50 / 25%)", nodeType: "action", actionType: "branch" },
  { label: "Trigger",   description: "Fire a game event",                 icon: Zap,       iconColor: "var(--accent-green)", iconBg: "oklch(0.52 0.18 155 / 15%)", borderColor: "oklch(0.52 0.18 155 / 25%)", nodeType: "action", actionType: "trigger" },
  { label: "Jump",      description: "Redirect flow to another node",     icon: SkipForward,iconColor: "var(--accent-blue)", iconBg: "oklch(0.52 0.18 220 / 15%)", borderColor: "oklch(0.52 0.18 220 / 25%)", nodeType: "action", actionType: "jump" },
  { label: "End",       description: "Terminate this dialogue path",      icon: Square,    iconColor: "var(--accent-rose)", iconBg: "oklch(0.52 0.22 355 / 15%)", borderColor: "oklch(0.52 0.22 355 / 25%)", nodeType: "action", actionType: "end" },
];

/** Initial data for an action option, as `addNode` takes it. */
export function optionData(opt: NodeOption) {
  return opt.actionType ? { actionType: opt.actionType, label: `New ${opt.label}` } : undefined;
}
