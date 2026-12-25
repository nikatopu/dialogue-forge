"use client";

import { useCallback, useId, useRef, useState, type ChangeEvent } from "react";
import { FileUp, RotateCcw } from "lucide-react";
import { DialogueError, DialogueRunner, type DialogueEvent, type ProjectInput } from "@/packages/dialogue-forge/src/index";
import { DialoguePlayer } from "@/packages/dialogue-forge/src/react/index";
import demoProject from "@/runtime-spec/fixtures/demo.forge.json";
import style from "./GuidePage.module.scss";

const MAX_LOG = 200;

interface Loaded {
  project: ProjectInput;
  name: string;
  entries: { id: string; name: string }[];
}

function load(project: ProjectInput, name: string): Loaded {
  // Constructing a runner checks the file, so a broken export fails here
  // rather than inside the player.
  const runner = new DialogueRunner(project);
  return { project, name, entries: runner.entryPoints.map((e) => ({ id: e.id, name: e.name || e.id })) };
}

const DEMO = load(demoProject, "the editor's demo project, Visual Novel Example");

function short(text: string, max = 60) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function describe(e: DialogueEvent): { kind: string; text: string } {
  switch (e.type) {
    case "line": {
      const n = e.choices.length;
      return { kind: "line", text: `${e.line.speaker || "(no speaker)"}: “${short(e.line.text)}”${n ? `, ${n} choice${n === 1 ? "" : "s"}` : ""}` };
    }
    case "choices":
      return { kind: "choices", text: `${e.choices.length} on offer, ${e.choices.filter((c) => c.available).length} available` };
    case "trigger":
      return { kind: "trigger", text: `${e.event} (${e.mode})${Object.keys(e.params).length ? ` ${JSON.stringify(e.params)}` : ""}` };
    case "variable":
      return { kind: "variable", text: `${e.name} = ${JSON.stringify(e.value)} (was ${JSON.stringify(e.previous)})` };
    case "quest":
      return { kind: "quest", text: `${e.quest.name}: ${e.quest.stageName || e.quest.stage || "not started"}, ${e.quest.status}` };
    case "action":
      return { kind: "action", text: e.label };
    case "end":
      return { kind: "end", text: e.nodeId ? `at ${e.nodeId}` : "ran out of edges" };
  }
}

/**
 * The live demo on /guides/react (roadmap 1.8-06): the package's own
 * DialoguePlayer playing the editor's demo project, or an export the visitor
 * picks. The file is read in the browser and never leaves it.
 */
export function LiveDemo() {
  const [loaded, setLoaded] = useState<Loaded>(DEMO);
  const [entry, setEntry] = useState<string>(DEMO.entries[0]?.id ?? "");
  const [run, setRun] = useState(0);
  const [log, setLog] = useState<{ n: number; kind: string; text: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const counter = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const entryId = useId();

  const onEvent = useCallback((e: DialogueEvent) => {
    const item = { n: ++counter.current, ...describe(e) };
    setLog((prev) => [item, ...prev].slice(0, MAX_LOG));
  }, []);

  function restart(next: Loaded, nextEntry: string) {
    setLoaded(next);
    setEntry(nextEntry);
    setLog([]);
    setRun((r) => r + 1);
  }

  async function pickFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const next = load(JSON.parse(await file.text()), file.name);
      setError(null);
      restart(next, next.entries[0]?.id ?? "");
    } catch (err) {
      setError(
        err instanceof SyntaxError
          ? `${file.name} isn't JSON.`
          : err instanceof DialogueError
            ? `${file.name} can't be played: ${err.message}`
            : `${file.name} can't be played.`,
      );
    }
  }

  return (
    <div className={style.demo}>
      <div className={style.demoBar}>
        {loaded.entries.length > 1 && (
          <>
            <label htmlFor={entryId}>Start at</label>
            <select
              id={entryId}
              className={style.demoSelect}
              value={entry}
              onChange={(e) => restart(loaded, e.target.value)}
            >
              {loaded.entries.map((e) => (
                <option key={e.id} value={e.id}>{e.name}</option>
              ))}
            </select>
          </>
        )}
        <button type="button" className={style.demoButton} onClick={() => restart(loaded, entry)}>
          <RotateCcw size={13} aria-hidden="true" />
          Restart
        </button>
        <button type="button" className={style.demoButton} onClick={() => fileInput.current?.click()}>
          <FileUp size={13} aria-hidden="true" />
          Play your own export
        </button>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={pickFile}
        />
        {loaded !== DEMO && (
          <button type="button" className={style.demoButton} onClick={() => restart(DEMO, DEMO.entries[0]?.id ?? "")}>
            Back to the demo
          </button>
        )}
      </div>
      <p className={style.demoBar}>
        <span className={style.demoFile} title={loaded.name}>Playing: {loaded.name}</span>
        {error && <span role="alert" className={style.demoError}>{error}</span>}
      </p>

      {/* One player per run: a new key starts it again, with an empty log. */}
      <DialoguePlayer
        key={run}
        project={loaded.project}
        entry={entry || undefined}
        onEvent={onEvent}
        className={style.demoPlayer}
      />

      <div className={style.demoLogHead}>
        <span>Events</span>
      </div>
      <ol className={style.demoLog} aria-label="Events, newest first" aria-live="off">
        {log.length === 0 ? (
          <li>Nothing yet.</li>
        ) : (
          log.map((item) => (
            <li key={item.n}>
              <b>{item.kind}</b> {item.text}
            </li>
          ))
        )}
      </ol>
    </div>
  );
}
