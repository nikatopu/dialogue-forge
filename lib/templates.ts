import type {
  SerialNode, SerialEdge, ProjectVariable, VariableType, ProjectCharacter, ProjectQuest, ProjectChapter,
  ConditionGroup,
} from "@/types";
import { createCharacter, linkCharactersByName } from "@/lib/characters/library";

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  tags: string[];
  nodes: SerialNode[];
  edges: SerialEdge[];
  variables?: ProjectVariable[];
  /** The template's cast. Every character node links to one of these. */
  characters: ProjectCharacter[];
  /** Quests and chapters (v1.6) the template's nodes use. */
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
}

type CastEntry = Pick<ProjectCharacter, "name" | "description"> & Partial<ProjectCharacter>;

/** Each template's character library, keyed by template id. */
const TEMPLATE_CASTS: Record<string, CastEntry[]> = {
  "npc-conversation": [
    { name: "Innkeeper", description: "Runs the roadside inn. Warm, chatty and always busy.", tags: ["npc", "town"] },
  ],
  "quest-giver": [
    { name: "Elder Maren", description: "Village elder. Asks the player to deal with the wolves.", tags: ["npc", "quest"] },
  ],
  merchant: [
    { name: "Torvin the Trader", description: "Travelling merchant. Haggles hard and never gives credit.", tags: ["npc", "shop"] },
  ],
  "combat-encounter": [
    { name: "Bandit Captain", description: "Leads the ambush. Proud, but knows when a fight is lost.", tags: ["enemy"] },
  ],
  "companion-dialogue": [
    { name: "Lyra", description: "Travelling companion. Loyal, and remembers what the player said.", tags: ["companion"] },
  ],
  tutorial: [
    { name: "Guide", description: "Walks the player through movement, interaction and combat.", tags: ["tutorial"] },
  ],
  cutscene: [
    { name: "Narrator", description: "Off-screen voice that frames the scene.", tags: ["narration"] },
    { name: "Seline", description: "Waited three years for the player to return.", tags: ["npc"] },
    { name: "Player", description: "The player character.", tags: ["player"] },
  ],
  "quest-chain": [
    { name: "Mara", description: "Runs the Bent Nail inn. Lost her grandmother's ring.", tags: ["npc", "quest"] },
    { name: "Narrator", description: "Describes places and what the player finds.", tags: ["narration"] },
    { name: "Fence", description: "Buys anything shiny. Asks no questions.", tags: ["npc", "shop"] },
  ],
  "multi-entry-rpg": [
    { name: "Herald", description: "Opens chapter one with news from the provinces.", tags: ["npc"] },
    { name: "General", description: "Opens chapter two after the battle.", tags: ["npc"] },
    { name: "Oracle", description: "Guards the final trial in chapter three.", tags: ["npc"] },
  ],
};

/** Build a template's cast and link its character nodes to it by name. */
function withCast(template: Omit<ProjectTemplate, "characters">): ProjectTemplate {
  const characters: ProjectCharacter[] = [];
  for (const entry of TEMPLATE_CASTS[template.id] ?? []) {
    const slug = entry.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    characters.push(createCharacter({ ...entry, id: `char-${template.id}-${slug}` }, characters));
  }
  const linked = linkCharactersByName(template.nodes, characters);
  return { ...template, nodes: linked.nodes, characters: linked.characters };
}

/* ── Quest Chain (v1.6): quests and chapters together ───── */

const QC_QUEST = "qc-quest-ring";
const QC_AGREED = "qc-stage-agreed";
const QC_FOUND = "qc-stage-found";
const QC_RETURNED = "qc-stage-returned";
const QC_SOLD = "qc-stage-sold";

function qcLine(id: string, x: number, y: number, name: string, dialogue: string, emotion = ""): SerialNode {
  return { id, type: "character", position: { x, y }, data: { name, dialogue, emotion, portrait: "", attributeSchema: [], attributes: {} } } as SerialNode;
}
function qcAction(id: string, x: number, y: number, data: Record<string, unknown>): SerialNode {
  return { id, type: "action", position: { x, y }, data: { ...data, attributeSchema: [], attributes: {} } } as unknown as SerialNode;
}
function qcStart(id: string, x: number, name: string, chapterId: string): SerialNode {
  return { id, type: "start", position: { x, y: 0 }, data: { name, chapterId } } as SerialNode;
}
function qcEdge(id: string, source: string, target: string, optionText = "", conditionGroup: ConditionGroup | null = null): SerialEdge {
  return { id, source, target, type: "dialogue", data: { optionText, conditions: {}, conditionGroup, metadata: {} } } as SerialEdge;
}
const qcIf = (operator: "questNotStarted" | "questActive" | "questAtStage", value = ""): ConditionGroup =>
  ({ logic: "AND", conditions: [{ variableId: QC_QUEST, operator, value }] });

