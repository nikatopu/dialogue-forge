"use client";

/**
 * Which game engine a save/export is destined for.
 *
 * Asked once via a popup the first time a project is saved or exported, then
 * remembered so returning users aren't nagged on every click. "Don't show
 * this again" suppresses the popup for a week from the moment it's checked;
 * without it, the popup returns on the very next save/export.
 *
 * Deliberately a bare localStorage value rather than a Zustand store — same
 * rationale as `lib/launchPreference.ts`: it's read once at the moment of a
 * save/export click, not reactively rendered anywhere.
 */

const ENGINE_PREFERENCE_KEY = "dialogue-forge-engine-preference";

/** How long a "don't show again" answer is honored before asking again. */
const DONT_SHOW_AGAIN_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * "other" predates the longer list: until v1.4.5 it also covered every engine
 * below Unreal, so read older "other" answers with that in mind.
 */
export type ExportEngine =
  | "unity"
  | "godot"
  | "unreal"
  | "gamemaker"
  | "renpy"
  | "rpgmaker"
  | "defold"
  | "web"
  | "custom"
  | "other";

/** What the popup answers: an engine, plus a name if it was "Something else". */
export interface EngineChoice {
  engine: ExportEngine;
  /** Typed after picking "Something else", already passed through `cleanOtherEngine`. */
  otherEngine?: string;
}

/** Long enough for "Adventure Game Studio", short enough to stay a name. */
export const OTHER_ENGINE_MAX_LENGTH = 40;

/**
 * Tidies the optional "which engine?" answer before it is stored or sent.
 *
 * This is the one piece of typed text the funnel analytics carry, so anything
 * that doesn't look like an engine name is dropped rather than trimmed: an
 * email, a link, or a long run of digits such as a phone number.
 */
export function cleanOtherEngine(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const name = raw.replace(/\s+/g, " ").trim().slice(0, OTHER_ENGINE_MAX_LENGTH).trim();
  if (!name) return undefined;
  if (/@|:\/\/|\bwww\.|\d{6,}/i.test(name)) return undefined;
  return name;
}

interface EnginePreference extends EngineChoice {
  /** Epoch ms until which the popup stays suppressed; absent = always ask. */
  dismissedUntil?: number;
}

function read(): EnginePreference | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ENGINE_PREFERENCE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<EnginePreference>;
    if (typeof parsed?.engine !== "string") return null;
    return parsed as EnginePreference;
  } catch {
    return null;
  }
}

/** The last choice the user made, if any — used to preselect the popup. */
export function getLastEngineChoice(): EngineChoice | null {
  const pref = read();
  if (!pref) return null;
  return {
    engine: pref.engine,
    otherEngine: pref.engine === "other" ? cleanOtherEngine(pref.otherEngine) : undefined,
  };
}

/** True if the popup should be shown before the next save/export proceeds. */
export function shouldShowEnginePopup(): boolean {
  const pref = read();
  if (!pref?.dismissedUntil) return true;
  return Date.now() >= pref.dismissedUntil;
}

/**
 * Records the engine choice. When `dontShowAgain` is set, the popup is
 * suppressed for a week from now; otherwise it's asked again next time.
 */
export function setEnginePreference(choice: EngineChoice, dontShowAgain: boolean): void {
  const pref: EnginePreference = {
    engine: choice.engine,
    otherEngine: choice.engine === "other" ? cleanOtherEngine(choice.otherEngine) : undefined,
    dismissedUntil: dontShowAgain ? Date.now() + DONT_SHOW_AGAIN_MS : undefined,
  };
  try {
    window.localStorage.setItem(ENGINE_PREFERENCE_KEY, JSON.stringify(pref));
  } catch {
    /* storage unavailable — the popup just asks again next time */
  }
}
