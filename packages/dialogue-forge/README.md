# dialogue-forge

Play branching dialogue written in [Dialogue Forge (dialogueforge.org)](https://dialogueforge.org) in JavaScript and React. This package plays it; you don't need it to write it. Write and test the dialogue in the browser editor, export a `.forge.json`, and play it in a web game, a visual novel or anything else that runs JavaScript.

- **Plays everything the editor writes:**
  - lines, with speakers, emotions and portraits;
  - choices, with their conditions;
  - variables and `{interpolation}`;
  - quests;
  - jumps;
  - triggers, with their timing.
- **Behaves like the engine plugins:** it's the reference runtime for the [Dialogue Forge runtime spec](https://github.com/nikatopu/dialogue-forge/blob/main/runtime-spec/README.md). The Godot and Unity runtimes pass the same 367 test cases.
- **Headless core, optional React:** `dialogue-forge` has no dependencies. `dialogue-forge/react` adds a hook and a ready-made player, for React 18 or later.
- **Small:** about 15 kB packed, ESM, with TypeScript types.

```bash
npm install dialogue-forge
```

## Play an export (no framework)

```js
import { DialogueRunner } from "dialogue-forge";
import project from "./intro.forge.json" with { type: "json" };   // or fetch() it

const runner = new DialogueRunner(project, {
  variables: { playerName: "Mira" },            // optional starting values, by name
  onEvent: (e) => {
    if (e.type === "trigger" && e.event === "PlayMusic") music.play(e.params.track);
  },
});

let step = runner.start();                       // or runner.start("Chapter 2"): a Start node's name
while (step.kind !== "end") {
  if (step.kind === "line") console.log(`${step.line.speaker}: ${step.line.text}`);
  step = step.choices.length > 0
    ? runner.choose(step.choices.findIndex((c) => c.available))
    : runner.continue();
}
```

A step is one of:
- `{ kind: "line", line, choices }`: show the line. With choices, call `choose(index)`; without, call `continue()`;
- `{ kind: "choices", nodeId, choices }`: a Branch on its own;
- `{ kind: "end", nodeId }`.

A choice has:
- `index` and `edgeId`;
- `text`: `""` when the edge has none, so show "Continue";
- `available`: `false` when its conditions fail;
- `targetId` and `metadata`.

## React

```tsx
import { DialoguePlayer } from "dialogue-forge/react";
import project from "./intro.forge.json";

export function Intro() {
  return <DialoguePlayer project={project} onEvent={(e) => e.type === "trigger" && console.log(e.event)} />;
}
```

`DialoguePlayer` takes these props:
- `entry`, `variables` and `onEvent`;
- `showLocked`: `false` hides locked choices;
- `continueLabel`, `endLabel` and `restartLabel`;
- `portraitSrc`: maps a portrait value to an image URL;
- `className` and `style`;
- `unstyled`: drops the built-in look, so you style the `df-` classes yourself. The built-in look also reads `--df-bg`, `--df-text`, `--df-surface` and `--df-border`.

For your own UI, use the hook:

```tsx
import { useDialogue } from "dialogue-forge/react";

function DialogueBox({ project }) {
  const { line, choices, ended, next, choose, restart } = useDialogue(project);
  if (ended) return <button onClick={() => restart({ reset: true })}>Play again</button>;
  return (
    <div>
      {line && <p><b>{line.speaker}</b> {line.text}</p>}
      {choices.length > 0
        ? choices.map((c) => <button key={c.edgeId} disabled={!c.available} onClick={() => choose(c.index)}>{c.text || "Continue"}</button>)
        : <button onClick={next}>Continue</button>}
    </div>
  );
}
```

Pass the same `project` object on every render (import it, or keep it in state): a new object loads the dialogue again.

## How it plays a graph

- **Lines:** a Character node is a line: the runner stops there.
- **Choices:**
  - Edges with option text are choices.
  - A Branch node always asks.
  - A line followed by a Branch shows the Branch's options as its own choices.
  - Choices whose conditions fail are listed with `available: false`. If none is available, the dialogue ends.
- **Edges without option text** are followed automatically: the first one whose conditions pass.
- **Nodes the player doesn't see:** Start, Trigger, Set Variable, Custom and Jump nodes do their job, then play moves on.
- **Trigger timing:**
  - `immediate` triggers fire when reached;
  - `beforeNext` triggers fire just before the next line;
  - `afterNext` triggers fire when the player leaves the next line.

The [runtime spec](https://github.com/nikatopu/dialogue-forge/blob/main/runtime-spec/README.md) has the details.

## API

| `DialogueRunner` | |
| --- | --- |
| `new DialogueRunner(project, { variables?, onEvent? })` | `project` is the parsed export or its JSON text |
| `start(entry?)`, `continue()`, `choose(index)` | Each returns the new step. A call that isn't possible throws `DialogueError` and changes nothing. |
| `step`, `isRunning`, `stop()` | The step waiting for the player; stop without firing waiting triggers |
| `on(listener)` → unsubscribe | Events: `line`, `choices`, `trigger`, `variable`, `quest`, `action` (Custom actions), `end` |
| `getVariable(name)`, `setVariable(name, value)`, `getVariables()` | By name. `setVariable(questName, stageId)` moves a quest. The game's own changes don't emit events. |
| `getQuest(name)` | `{ id, name, stage, stageName, status }`. `status` is `notStarted`, `active`, `succeeded` or `failed`. |
| `saveState()`, `loadState(state)`, `reset()` | Save variables and quests with your game; restore them; back to defaults |
| `entryPoints`, `defaultEntry()` | The Start nodes |

Variables keep their values from one `start()` to the next, so one runner can carry state through a whole game.

The building blocks are exported too:
- `evaluateCondition` and `evaluateGroup`;
- `interpolate`;
- `applyOperation`;
- `questStatus`;
- the export format's types (`ForgeProject` and the rest).

## Links

- [Dialogue Forge editor](https://dialogueforge.org): free, in the browser
- [Guide and live demo: play branching dialogue in React](https://dialogueforge.org/guides/react)
- [Export format and JSON Schema](https://dialogueforge.org/how-to-use#json-format)
- [Dialogue Forge for Godot](https://github.com/nikatopu/dialogue-forge-godot) and [for Unity](https://github.com/nikatopu/dialogue-forge-unity)

MIT licence. This package and the runtime spec are MIT. The Dialogue Forge editor itself is under FSL-1.1-MIT.