const QUEST_CHAIN: Omit<ProjectTemplate, "characters"> = {
  id: "quest-chain",
  name: "Quest Chain",
  description: "One quest across three chapters, with a good and a bad ending",
  tags: ["quest", "chapters", "multi-entry"],
  quests: [{
    id: QC_QUEST,
    name: "Mara's Ring",
    description: "Mara, the innkeeper, lost her grandmother's ring. Find it, then return it or sell it.",
    stages: [
      { id: QC_AGREED, name: "Agreed to help", description: "Mara asked the player to look in the cellar." },
      { id: QC_FOUND, name: "Found the ring", description: "The ring was behind the last barrel." },
      { id: QC_RETURNED, name: "Returned the ring", description: "", outcome: "success" },
      { id: QC_SOLD, name: "Sold the ring", description: "Sold to the fence for 50 gold.", outcome: "failure" },
    ],
  }],
  chapters: [
    { id: "qc-ch1", name: "The Inn", description: "Mara asks for help." },
    { id: "qc-ch2", name: "The Cellar", description: "The search." },
    { id: "qc-ch3", name: "The Return", description: "Give the ring back, or sell it." },
  ],
  variables: [
    { id: "qc-var-gold", name: "gold", type: "number", defaultValue: 10, description: "The player's gold" },
  ],
  nodes: [
    // Chapter 1: The Inn
    qcStart("qc-s1", 0, "Arrival", "qc-ch1"),
    qcLine("qc-l1", 0, 140, "Mara", "Traveller! You look like someone who finds things. My grandmother's ring went missing last night.", "worried"),
    qcAction("qc-b1", 0, 320, { actionType: "branch", label: "Help Mara?" }),
    qcAction("qc-a1", -300, 480, { actionType: "setVariable", label: "Start the quest", variableAction: { variableId: QC_QUEST, operation: "advance" } }),
    qcLine("qc-l2", -300, 630, "Mara", "Bless you. I last had it before the ale was delivered. Try the cellar.", "hopeful"),
    qcLine("qc-l3", 0, 480, "Mara", "Then enjoy your stay. If you change your mind, I'll be here.", "sad"),
    qcLine("qc-l4", 300, 480, "Mara", "Thank you. The cellar door is round the back.", "hopeful"),
    qcAction("qc-end1", 0, 800, { actionType: "end", label: "End: The Inn" }),

    // Chapter 2: The Cellar
    qcStart("qc-s2", 700, "Cellar door", "qc-ch2"),
    qcLine("qc-l5", 700, 140, "Narrator", "Barrels, dust and the smell of old ale. Something glints behind the last barrel.", "neutral"),
    qcAction("qc-b2", 700, 320, { actionType: "branch", label: "Search?" }),
    qcAction("qc-a2", 550, 480, { actionType: "setVariable", label: "Found the ring", variableAction: { variableId: QC_QUEST, operation: "set", value: QC_FOUND } }),
    qcLine("qc-l6", 550, 630, "Narrator", "A gold ring, engraved with an M. This must be it.", "neutral"),
    qcAction("qc-end2", 700, 800, { actionType: "end", label: "End: The Cellar" }),

    // Chapter 3: The Return (two entry points)
    qcStart("qc-s3", 1250, "Back at the inn", "qc-ch3"),
    qcLine("qc-l7", 1250, 140, "Mara", "You're back! Please tell me you found it.", "hopeful"),
    qcAction("qc-b3", 1250, 320, { actionType: "branch", label: "Return the ring?" }),
    qcAction("qc-a3", 1100, 480, { actionType: "setVariable", label: "Returned the ring", variableAction: { variableId: QC_QUEST, operation: "set", value: QC_RETURNED } }),
    qcAction("qc-a4", 1100, 630, { actionType: "setVariable", label: "Reward", variableAction: { variableId: "qc-var-gold", operation: "add", value: 20 } }),
    qcLine("qc-l8", 1100, 780, "Mara", "Grandmother's ring! Take these 20 gold, and your room is free whenever you need it.", "happy"),
    qcLine("qc-l9", 1400, 480, "Mara", "Keep looking. Please.", "sad"),
    qcAction("qc-end3", 1250, 950, { actionType: "end", label: "End: The Return" }),

    qcStart("qc-s4", 1750, "The fence", "qc-ch3"),
    qcLine("qc-l10", 1750, 140, "Fence", "Got anything shiny? I pay well. No questions asked.", "sly"),
    qcAction("qc-b4", 1750, 320, { actionType: "branch", label: "Sell the ring?" }),
    qcAction("qc-a5", 1600, 480, { actionType: "setVariable", label: "Sold the ring", variableAction: { variableId: QC_QUEST, operation: "set", value: QC_SOLD } }),
    qcAction("qc-a6", 1600, 630, { actionType: "setVariable", label: "Paid 50 gold", variableAction: { variableId: "qc-var-gold", operation: "add", value: 50 } }),
    qcLine("qc-l11", 1600, 780, "Fence", "Pleasure doing business. You were never here.", "sly"),
    qcAction("qc-end4", 1750, 950, { actionType: "end", label: "End: The fence" }),
  ],
  edges: [
    qcEdge("qc-e1", "qc-s1", "qc-l1"),
    qcEdge("qc-e2", "qc-l1", "qc-b1"),
    qcEdge("qc-e3", "qc-b1", "qc-a1", "I'll find it.", qcIf("questNotStarted")),
    qcEdge("qc-e4", "qc-b1", "qc-l3", "Not my problem.", qcIf("questNotStarted")),
    qcEdge("qc-e5", "qc-b1", "qc-l4", "I'm on it.", qcIf("questActive")),
    qcEdge("qc-e6", "qc-a1", "qc-l2"),
    qcEdge("qc-e7", "qc-l2", "qc-end1"),
    qcEdge("qc-e8", "qc-l3", "qc-end1"),
    qcEdge("qc-e9", "qc-l4", "qc-end1"),

    qcEdge("qc-e10", "qc-s2", "qc-l5"),
    qcEdge("qc-e11", "qc-l5", "qc-b2"),
    qcEdge("qc-e12", "qc-b2", "qc-a2", "Search behind the barrel.", qcIf("questAtStage", QC_AGREED)),
    qcEdge("qc-e13", "qc-b2", "qc-end2", "Leave."),
    qcEdge("qc-e14", "qc-a2", "qc-l6"),
    qcEdge("qc-e15", "qc-l6", "qc-end2"),

    qcEdge("qc-e16", "qc-s3", "qc-l7"),
    qcEdge("qc-e17", "qc-l7", "qc-b3"),
    qcEdge("qc-e18", "qc-b3", "qc-a3", "Here's your ring.", qcIf("questAtStage", QC_FOUND)),
    qcEdge("qc-e19", "qc-b3", "qc-l9", "Not yet.", qcIf("questActive")),
    qcEdge("qc-e20", "qc-a3", "qc-a4"),
    qcEdge("qc-e21", "qc-a4", "qc-l8"),
    qcEdge("qc-e22", "qc-l8", "qc-end3"),
    qcEdge("qc-e23", "qc-l9", "qc-end3"),

    qcEdge("qc-e24", "qc-s4", "qc-l10"),
    qcEdge("qc-e25", "qc-l10", "qc-b4"),
    qcEdge("qc-e26", "qc-b4", "qc-a5", "Sell Mara's ring.", qcIf("questAtStage", QC_FOUND)),
    qcEdge("qc-e27", "qc-b4", "qc-end4", "Nothing today."),
    qcEdge("qc-e28", "qc-a5", "qc-a6"),
    qcEdge("qc-e29", "qc-a6", "qc-l11"),
    qcEdge("qc-e30", "qc-l11", "qc-end4"),
  ],
};

