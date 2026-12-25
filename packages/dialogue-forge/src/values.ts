/**
 * Value rules shared by conditions, Set Variable nodes and interpolation.
 * They follow JavaScript's rules for the values an export can hold, written
 * out so the Godot and Unity runtimes can match them exactly (runtime spec §5).
 */

const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;

/** A text as a number: decimal only, surrounding spaces ignored, "" is 0, anything else NaN. */
export function parseNumber(text: string): number {
  const t = text.trim();
  if (t === "") return 0;
  return DECIMAL.test(t) ? Number(t) : NaN;
}

/** A condition's value as a number: true 1, false 0, text by `parseNumber`. */
export function asNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string") return parseNumber(value);
  if (value === null || value === undefined) return value === null ? 0 : NaN;
  return NaN;
}

/** A variable's value as a number for comparisons: numbers, and text that isn't blank. Anything else is NaN. */
export function toNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") return parseNumber(value);
  return NaN;
}

/** A value as text, the way conditions compare it. */
export function toText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return formatNumber(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (Array.isArray(value)) return value.map((v) => (v === null || v === undefined ? "" : toText(v))).join(",");
  return "[object Object]";
}

/** Whole numbers without a decimal point; others in their shortest form. */
export function formatNumber(n: number): string {
  return String(n);
}

/** `==` in a condition. Lists and objects are never equal to a condition's value. */
export function looseEquals(a: unknown, b: unknown): boolean {
  if (a === null || a === undefined || b === null || b === undefined) {
    return (a === null || a === undefined) && (b === null || b === undefined);
  }
  if (typeof a === "object" || typeof b === "object") return false;
  if (typeof a === "boolean") return looseEquals(a ? 1 : 0, b);
  if (typeof b === "boolean") return looseEquals(a, b ? 1 : 0);
  if (typeof a === "number" && typeof b === "number") return a === b;
  if (typeof a === "string" && typeof b === "string") return a === b;
  // One number, one string: compare as numbers.
  return asNumber(a) === asNumber(b);
}

/** Whether a value counts as true, for `toggle`: false, 0, NaN and "" don't. */
export function truthy(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0 && !Number.isNaN(value);
  if (typeof value === "string") return value !== "";
  return value !== null && value !== undefined;
}
