import { toText } from "./values.ts";

const TOKEN = /\{([a-zA-Z_][a-zA-Z0-9_.]*)\}/g;

/**
 * Replaces `{name}` and `{name.key.key}` with values (runtime spec §6).
 * Lists show their length, objects "[object]", null nothing. A token that
 * doesn't resolve is left as written.
 */
export function interpolate(text: string, values: Record<string, unknown>): string {
  if (!text || text.indexOf("{") < 0) return text;
  return text.replace(TOKEN, (raw, path: string) => {
    const parts = path.split(".");
    let current: unknown = Object.prototype.hasOwnProperty.call(values, parts[0]) ? values[parts[0]] : undefined;
    for (let i = 1; i < parts.length; i++) {
      if (current === null || current === undefined || typeof current !== "object") return raw;
      current = Object.prototype.hasOwnProperty.call(current, parts[i]) ? (current as Record<string, unknown>)[parts[i]] : undefined;
    }
    if (current === undefined) return raw;
    if (current === null) return "";
    if (Array.isArray(current)) return String(current.length);
    if (typeof current === "object") return "[object]";
    return toText(current);
  });
}