const RAW_TEMPLATES: Omit<ProjectTemplate, "characters">[] = [
  /* ── NPC Conversation ──────────────────────────────────── */
  {
    id: "npc-conversation",
    name: "NPC Conversation",
    description: "Standard NPC greeting with a player choice",
    tags: ["basic", "choice", "npc"],
    nodes: [
      {
        id: "npc-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "npc-greeting",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Innkeeper",
          dialogue: "Welcome, {playerName}! Need a room for the night, or can I get you a drink?",
          emotion: "happy",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "npc-branch",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "branch",
          label: "Player choice",
          choices: [
            { id: "c1", text: "A room, please.", target: "" },
            { id: "c2", text: "Just a drink.", target: "" },
            { id: "c3", text: "Never mind.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "npc-room",
        type: "character",
        position: { x: -240, y: 480 },
        data: {
          name: "Innkeeper",
          dialogue: "That'll be 5 gold. Follow me, I'll show you to your room.",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "npc-drink",
        type: "character",
        position: { x: 0, y: 480 },
        data: {
          name: "Innkeeper",
          dialogue: "Coming right up! Ale or wine?",
          emotion: "happy",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "npc-bye",
        type: "character",
        position: { x: 240, y: 480 },
        data: {
          name: "Innkeeper",
          dialogue: "Safe travels, then. Come back any time!",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "npc-end",
        type: "action",
        position: { x: 0, y: 640 },
        data: {
          actionType: "end",
          label: "End Conversation",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "npc-e1", source: "npc-start", target: "npc-greeting", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "npc-e2", source: "npc-greeting", target: "npc-branch", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "npc-e3", source: "npc-branch", target: "npc-room", type: "dialogue", data: { optionText: "A room, please.", conditions: {}, metadata: {} } },
      { id: "npc-e4", source: "npc-branch", target: "npc-drink", type: "dialogue", data: { optionText: "Just a drink.", conditions: {}, metadata: {} } },
      { id: "npc-e5", source: "npc-branch", target: "npc-bye", type: "dialogue", data: { optionText: "Never mind.", conditions: {}, metadata: {} } },
      { id: "npc-e6", source: "npc-room", target: "npc-end", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "npc-e7", source: "npc-drink", target: "npc-end", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "npc-e8", source: "npc-bye", target: "npc-end", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
    ] as SerialEdge[],
    variables: [
      {
        id: "var-npc-player-name",
        name: "playerName",
        type: "string" as VariableType,
        defaultValue: "Traveler",
        description: "The player's name",
      },
    ],
  },

  /* ── Quest Giver ───────────────────────────────────────── */
  {
    id: "quest-giver",
    name: "Quest Giver",
    description: "Quest offer with accept / decline branching",
    tags: ["quest", "branch", "choice"],
    nodes: [
      {
        id: "qg-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "qg-intro",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Elder Maren",
          dialogue: "Thank the gods you've come! Our village has been plagued by wolves these past weeks. Please, will you help us?",
          emotion: "worried",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-choice",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "branch",
          label: "Accept quest?",
          choices: [
            { id: "c1", text: "I'll handle it.", target: "" },
            { id: "c2", text: "Tell me more.", target: "" },
            { id: "c3", text: "I can't right now.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-accept",
        type: "character",
        position: { x: -280, y: 480 },
        data: {
          name: "Elder Maren",
          dialogue: "Bless you! You've completed {completedQuests.length} quests. The wolves den in the Thornwood, east of the mill. Return when they trouble us no more.",
          emotion: "relieved",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-details",
        type: "character",
        position: { x: 0, y: 480 },
        data: {
          name: "Elder Maren",
          dialogue: "They've taken two of our sheep and injured a farmhand. The pack seems to be led by a large grey wolf.",
          emotion: "worried",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-decline",
        type: "character",
        position: { x: 280, y: 480 },
        data: {
          name: "Elder Maren",
          dialogue: "I understand. Please, if you change your mind — we have little left to offer, but we'd give everything.",
          emotion: "sad",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-set-quest",
        type: "action",
        position: { x: -280, y: 640 },
        data: {
          actionType: "setVariable",
          label: "Start Quest",
          variableAction: { variableId: "qg-var-queststate", operation: "set", value: "started" },
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-quest-start",
        type: "action",
        position: { x: -280, y: 800 },
        data: {
          actionType: "trigger",
          event: "QuestStarted",
          params: { questId: "wolves_of_thornwood" },
          label: "Quest: Wolves of Thornwood",
          executionMode: "immediate",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "qg-end",
        type: "action",
        position: { x: 0, y: 800 },
        data: {
          actionType: "end",
          label: "End Conversation",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "qg-e1", source: "qg-start", target: "qg-intro", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e2", source: "qg-intro", target: "qg-choice", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e3", source: "qg-choice", target: "qg-accept", type: "dialogue", data: { optionText: "I'll handle it.", conditions: {}, conditionGroup: { logic: "AND", conditions: [{ variableId: "qg-var-queststate", operator: "==", value: "none" }] }, metadata: {} } },
      { id: "qg-e4", source: "qg-choice", target: "qg-details", type: "dialogue", data: { optionText: "Tell me more.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e5", source: "qg-choice", target: "qg-decline", type: "dialogue", data: { optionText: "I can't right now.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e6", source: "qg-accept", target: "qg-set-quest", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e6b", source: "qg-set-quest", target: "qg-quest-start", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e7", source: "qg-details", target: "qg-choice", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e8", source: "qg-decline", target: "qg-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "qg-e9", source: "qg-quest-start", target: "qg-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
    ] as SerialEdge[],
    variables: [
      { id: "qg-var-queststate", name: "questState", type: "string", defaultValue: "none", description: "Current state of the wolf quest" },
      {
        id: "var-questgiver-completed",
        name: "completedQuests",
        type: "list" as VariableType,
        defaultValue: [],
        description: "List of completed quest IDs",
      },
    ],
  },

  /* ── Merchant ──────────────────────────────────────────── */
  {
    id: "merchant",
    name: "Merchant",
    description: "Shop dialogue with haggle and browsing",
    tags: ["shop", "branch", "choice"],
    nodes: [
      {
        id: "mr-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "mr-greet",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Torvin the Trader",
          dialogue: "You currently have {gold} gold. See anything you like? Potions, scrolls, and exotic curios — all at a fair price.",
          emotion: "happy",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-choice",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "branch",
          label: "What do you want?",
          choices: [
            { id: "c1", text: "Show me your wares.", target: "" },
            { id: "c2", text: "Can you lower the price?", target: "" },
            { id: "c3", text: "Just browsing.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-shop",
        type: "action",
        position: { x: -280, y: 480 },
        data: {
          actionType: "trigger",
          event: "ShowShop",
          params: {},
          label: "Open Shop UI",
          executionMode: "immediate",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-deduct-gold",
        type: "action",
        position: { x: -280, y: 640 },
        data: {
          actionType: "setVariable",
          label: "Spend Gold",
          variableAction: { variableId: "mr-var-gold", operation: "subtract", value: 5 },
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-no-gold",
        type: "character",
        position: { x: -520, y: 480 },
        data: {
          name: "Torvin the Trader",
          dialogue: "Come back when you've got coin, friend. I don't run a charity.",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-haggle",
        type: "character",
        position: { x: 0, y: 480 },
        data: {
          name: "Torvin the Trader",
          dialogue: "Ha! I'm barely breaking even as it is. Tell you what — bring me a wolf pelt and I'll knock 10% off your next purchase.",
          emotion: "amused",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-browse",
        type: "character",
        position: { x: 280, y: 480 },
        data: {
          name: "Torvin the Trader",
          dialogue: "Take your time, no pressure. I'll be here if anything catches your eye.",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "mr-end",
        type: "action",
        position: { x: 0, y: 800 },
        data: {
          actionType: "end",
          label: "End Conversation",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "mr-e1", source: "mr-start", target: "mr-greet", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e2", source: "mr-greet", target: "mr-choice", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e3", source: "mr-choice", target: "mr-shop", type: "dialogue", data: { optionText: "Show me your wares. (5 gold)", conditions: {}, conditionGroup: { logic: "AND", conditions: [{ variableId: "mr-var-gold", operator: ">=", value: 5 }] }, metadata: {} } },
      { id: "mr-e3b", source: "mr-choice", target: "mr-no-gold", type: "dialogue", data: { optionText: "Show me your wares. (5 gold)", conditions: {}, conditionGroup: { logic: "AND", conditions: [{ variableId: "mr-var-gold", operator: "<", value: 5 }] }, metadata: {} } },
      { id: "mr-e4", source: "mr-choice", target: "mr-haggle", type: "dialogue", data: { optionText: "Can you lower the price?", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e5", source: "mr-choice", target: "mr-browse", type: "dialogue", data: { optionText: "Just browsing.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e6", source: "mr-shop", target: "mr-deduct-gold", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e6b", source: "mr-deduct-gold", target: "mr-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e6c", source: "mr-no-gold", target: "mr-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e7", source: "mr-haggle", target: "mr-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "mr-e8", source: "mr-browse", target: "mr-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
    ] as SerialEdge[],
    variables: [
      { id: "mr-var-gold", name: "gold", type: "number", defaultValue: 100, description: "Player's current gold amount" },
    ],
  },

  /* ── Combat Encounter ──────────────────────────────────── */
  {
    id: "combat-encounter",
    name: "Combat Encounter",
    description: "Pre-combat taunt, fight trigger, victory/defeat branches",
    tags: ["combat", "branch", "trigger"],
    nodes: [
      {
        id: "ce-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Encounter Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "ce-taunt",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Bandit Captain",
          dialogue: "End of the road, stranger. Hand over your coin and maybe I let you walk away.",
          emotion: "aggressive",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-choice",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "branch",
          label: "Player response",
          choices: [
            { id: "c1", text: "I'll never surrender!", target: "" },
            { id: "c2", text: "[Intimidate] Back down, or else.", target: "" },
            { id: "c3", text: "Fine, take it.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-fight",
        type: "action",
        position: { x: -280, y: 480 },
        data: {
          actionType: "trigger",
          event: "StartCombat",
          params: { encounter: "bandit_ambush" },
          executionMode: "immediate",
          label: "Start Combat",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-intimidate-win",
        type: "character",
        position: { x: 0, y: 480 },
        data: {
          name: "Bandit Captain",
          dialogue: "...You've got death in your eyes. Lads, we're done here.",
          emotion: "fearful",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-surrender",
        type: "character",
        position: { x: 280, y: 480 },
        data: {
          name: "Bandit Captain",
          dialogue: "Smart choice. Now get out of my sight.",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-victory",
        type: "character",
        position: { x: -280, y: 640 },
        data: {
          name: "Bandit Captain",
          dialogue: "Ugh… I yield! Just spare me, please!",
          emotion: "defeated",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "ce-end",
        type: "action",
        position: { x: 0, y: 800 },
        data: {
          actionType: "end",
          label: "Scene End",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "ce-e1", source: "ce-start", target: "ce-taunt", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e2", source: "ce-taunt", target: "ce-choice", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e3", source: "ce-choice", target: "ce-fight", type: "dialogue", data: { optionText: "I'll never surrender!", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e4", source: "ce-choice", target: "ce-intimidate-win", type: "dialogue", data: { optionText: "[Intimidate] Back down, or else.", conditions: {}, conditionGroup: { logic: "AND", conditions: [{ variableId: "ce-var-intimidation", operator: ">=", value: 5 }] }, metadata: {} } },
      { id: "ce-e5", source: "ce-choice", target: "ce-surrender", type: "dialogue", data: { optionText: "Fine, take it.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e6", source: "ce-fight", target: "ce-victory", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e7", source: "ce-intimidate-win", target: "ce-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e8", source: "ce-surrender", target: "ce-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "ce-e9", source: "ce-victory", target: "ce-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
    ] as SerialEdge[],
    variables: [
      { id: "ce-var-intimidation", name: "intimidation", type: "number", defaultValue: 3, description: "Player's intimidation skill level" },
    ],
  },

  /* ── Companion Dialogue ────────────────────────────────── */
  {
    id: "companion-dialogue",
    name: "Companion Dialogue",
    description: "Relationship-deepening conversation with a party member",
    tags: ["companion", "relationship", "branch"],
    nodes: [
      {
        id: "cd-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Camp Conversation", attributeSchema: [], attributes: {} },
      },
      {
        id: "cd-open",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Lyra",
          dialogue: "Our bond grows stronger. Trust: {relationship}. You've been staring at that fire for a while. Mind if I join you?",
          emotion: "curious",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-choice1",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "branch",
          label: "Player response",
          choices: [
            { id: "c1", text: "Please, sit.", target: "" },
            { id: "c2", text: "I could use some company.", target: "" },
            { id: "c3", text: "I'd rather be alone.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-warm",
        type: "character",
        position: { x: -240, y: 480 },
        data: {
          name: "Lyra",
          dialogue: "I've been thinking about what you said back in Ashford. You really meant that, didn't you?",
          emotion: "thoughtful",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-company",
        type: "character",
        position: { x: 0, y: 480 },
        data: {
          name: "Lyra",
          dialogue: "I know what it is to feel alone in a crowd. You don't have to carry it all yourself, you know.",
          emotion: "empathetic",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-leave",
        type: "character",
        position: { x: 240, y: 480 },
        data: {
          name: "Lyra",
          dialogue: "Of course. I'm here if you change your mind.",
          emotion: "understanding",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-bond",
        type: "action",
        position: { x: -120, y: 640 },
        data: {
          actionType: "setVariable",
          label: "Relationship +1",
          variableAction: { variableId: "cd-var-relationship", operation: "add", value: 1 },
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-bond-reply",
        type: "character",
        position: { x: -120, y: 800 },
        data: {
          name: "Lyra",
          dialogue: "I'm glad we had this chance to talk. I feel like I understand you better now.",
          emotion: "warm",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cd-end",
        type: "action",
        position: { x: 0, y: 960 },
        data: {
          actionType: "end",
          label: "End Conversation",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "cd-e1", source: "cd-start", target: "cd-open", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e2", source: "cd-open", target: "cd-choice1", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e3", source: "cd-choice1", target: "cd-warm", type: "dialogue", data: { optionText: "Please, sit.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e4", source: "cd-choice1", target: "cd-company", type: "dialogue", data: { optionText: "I could use some company.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e5", source: "cd-choice1", target: "cd-leave", type: "dialogue", data: { optionText: "I'd rather be alone.", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e6", source: "cd-warm", target: "cd-bond", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e7", source: "cd-company", target: "cd-bond", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e8", source: "cd-leave", target: "cd-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e9", source: "cd-bond", target: "cd-bond-reply", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
      { id: "cd-e10", source: "cd-bond-reply", target: "cd-end", type: "dialogue", data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} } },
    ] as SerialEdge[],
    variables: [
      { id: "cd-var-relationship", name: "relationship", type: "number", defaultValue: 0, description: "Relationship score with Lyra (increases with positive choices)" },
    ],
  },

  /* ── Tutorial ──────────────────────────────────────────── */
  {
    id: "tutorial",
    name: "Tutorial Sequence",
    description: "Step-by-step onboarding with UI triggers",
    tags: ["tutorial", "linear", "trigger"],
    nodes: [
      {
        id: "tut-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Tutorial Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "tut-welcome",
        type: "character",
        position: { x: 0, y: 140 },
        data: {
          name: "Guide",
          dialogue: "Welcome to the kingdom! I'm your guide. Let me show you the basics before you head out.",
          emotion: "friendly",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-move",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "trigger",
          event: "HighlightUI",
          params: { target: "movement_controls" },
          executionMode: "immediate",
          label: "Highlight: Movement Controls",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-move-hint",
        type: "character",
        position: { x: 0, y: 460 },
        data: {
          name: "Guide",
          dialogue: "Use WASD or the arrow keys to move. Click to interact with objects highlighted in gold.",
          emotion: "instructive",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-combat",
        type: "action",
        position: { x: 0, y: 620 },
        data: {
          actionType: "trigger",
          event: "HighlightUI",
          params: { target: "combat_button" },
          executionMode: "immediate",
          label: "Highlight: Combat Button",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-combat-hint",
        type: "character",
        position: { x: 0, y: 780 },
        data: {
          name: "Guide",
          dialogue: "When enemies are near, this button lights up. Click it to enter combat stance and defend yourself.",
          emotion: "instructive",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-complete",
        type: "action",
        position: { x: 0, y: 940 },
        data: {
          actionType: "trigger",
          event: "TutorialCompleted",
          params: {},
          executionMode: "immediate",
          label: "Mark Tutorial Complete",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "tut-end",
        type: "action",
        position: { x: 0, y: 1100 },
        data: {
          actionType: "end",
          label: "Begin Adventure",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "tut-e1", source: "tut-start", target: "tut-welcome", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e2", source: "tut-welcome", target: "tut-move", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e3", source: "tut-move", target: "tut-move-hint", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e4", source: "tut-move-hint", target: "tut-combat", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e5", source: "tut-combat", target: "tut-combat-hint", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e6", source: "tut-combat-hint", target: "tut-complete", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "tut-e7", source: "tut-complete", target: "tut-end", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
    ] as SerialEdge[],
  },

  /* ── Cutscene ──────────────────────────────────────────── */
  {
    id: "cutscene",
    name: "Cutscene",
    description: "Cinematic story moment with audio and camera triggers",
    tags: ["cutscene", "linear", "trigger", "audio"],
    nodes: [
      {
        id: "cs-start",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Cutscene Start", attributeSchema: [], attributes: {} },
      },
      {
        id: "cs-fade",
        type: "action",
        position: { x: 0, y: 140 },
        data: {
          actionType: "trigger",
          event: "FadeToBlack",
          params: { duration: "1.5" },
          executionMode: "immediate",
          label: "Fade to Black",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-music",
        type: "action",
        position: { x: 0, y: 300 },
        data: {
          actionType: "trigger",
          event: "PlayMusic",
          params: { track: "revelation_theme" },
          executionMode: "immediate",
          label: "Play: Revelation Theme",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-narrator",
        type: "character",
        position: { x: 0, y: 460 },
        data: {
          name: "Narrator",
          dialogue: "Three years had passed since the fall of the citadel. The world had changed — but not the pain.",
          emotion: "somber",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-reveal",
        type: "character",
        position: { x: 0, y: 620 },
        data: {
          name: "Seline",
          dialogue: "You came back. After everything… you actually came back.",
          emotion: "shocked",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-response",
        type: "character",
        position: { x: 0, y: 780 },
        data: {
          name: "Player",
          dialogue: "I made you a promise. I keep my promises.",
          emotion: "resolute",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-fade-in",
        type: "action",
        position: { x: 0, y: 940 },
        data: {
          actionType: "trigger",
          event: "FadeIn",
          params: { duration: "1.5" },
          executionMode: "immediate",
          label: "Fade In — New Scene",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "cs-end",
        type: "action",
        position: { x: 0, y: 1100 },
        data: {
          actionType: "end",
          label: "Continue to Gameplay",
          attributeSchema: [],
          attributes: {},
        },
      },
    ] as SerialNode[],
    edges: [
      { id: "cs-e1", source: "cs-start", target: "cs-fade", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e2", source: "cs-fade", target: "cs-music", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e3", source: "cs-music", target: "cs-narrator", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e4", source: "cs-narrator", target: "cs-reveal", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e5", source: "cs-reveal", target: "cs-response", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e6", source: "cs-response", target: "cs-fade-in", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "cs-e7", source: "cs-fade-in", target: "cs-end", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
    ] as SerialEdge[],
  },

  /* ── Multi-Entry RPG ───────────────────────────────────── */
  {
    id: "multi-entry-rpg",
    name: "Multi-Entry RPG",
    description: "Multiple start points for chapters or conditional entries",
    tags: ["multi-entry", "branch", "jump"],
    nodes: [
      {
        id: "me-s1",
        type: "start",
        position: { x: -320, y: 0 },
        data: { name: "Chapter 1 Entry", attributeSchema: [], attributes: {} },
      },
      {
        id: "me-s2",
        type: "start",
        position: { x: 0, y: 0 },
        data: { name: "Chapter 2 Entry", attributeSchema: [], attributes: {} },
      },
      {
        id: "me-s3",
        type: "start",
        position: { x: 320, y: 0 },
        data: { name: "Chapter 3 Entry", attributeSchema: [], attributes: {} },
      },
      {
        id: "me-ch1",
        type: "character",
        position: { x: -320, y: 160 },
        data: {
          name: "Herald",
          dialogue: "The kingdom is at peace. For now. But rumours of unrest stir in the eastern provinces.",
          emotion: "neutral",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "me-ch2",
        type: "character",
        position: { x: 0, y: 160 },
        data: {
          name: "General",
          dialogue: "The battle is won, but the war rages on. Report to the command tent immediately.",
          emotion: "urgent",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "me-ch3",
        type: "character",
        position: { x: 320, y: 160 },
        data: {
          name: "Oracle",
          dialogue: "You've come far, traveller. The final trial awaits beyond these doors.",
          emotion: "mysterious",
          portrait: "",
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "me-hub",
        type: "action",
        position: { x: 0, y: 360 },
        data: {
          actionType: "branch",
          label: "Scene fork",
          choices: [
            { id: "c1", text: "Investigate the east.", target: "" },
            { id: "c2", text: "Report to command.", target: "" },
            { id: "c3", text: "Enter the final trial.", target: "" },
          ],
          attributeSchema: [],
          attributes: {},
        },
      },
      {
        id: "me-end1",
        type: "action",
        position: { x: -320, y: 540 },
        data: { actionType: "end", label: "End: Chapter 1", attributeSchema: [], attributes: {} },
      },
      {
        id: "me-end2",
        type: "action",
        position: { x: 0, y: 540 },
        data: { actionType: "end", label: "End: Chapter 2", attributeSchema: [], attributes: {} },
      },
      {
        id: "me-end3",
        type: "action",
        position: { x: 320, y: 540 },
        data: { actionType: "end", label: "End: Chapter 3", attributeSchema: [], attributes: {} },
      },
    ] as SerialNode[],
    edges: [
      { id: "me-e1", source: "me-s1", target: "me-ch1", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e2", source: "me-s2", target: "me-ch2", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e3", source: "me-s3", target: "me-ch3", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e4", source: "me-ch1", target: "me-hub", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e5", source: "me-ch2", target: "me-hub", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e6", source: "me-ch3", target: "me-hub", type: "dialogue", data: { optionText: "", conditions: {}, metadata: {} } },
      { id: "me-e7", source: "me-hub", target: "me-end1", type: "dialogue", data: { optionText: "Investigate the east.", conditions: {}, metadata: {} } },
      { id: "me-e8", source: "me-hub", target: "me-end2", type: "dialogue", data: { optionText: "Report to command.", conditions: {}, metadata: {} } },
      { id: "me-e9", source: "me-hub", target: "me-end3", type: "dialogue", data: { optionText: "Enter the final trial.", conditions: {}, metadata: {} } },
    ] as SerialEdge[],
  },
  QUEST_CHAIN,
];

export const PROJECT_TEMPLATES: ProjectTemplate[] = RAW_TEMPLATES.map(withCast);

/**
 * A template's nodes and edges with variable ids swapped (Set Variable nodes
 * and conditions), for inserting into a project that already has a variable
 * of the same name under another id.
 */
export function remapVariableIds(
  nodes: SerialNode[],
  edges: SerialEdge[],
  ids: Map<string, string>,
): { nodes: SerialNode[]; edges: SerialEdge[] } {
  if (ids.size === 0) return { nodes, edges };
  const swap = (id: string) => ids.get(id) ?? id;
  const remapGroup = (g: ConditionGroup): ConditionGroup => ({
    ...g,
    conditions: g.conditions.map((c) => ("logic" in c ? remapGroup(c) : { ...c, variableId: swap(c.variableId) })),
  });
  return {
    nodes: nodes.map((n) => {
      const action = (n.data as { variableAction?: { variableId: string } }).variableAction;
      if (n.type !== "action" || !action) return n;
      return { ...n, data: { ...n.data, variableAction: { ...action, variableId: swap(action.variableId) } } } as SerialNode;
    }),
    edges: edges.map((e) => (e.data?.conditionGroup
      ? { ...e, data: { ...e.data, conditionGroup: remapGroup(e.data.conditionGroup) } }
      : e)),
  };
}
