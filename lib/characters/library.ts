import type { CharacterNodeData, ProjectCharacter } from "@/types";

/**
 * The character library's pure logic: creating, normalising, matching and
 * linking characters, and resolving which portrait a line shows. Shared by the
 * graph store, the v1.5.0 migration, templates, import and export, so the
 * rules live in one place.
 */

/** Accent colours offered for characters; new characters take the first unused one. */
export const CHARACTER_COLORS = [
  "#6366f1", // indigo
  "#f43f5e", // rose
  "#10b981", // emerald
  "#f59e0b", // amber
  "#0ea5e9", // sky
  "#a855f7", // purple
  "#ec4899", // pink
  "#14b8a6", // teal
  "#84cc16", // lime
  "#f97316", // orange
] as const;

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

/** Minimal node shape these helpers need, so they work on React Flow and serialised nodes alike. */
interface NodeLike {
  id: string;
  type?: string;
  data: unknown;
}

/** Case- and whitespace-insensitive key for matching character names. */
export function nameKey(name: string | undefined): string {
  return (name ?? "").trim().toLowerCase();
}

/** Key used for `emotionPortraits`: lower-cased and trimmed. */
export function emotionKey(emotion: string | undefined): string {
  return (emotion ?? "").trim().toLowerCase();
}

export function newCharacterId(): string {
  return `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

/** The first palette colour no existing character uses, cycling once all are taken. */
export function nextCharacterColor(existing: ProjectCharacter[]): string {
  const used = new Set(existing.map((c) => c.color.toLowerCase()));
  return CHARACTER_COLORS.find((c) => !used.has(c)) ?? CHARACTER_COLORS[existing.length % CHARACTER_COLORS.length];
}

export function createCharacter(
  fields: Partial<ProjectCharacter> = {},
  existing: ProjectCharacter[] = [],
): ProjectCharacter {
  return {
    id: fields.id ?? newCharacterId(),
    name: (fields.name ?? "").trim(),
    color: fields.color && HEX_COLOR.test(fields.color) ? fields.color : nextCharacterColor(existing),
    description: fields.description ?? "",
    portrait: fields.portrait ?? "",
    emotionPortraits: fields.emotionPortraits ?? {},
    tags: fields.tags ?? [],
    voiceActor: fields.voiceActor ?? "",
    voiceNotes: fields.voiceNotes ?? "",
  };
}

/**
 * Coerce untrusted input (a cloud row, an imported file) into a valid
 * character, or `null` when it has no usable id.
 */
export function normalizeCharacter(raw: unknown, fallbackColor: string = CHARACTER_COLORS[0]): ProjectCharacter | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || r.id.trim() === "") return null;

  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const emotionPortraits: Record<string, string> = {};
  if (r.emotionPortraits && typeof r.emotionPortraits === "object" && !Array.isArray(r.emotionPortraits)) {
    for (const [emotion, ref] of Object.entries(r.emotionPortraits as Record<string, unknown>)) {
      const key = emotionKey(emotion);
      if (key && typeof ref === "string" && ref.trim()) emotionPortraits[key] = ref;
    }
  }

  return {
    id: r.id,
    name: str(r.name).trim(),
    color: typeof r.color === "string" && HEX_COLOR.test(r.color) ? r.color : fallbackColor,
    description: str(r.description),
    portrait: str(r.portrait),
    emotionPortraits,
    tags: Array.isArray(r.tags) ? r.tags.filter((t): t is string => typeof t === "string" && t.trim() !== "") : [],
    voiceActor: str(r.voiceActor),
    voiceNotes: str(r.voiceNotes),
  };
}

/** Normalise a whole library: drops invalid entries and repeated ids. */
export function normalizeCharacters(raw: unknown): ProjectCharacter[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: ProjectCharacter[] = [];
  for (const item of raw) {
    const c = normalizeCharacter(item, CHARACTER_COLORS[out.length % CHARACTER_COLORS.length]);
    if (!c || seen.has(c.id)) continue;
    seen.add(c.id);
    out.push(c);
  }
  return out;
}

export function findCharacterByName(
  characters: ProjectCharacter[],
  name: string | undefined,
): ProjectCharacter | undefined {
  const key = nameKey(name);
  if (!key) return undefined;
  return characters.find((c) => nameKey(c.name) === key);
}

/**
 * The portrait a line shows: its own override, else the character's portrait
 * for the line's emotion, else the character's default. Empty when none.
 */
export function resolvePortrait(
  character: ProjectCharacter | undefined,
  line: Pick<CharacterNodeData, "portrait" | "emotion">,
): string {
  const override = line.portrait?.trim();
  if (override) return override;
  if (!character) return "";
  return character.emotionPortraits[emotionKey(line.emotion)] || character.portrait || "";
}

/** Up to two initials for the avatar fallback. */
export function initials(name: string | undefined): string {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const letters = words.length === 1 ? words[0].slice(0, 2) : words[0][0] + words[words.length - 1][0];
  return letters.toUpperCase();
}

/** Number of character lines per character id. */
export function characterUsage(nodes: NodeLike[]): Map<string, number> {
  const usage = new Map<string, number>();
  for (const n of nodes) {
    if (n.type !== "character") continue;
    const id = (n.data as CharacterNodeData).characterId;
    if (id) usage.set(id, (usage.get(id) ?? 0) + 1);
  }
  return usage;
}

/** Emotions already used on a character's lines, for suggesting emotion portraits. */
export function emotionsUsedBy(characterId: string, nodes: NodeLike[]): string[] {
  const out = new Set<string>();
  for (const n of nodes) {
    if (n.type !== "character") continue;
    const d = n.data as CharacterNodeData;
    if (d.characterId === characterId && emotionKey(d.emotion)) out.add(emotionKey(d.emotion));
  }
  return [...out].sort();
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "character";
}

/** A readable id derived from the name, made unique against `taken`. */
function stableCharacterId(name: string, taken: Set<string>): string {
  const base = `char-${slug(name)}`;
  let id = base;
  for (let i = 2; taken.has(id); i++) id = `${base}-${i}`;
  taken.add(id);
  return id;
}

/**
 * Link every character line to a library entry by name, creating entries for
 * names the library doesn't have yet. Lines already linked to an existing
 * entry are left alone; lines with no name stay unassigned. Linked lines take
 * the library's spelling of the name.
 *
 * For characters created here, per-line portrait URLs (the pre-v1.5 model) are
 * lifted into the character: a default portrait, plus one per emotion. A line
 * keeps its own portrait only where the character's would show a different
 * image, so every line shows exactly the picture it showed before.
 *
 * Pure and deterministic: the same input always yields the same ids.
 */
export function linkCharactersByName<N extends NodeLike>(
  nodes: N[],
  existing: ProjectCharacter[] = [],
): { nodes: N[]; characters: ProjectCharacter[] } {
  const characters = existing.map((c) => ({ ...c, emotionPortraits: { ...c.emotionPortraits } }));
  const byId = new Map(characters.map((c) => [c.id, c]));
  const taken = new Set(characters.map((c) => c.id));
  const created = new Set<string>();

  const linked = nodes.map((node) => {
    if (node.type !== "character") return node;
    const d = node.data as CharacterNodeData;

    if (d.characterId && byId.has(d.characterId)) {
      const c = byId.get(d.characterId)!;
      return d.name === c.name ? node : { ...node, data: { ...d, name: c.name } };
    }

    const name = (d.name ?? "").trim();
    if (!name) return node;

    let c = findCharacterByName(characters, name);
    if (!c) {
      c = createCharacter({ id: stableCharacterId(name, taken), name }, characters);
      characters.push(c);
      byId.set(c.id, c);
      created.add(c.id);
    }
    return { ...node, data: { ...d, characterId: c.id, name: c.name } };
  });

  if (created.size === 0) return { nodes: linked, characters };

  // Lift per-line portraits into the characters created above.
  for (const c of characters) {
    if (!created.has(c.id)) continue;
    const lines = linked
      .filter((n) => n.type === "character" && (n.data as CharacterNodeData).characterId === c.id)
      .map((n) => n.data as CharacterNodeData)
      .filter((d) => d.portrait?.trim());
    if (lines.length === 0) continue;

    const neutral = lines.find((d) => !emotionKey(d.emotion) || emotionKey(d.emotion) === "neutral");
    c.portrait = (neutral ?? lines[0]).portrait!.trim();
    for (const d of lines) {
      const e = emotionKey(d.emotion);
      const p = d.portrait!.trim();
      if (e && p !== c.portrait && !(e in c.emotionPortraits)) c.emotionPortraits[e] = p;
    }
  }

  const nodesOut = linked.map((node) => {
    if (node.type !== "character") return node;
    const d = node.data as CharacterNodeData;
    if (!d.characterId || !created.has(d.characterId) || !d.portrait?.trim()) return node;
    const c = byId.get(d.characterId)!;
    const fromLibrary = resolvePortrait(c, { emotion: d.emotion });
    return fromLibrary === d.portrait.trim() ? { ...node, data: { ...d, portrait: "" } } : node;
  });

  return { nodes: nodesOut, characters };
}

/**
 * Merge characters arriving with inserted or pasted nodes into a library.
 * An incoming character whose name matches an existing one maps onto it;
 * others are added (with a fresh id if theirs is taken). Returns the merged
 * library and a map from incoming ids to library ids.
 */
export function mergeCharacters(
  target: ProjectCharacter[],
  incoming: ProjectCharacter[],
): { characters: ProjectCharacter[]; idMap: Map<string, string> } {
  const characters = [...target];
  const ids = new Set(characters.map((c) => c.id));
  const idMap = new Map<string, string>();

  for (const c of incoming) {
    const match = findCharacterByName(characters, c.name);
    if (match) {
      idMap.set(c.id, match.id);
      continue;
    }
    const id = ids.has(c.id) ? newCharacterId() : c.id;
    ids.add(id);
    characters.push({ ...c, id });
    idMap.set(c.id, id);
  }
  return { characters, idMap };
}

/** Point character lines at new library ids; lines with no mapping are untouched. */
export function relinkNodes<N extends NodeLike>(nodes: N[], idMap: Map<string, string>): N[] {
  if (idMap.size === 0) return nodes;
  return nodes.map((node) => {
    if (node.type !== "character") return node;
    const d = node.data as CharacterNodeData;
    const next = d.characterId ? idMap.get(d.characterId) : undefined;
    return next && next !== d.characterId ? { ...node, data: { ...d, characterId: next } } : node;
  });
}

/** Characters referenced by the given nodes. */
export function charactersUsedBy(nodes: NodeLike[], characters: ProjectCharacter[]): ProjectCharacter[] {
  const ids = new Set<string>();
  for (const n of nodes) {
    if (n.type === "character") {
      const id = (n.data as CharacterNodeData).characterId;
      if (id) ids.add(id);
    }
  }
  return characters.filter((c) => ids.has(c.id));
}

/** Common emotions, offered alongside the ones a project already uses. */
export const COMMON_EMOTIONS = ["neutral", "happy", "sad", "angry", "afraid", "surprised", "thoughtful"];

/**
 * The next free voice-over line ID for a speaker, e.g. `ELDER_VOSS_004`:
 * the speaker's name in capitals plus one more than the highest number
 * already used with that prefix.
 */
export function suggestVoLineId(speakerName: string, nodes: NodeLike[]): string {
  const prefix = (speakerName.trim() || "LINE").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "") || "LINE";
  const pattern = new RegExp(`^${prefix}_(\\d+)$`);
  let highest = 0;
  for (const n of nodes) {
    if (n.type !== "character") continue;
    const match = (n.data as CharacterNodeData).voLineId?.trim().toUpperCase().match(pattern);
    if (match) highest = Math.max(highest, Number(match[1]));
  }
  return `${prefix}_${String(highest + 1).padStart(3, "0")}`;
}
