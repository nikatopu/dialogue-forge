import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { DialogueRunner, type Choice, type DialogueEvent, type Line, type ProjectInput, type Step } from "../runner.ts";
import type { Value } from "../types.ts";

export interface UseDialogueOptions {
  /** A Start node's id or name. Default: the first Start node. */
  entry?: string;
  /** Starting values by variable name, read when the project is loaded. */
  variables?: Record<string, Value>;
  /** Every event, in order: triggers, variable and quest changes, lines, choices, the end. */
  onEvent?: (event: DialogueEvent) => void;
  /** Start as soon as the project is loaded. Default true. */
  autoStart?: boolean;
}

export interface DialogueControls {
  /** The runner, for variables, quests and saving. Null until a project is given. */
  runner: DialogueRunner | null;
  /** What the player sees now. Null before the dialogue starts. */
  step: Step | null;
  /** The current line, or null at a choice step or the end. */
  line: Line | null;
  /** The choices on offer now, available or not. */
  choices: Choice[];
  ended: boolean;
  /** Move past a line with no choices. */
  next: () => void;
  choose: (index: number) => void;
  /** Start again at an entry (default: the one given in the options). Variables keep their values unless `reset` is true. */
  restart: (options?: { entry?: string; reset?: boolean }) => void;
}

const noop = () => () => {};

/**
 * Plays a Dialogue Forge export in React. Pass the same project object (or
 * JSON text) on every render: a new object loads the dialogue again.
 */
export function useDialogue(project: ProjectInput | null | undefined, options: UseDialogueOptions = {}): DialogueControls {
  const { entry, autoStart = true } = options;
  const [initialVariables] = useState(options.variables);
  const runner = useMemo(
    () => (project ? new DialogueRunner(project, { variables: initialVariables }) : null),
    [project, initialVariables],
  );

  const onEvent = useRef(options.onEvent);
  useEffect(() => {
    onEvent.current = options.onEvent;
  });
  useEffect(() => (runner ? runner.on((e) => onEvent.current?.(e)) : undefined), [runner]);

  const subscribe = useCallback((notify: () => void) => (runner ? runner.on(notify) : noop()), [runner]);
  const step = useSyncExternalStore(subscribe, () => runner?.step ?? null, () => null);

  useEffect(() => {
    if (!runner || !autoStart) return;
    runner.start(entry);
    return () => runner.stop();
  }, [runner, entry, autoStart]);

  const next = useCallback(() => {
    if (runner?.step?.kind === "line" && runner.step.choices.length === 0) runner.continue();
  }, [runner]);
  const choose = useCallback((index: number) => {
    const s = runner?.step;
    if (s && s.kind !== "end" && s.choices[index]?.available) runner!.choose(index);
  }, [runner]);
  const restart = useCallback((opts: { entry?: string; reset?: boolean } = {}) => {
    if (!runner) return;
    if (opts.reset) runner.reset();
    runner.start(opts.entry ?? entry);
  }, [runner, entry]);

  return {
    runner,
    step,
    line: step?.kind === "line" ? step.line : null,
    choices: step && step.kind !== "end" ? step.choices : [],
    ended: step?.kind === "end",
    next,
    choose,
    restart,
  };
}

export interface DialoguePlayerProps extends UseDialogueOptions {
  /** The export: parsed JSON, or its text. */
  project: ProjectInput | null | undefined;
  className?: string;
  style?: CSSProperties;
  /** Leave out the built-in look and style the `df-` classes yourself. */
  unstyled?: boolean;
  /** Show choices whose conditions fail, disabled. Default true; false hides them. */
  showLocked?: boolean;
  /** Text for a choice with no option text, and for moving past a line. Default "Continue". */
  continueLabel?: string;
  /** Shown when the dialogue ends. Default "The end". */
  endLabel?: ReactNode;
  /** Default "Play again". Restarting resets the variables. */
  restartLabel?: string;
  /** Turn a portrait value into an image URL, or null for none. Default: URLs and data URLs as they are. */
  portraitSrc?: (portrait: string, line: Line) => string | null;
}

const LOOK: Record<string, CSSProperties> = {
  root: {
    fontFamily: "system-ui, sans-serif", lineHeight: 1.5, color: "var(--df-text, #e8e6f0)",
    background: "var(--df-bg, #17161d)", border: "1px solid var(--df-border, #2c2a36)", borderRadius: 12,
    padding: 20, display: "flex", flexDirection: "column", gap: 14, maxWidth: 640,
  },
  head: { display: "flex", alignItems: "center", gap: 12 },
  portrait: { width: 56, height: 56, borderRadius: "50%", objectFit: "cover", flexShrink: 0 },
  initials: {
    width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", flexShrink: 0,
    fontWeight: 600, background: "var(--df-surface, #24222d)",
  },
  speaker: { fontWeight: 600, margin: 0 },
  emotion: { fontSize: 12, opacity: 0.65, margin: 0 },
  text: { margin: 0, fontSize: 17, whiteSpace: "pre-wrap" },
  choices: { display: "flex", flexDirection: "column", gap: 8, margin: 0, padding: 0, listStyle: "none" },
  button: {
    width: "100%", textAlign: "left", font: "inherit", cursor: "pointer", padding: "10px 14px", borderRadius: 8,
    color: "inherit", background: "var(--df-surface, #24222d)", border: "1px solid var(--df-border, #2c2a36)",
  },
  locked: { opacity: 0.45, cursor: "not-allowed" },
  end: { margin: 0, opacity: 0.8 },
};

function defaultPortraitSrc(portrait: string): string | null {
  return /^(https?:|data:image\/|\/)/.test(portrait) ? portrait : null;
}

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
}

/** A ready-made player: the line, its speaker and portrait, and the choices as buttons. */
export function DialoguePlayer(props: DialoguePlayerProps) {
  const {
    project, className, style, unstyled = false, showLocked = true, continueLabel = "Continue",
    endLabel = "The end", restartLabel = "Play again", portraitSrc = defaultPortraitSrc, ...options
  } = props;
  const d = useDialogue(project, options);
  const look = (key: string): CSSProperties | undefined => (unstyled ? undefined : LOOK[key]);
  const cls = (name: string) => `df-${name}`;

  const choiceButtons = (
    <ul className={cls("choices")} style={look("choices")}>
      {d.choices.map((c) =>
        !c.available && !showLocked ? null : (
          <li key={c.edgeId}>
            <button
              type="button"
              className={cls("choice")}
              disabled={!c.available}
              aria-disabled={!c.available}
              data-available={c.available}
              onClick={() => d.choose(c.index)}
              style={unstyled ? undefined : { ...LOOK.button, ...(c.available ? null : LOOK.locked) }}
            >
              {c.text || continueLabel}
            </button>
          </li>
        ),
      )}
    </ul>
  );

  let body: ReactNode = null;
  if (d.line) {
    const l = d.line;
    const src = l.portrait ? portraitSrc(l.portrait, l) : null;
    body = (
      <>
        {(l.speaker || src) && (
          <div className={cls("head")} style={look("head")}>
            {src ? (
              <img className={cls("portrait")} src={src} alt="" style={look("portrait")} />
            ) : (
              <span className={cls("initials")} aria-hidden style={unstyled ? undefined : { ...LOOK.initials, color: l.color ?? undefined }}>
                {initialsOf(l.speaker)}
              </span>
            )}
            <div>
              <p className={cls("speaker")} style={unstyled ? undefined : { ...LOOK.speaker, color: l.color ?? undefined }}>{l.speaker}</p>
              {l.emotion && <p className={cls("emotion")} style={look("emotion")}>{l.emotion}</p>}
            </div>
          </div>
        )}
        <p className={cls("text")} style={look("text")}>{l.text}</p>
        {d.choices.length > 0 ? choiceButtons : (
          <button type="button" className={cls("continue")} onClick={d.next} style={look("button")}>{continueLabel}</button>
        )}
      </>
    );
  } else if (d.step?.kind === "choices") {
    body = choiceButtons;
  } else if (d.ended) {
    body = (
      <>
        <p className={cls("end")} style={look("end")}>{endLabel}</p>
        <button type="button" className={cls("restart")} onClick={() => d.restart({ reset: true })} style={look("button")}>{restartLabel}</button>
      </>
    );
  }

  return (
    <div className={[cls("player"), className].filter(Boolean).join(" ")} style={unstyled ? style : { ...LOOK.root, ...style }} aria-live="polite">
      {body}
    </div>
  );
}

export type { Choice, DialogueEvent, Line, Step } from "../runner.ts";
