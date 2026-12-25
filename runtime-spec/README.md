# Dialogue Forge runtime spec

How a runtime plays a Dialogue Forge export (`.forge.json`). The Godot addon, the Unity package and the npm package (`dialogue-forge`) all follow it, and all of them pass the test cases in [`cases/`](cases).

- **Spec version:** 1.0, for export format 1.6.0. Older 1.x exports also play: see §2.
- **Reference runtime:** [`packages/dialogue-forge`](../packages/dialogue-forge) (TypeScript).
- **Licence:** MIT ([LICENSE](LICENSE)). Copy the cases into your own runtime's tests.

Where this spec and the editor's Preview differ, the differences are listed in §12.

---

## 1. The model in one paragraph

A runner holds a project, a state (one value per variable and per quest), and a position. Calling `start` moves it through the graph until it reaches something the player has to see. That's either a **line** (a Character node, maybe with choices) or a **choice step** (a Branch node, or any node whose edges carry option text). The runner then waits. `continue()` moves past a line that has no choices. `choose(i)` picks a choice. Along the way, the runner reports **events**: lines, choices, triggers, variable changes, quest changes, custom actions and the end. The game draws the UI and reacts to the events; the runner never touches the screen.

## 2. Loading

A runtime reads these fields and ignores everything else:

| Field | Used for |
| --- | --- |
| `nodes[]`: `id`, `type`, `data` | the graph (`position` isn't used) |
| `edges[]`: `id`, `source`, `target`, `data.optionText`, `data.conditionGroup`, `data.metadata` | exits and choices, in file order |
| `variables[]`: `id`, `name`, `defaultValue` | initial state, interpolation |
| `characters[]`: `id`, `name`, `color`, `portrait`, `emotionPortraits` | speakers and portraits |
| `quests[]`: `id`, `name`, `stages[]` (`id`, `name`, `outcome`) | quest state and conditions |

Be lenient:
- Any of the arrays can be missing: treat it as empty. Only `nodes` and `edges` are required.
- Any string field can be missing: treat it as `""`.
- `edge.data` can be missing: no option text, no conditions.
- A missing or `null` `conditionGroup` means the edge has no conditions. The legacy `conditions` field is always ignored.
- A trigger whose `event` is missing or blank uses its `label` as the event name. A missing `executionMode` means `immediate`. Files from before format 1.2 are like this.

Files written by format 1.0 to 1.5 play this way. To bring an old file fully up to date, open it in the editor and export it again.

## 3. Traversal

### 3.1 Where play starts

`start(entry)` takes a node id, or the name of a Start node. If both could match, the id wins. An entry that matches neither is refused.

With no entry given, play starts at the first Start node in file order. A file with no Start node starts at the first node, in file order, that no edge leads to. If every node has an incoming edge, it starts at the first node.

`start` keeps the current variable and quest values, so a game can run several conversations on one runner and carry state across them. It clears any triggers still waiting from an earlier run (§4). For a fresh state, call `reset()`.

### 3.2 What each node does when the runner reaches it

| Node | Effect | Then |
| --- | --- | --- |
| Start | none | its exits (§3.3) |
| Character | presents a **line** (§3.4) | waits for the player |
| Action: `branch` | none | always a choice step, even with one option or options without text |
| Action: `trigger` | fires or queues its event (§4) | its exits |
| Action: `setVariable` | applies `variableAction` (§5.4, §7) | its exits |
| Action: `custom` | reports an `action` event with its label and attributes | its exits |
| Action: `jump` | none | goes to `data.jumpTarget` if that names a node in the file; otherwise its exits |
| Action: `end` | the dialogue **ends** at this node | — |

An edge whose target isn't in the file ends the dialogue (`end` with no node). Any other node type, or an action type the runtime doesn't know, has no effect and goes on to its exits.

### 3.3 Exits: choices or automatic

A node's outgoing edges are taken in the order they appear in the file's `edges` array. Each edge is **available** when its `conditionGroup` passes (§5), or when it has no conditions.

- **No outgoing edges:** the dialogue ends with no node.
- **A choice point:** the node is a Branch, or at least one of its outgoing edges has option text that isn't blank. Every outgoing edge is a choice, available or not.
  - If no choice is available, the dialogue ends with no node.
  - Otherwise the runner presents a **choice step**: a `choices` event listing every choice, then it waits.
- **Otherwise the exit is automatic:** the runner follows the first available edge. If none is available, the dialogue ends with no node.

### 3.4 Lines

When the runner reaches a Character node:

1. Triggers waiting for the next line fire or arm (§4).
2. It builds the line (§8) and its choices:
   - **Choice point:** its own choices. If none is available, the line has no choices.
   - **The automatic exit leads straight to a Branch:** the line shows that Branch's choices. The writer means "the character says this, then the player picks", so the two come as one step. If none of the Branch's choices is available, the line has no choices.
   - **Otherwise:** no choices.
3. It reports a `line` event with the line and its choices, and waits.

To leave a line, the player either picks a choice or continues:

- **`choose(i)`** fires the triggers armed on this line, then goes to the choice's target. A Branch whose choices were shown on the line is skipped, because it has no effect.
- **`continue()`**, on a line with no choices, fires the triggers armed on this line. Only then does it choose the automatic exit, so a handler for those triggers can still change where the dialogue goes.

### 3.5 Refused calls

These calls are refused and change nothing: no state change, no events.

- `continue()` when the current step has choices, is a choice step, or the dialogue has ended.
- `choose(i)` when there is nothing to choose.
- `choose(i)` when `i` is out of range or names an unavailable choice.

How a refusal is reported is up to the runtime. TypeScript and C# throw an exception; GDScript returns `false` and logs an error.

### 3.6 Loops

A graph can loop back to an earlier line: that's fine. But it can also loop through nodes that never present a line or a choice. To stay safe, a runner that passes **1,000 nodes** without stopping stops the dialogue and reports an error, so it never hangs the game.

## 4. Triggers and timing

A trigger reports a `trigger` event, with:
- `event`: the event name;
- `params`: string to string;
- `mode`: the trigger's `executionMode`.

| `executionMode` | Fires |
| --- | --- |
| `immediate` | when the runner reaches the trigger node |
| `beforeNext` | just before the next **line** is reported, after any immediate triggers and variable changes met on the way |
| `afterNext` | when the player leaves the next **line**, by `continue()` or `choose(i)`, before anything that comes after it |

The details:

- **"Next" means a line.** It doesn't mean a choice step: a trigger reached before a Branch waits for the first line after the choice.
- **Each line arms the `afterNext` triggers waiting when it was reached.** An `afterNext` trigger met after that line waits for the line after it.
- **Order:** triggers waiting together fire in the order the runner reached them.
- **When the dialogue ends** (an End node or a dead end), triggers still waiting fire just before the `end` event, in the order they were reached. They fire whatever their mode.
- **`start` and `stop` drop waiting triggers** without firing them.

## 5. Values and conditions

Values are JSON values: number, string, boolean, list of strings, or object. The rules below follow JavaScript, since the editor is written in it, and they're spelled out so every runtime gets the same answers. The tables in [`cases/conditions.json`](cases/conditions.json) and [`cases/operations.json`](cases/operations.json) are generated from the editor's own code, and every runtime must match them.

### 5.1 Conversions

- **Number from text (`parseNumber`):**
  - ignore surrounding white space;
  - `""` is 0;
  - a decimal number (optional sign, digits with an optional fraction, optional exponent such as `1e3`) is that number;
  - anything else is NaN. That includes hex, `Infinity` and `1_000`.
- **A condition's value as a number (`asNumber`):** numbers as they are; `true` is 1 and `false` is 0; text by `parseNumber`.
- **A variable's value as a number (`toNumber`):** numbers as they are; text that isn't blank by `parseNumber`; everything else is NaN. That includes booleans and blank text.
- **A value as text (`toText`):**
  - text as it is;
  - booleans as `true` or `false`;
  - lists as their items joined with commas;
  - objects as `[object Object]`.
  - Numbers: whole numbers without a decimal point (`3`, not `3.0`), and other numbers in their shortest round-trip form (`1.5`, `0.25`).
- **NaN** never equals anything, and fails every comparison.

### 5.2 One condition

A condition names a variable or quest by id (`variableId`), and has an `operator`, a `value` and, for ranges, a `value2`.

- If the operator is a quest operator (§7), the id must name a quest; otherwise it's false.
- If the id names no variable or quest, the condition is false.
- An operator the runtime doesn't know is false.

In the table, `v` is the variable's value.

| Operator | True when |
| --- | --- |
| `==`, `!=` | `v` equals `value`, or doesn't; see §5.3 |
| `>`, `>=`, `<`, `<=` | `toNumber(v)` compared with `asNumber(value)` |
| `between` | `asNumber(value) ≤ toNumber(v) ≤ asNumber(value2)`. Without `value2`, the upper bound is `value`. |
| `notBetween` | `toNumber(v)` isn't NaN and not `between` |
| `contains`, `notContains`, `startsWith`, `endsWith` | on `toText(v)` and `toText(value)`, case-sensitive |
| `isEmpty`, `isNotEmpty` | `toText(v)` is `""`, or isn't |
| `isTrue`, `isFalse` | `v` is `true` or the text `"true"`, or `false` or `"false"` |
| `listContains`, `listNotContains` | `v` is a list, and it has (or doesn't have) an item equal to `toText(value)`. Both are false when `v` isn't a list. |
| `listIsEmpty`, `listIsNotEmpty` | `v` is a list, and it is empty, or isn't |
| `lengthEquals`, `lengthGreater`, `lengthLess` | `v` is a list, and its length `=`, `>` or `<` `asNumber(value)` |
| `hasProperty` | `v` is an object with the key `toText(value)` |
| `notHasProperty` | not `hasProperty`. True when `v` isn't an object. |
| `propertyEquals` | `v` is an object with the key `toText(value)`, and `toText(v[key]) == toText(value2)`. A missing `value2` is `""`. |

### 5.3 Equality (`==`)

1. If either side is a list or an object, they aren't equal.
2. A boolean becomes a number (`true` 1, `false` 0), then compare again.
3. Two numbers are compared as numbers. Two texts are compared exactly.
4. A number and a text: the text goes through `parseNumber`, then the two are compared as numbers. So `5 == "5.0"`, `0 == ""` and `true == "1"` are all true, and `true == "true"` is false.

### 5.4 Set Variable operations

`variableAction` names a variable or quest (`variableId`), an `operation` and, usually, a `value`.

- If the node has no `variableAction`, or its id names nothing, nothing happens.
- Quests are covered in §7. For a variable, with `cur` its current value:

| Operation | New value |
| --- | --- |
| `set` | `value`, as it is. With no `value`, unchanged. |
| `add`, `subtract` | `asNumber(cur) ± asNumber(value)`. A missing `value` is 0. |
| `multiply` | `asNumber(cur) × asNumber(value)`. A missing `value` is 1. |
| `divide` | `asNumber(cur) ÷ asNumber(value)`. A missing `value` is 1. Dividing by 0 leaves it unchanged. |
| `toggle` | `true` if `cur` is falsy (`false`, `0`, NaN or `""`), otherwise `false` |
| anything else | unchanged |

The runner reports a `variable` event (name, new value, previous value) only when the value changed. A value the game sets itself (`setVariable`) is never reported.

### 5.5 Groups

A `conditionGroup` is `{ logic, conditions }`. Each item in `conditions` is either a condition or another group (it has a `logic` key).

- With `logic` `"AND"`, every item must pass. With anything else (`"OR"`), at least one must.
- So an empty AND group passes and an empty OR group fails.

## 6. Interpolation

Line text (`dialogue`) and choice text (`optionText`) can name variables: `{playerName}`, `{pet.name}`.

- **Tokens:** a token matches `\{([a-zA-Z_][a-zA-Z0-9_.]*)\}`. The path is split on `.`.
- **Lookup:** the first part is a variable **name**, case-sensitive; each later part is a key into an object, or an index into a list (`{bag.0}`, `{bag.length}`).
- **Display:**

| The path resolves to | Shown as |
| --- | --- |
| text, number, boolean | `toText` (§5.1) |
| a list | its length |
| an object | `[object]` |
| `null` | nothing |
| nothing (unknown name or key, or a key into text or a number) | the token as written, braces included |

- **Quests aren't interpolated.**

## 7. Quests

A quest's value is the id of its current stage, or `""` before it starts.

- **Status:**
  - `notStarted` when the value is `""` or no stage has that id;
  - `succeeded` or `failed` at a stage whose `outcome` is `success` or `failure`;
  - `active` at any other stage.
- **`advance`:** from not started, it moves to the first stage. At a stage with an outcome it stays put. Otherwise it moves to the next stage, or stays put at the last one.
- **`set`:** `value` is a stage id, or `""` for not started. An id that matches no stage changes nothing.
- **Other operations** change nothing.
- **Events:** the runner reports a `quest` event (quest name, new stage id and name, status, previous stage id) only when the stage changed.

Quest conditions:

| Operator | True when |
| --- | --- |
| `questNotStarted`, `questActive`, `questSucceeded`, `questFailed` | the status is that |
| `questAtStage` | `value` isn't `""` and is the current stage id |
| `questReachedStage` | `value` names a stage, and the current stage is that one or a later one. False if `value` names no stage. |
| `questNotReachedStage` | `value` names a stage, and the quest hasn't reached it. False if `value` names no stage. |

A game sets a quest the way it sets a variable: `setVariable(questName, stageId)`.

## 8. Lines, speakers and portraits

A line carries:

| Field | Value |
| --- | --- |
| `nodeId` | the Character node's id |
| `characterId` | `data.characterId`, or null when it's absent |
| `speaker` | the library character's `name` if `characterId` names one, else `data.name`, else `""` |
| `color` | the library character's `color`, or null |
| `text` | `data.dialogue`, interpolated (§6) |
| `emotion` | `data.emotion` as written, or `""` |
| `portrait` | `data.portrait` trimmed, if not blank. Else the character's `emotionPortraits[emotion trimmed and lower-cased]`, if not blank. Else the character's `portrait`. Else `""`. |
| `voLineId`, `audioFile` | as written, or `""` |
| `attributes` | `data.attributes`, or an empty object |

Portrait values are URLs, `data:` URLs (inside exports), or paths the game understands. The runner doesn't load them.

A choice carries:
- `index`: its position in the list;
- `edgeId`;
- `text`: `optionText`, interpolated. It's `""` when the edge has none, and the game shows "Continue" or similar;
- `available`;
- `targetId`;
- `metadata`: `data.metadata`, or an empty object.

## 9. API

Each runtime names things in its own style, but offers the same operations:

| Operation | TypeScript (`dialogue-forge`) | GDScript (`DialogueForgeRunner` node) | C# (`DialogueRunner`) |
| --- | --- | --- | --- |
| Load | `new DialogueRunner(json)` | the `dialogue` property (a JSON resource), `load_json(text)` or `load_project(dict)` | `new DialogueRunner(json)` |
| Start | `start(entry?)` | `start(entry := "")` | `Start(entry = null)` |
| Continue | `continue()` | `advance()` (`continue` is a keyword) | `Continue()` |
| Choose | `choose(i)` | `choose(i)` | `Choose(i)` |
| Current step | `step` | `current_line`, `current_choices`, `is_ended` | `CurrentStep` |
| Read / write a variable | `getVariable(name)` / `setVariable(name, v)` | `get_variable` / `set_variable` | `GetVariable` / `SetVariable` |
| A quest | `getQuest(name)` | `get_quest(name)` | `GetQuest(name)` |
| Save / load state | `saveState()` / `loadState(s)` | `save_state()` / `load_state(s)` | `SaveState()` / `LoadState(s)` |
| Reset state | `reset()` | `reset()` | `Reset()` |
| Stop | `stop()` | `stop()` | `Stop()` |
| Events | `on(listener)` | signals | C# events |

The Unity package wraps `DialogueRunner` in a `DialogueForgePlayer` component that takes the export as a TextAsset.

`getVariable` and `setVariable` take a variable's name, or its id. `setVariable` also takes a quest's name (or id) with a stage id. Names are looked up before ids.

## 10. Events

| Event | Carries |
| --- | --- |
| `line` | the line (§8) and its choices |
| `choices` | the node id and its choices |
| `trigger` | node id, event name, params, mode |
| `variable` | id, name, new value, previous value |
| `quest` | quest id, name, stage id, stage name, status, previous stage id |
| `action` | node id, label, attributes (Custom actions) |
| `end` | the End node's id, or null for a dead end |

Events come in the order things happen. One `start`, `continue` or `choose` call can report several events, and it always finishes with the event that left the runner waiting: a `line`, `choices` or `end` event.

## 11. Test cases

Every file in [`cases/`](cases) is JSON. Graph cases are in:
- `traversal.json`
- `triggers.json`
- `variables.json`
- `quests.json`
- `speakers.json`
- `demo.json`, which plays [`fixtures/demo.forge.json`](fixtures/demo.forge.json)

The table cases are in `conditions.json`, `interpolation.json` and `operations.json`.

### 11.1 Graph cases

```jsonc
{
  "name": "What it checks",
  "project": { "nodes": [...], "edges": [...] },   // or "projectFile": "../fixtures/demo.forge.json"
  "start": "Chapter two",          // optional: start(entry). Absent: start()
  "startRejected": true,           // optional: start must be refused
  "variables": { "gold": 25 },     // optional: setVariable(name, value) before start
  "runs": 2,                       // optional: start and play the inputs this many times on one runner
  "input": ["continue", 1, { "choose": 0, "rejected": true }],
  "expect": [ /* events, see 11.2 */ ],   // null: don't check events
  "expectVariables": { "gold": 30 },      // optional: getVariable(name) afterwards
  "expectQuests": { "Find the key": "st-found" }   // optional: getQuest(name).stage afterwards
}
```

Inputs, in order:
- `"continue"` calls `continue()`;
- a number `i` calls `choose(i)`;
- `{ "choose": i, "rejected": true }` or `{ "continue": true, "rejected": true }` must be refused, with no events.

Inputs don't have to reach the end.

### 11.2 Events in cases

Each event is an object with an `event` key:

```jsonc
{ "event": "line", "node": "a", "speaker": "Ann", "text": "Hello.", "emotion": "", "portrait": "", "color": null,
  "characterId": null, "voLineId": "", "audioFile": "", "attributes": {},
  "choices": [{ "text": "Yes", "available": true, "edge": "e2", "target": "b" }] }
{ "event": "choices", "node": "br", "choices": [...] }
{ "event": "trigger", "node": "t", "name": "OpenDoor", "params": { "door": "gate" }, "mode": "afterNext" }
{ "event": "variable", "name": "gold", "value": 30, "previous": 15 }
{ "event": "quest", "name": "Find the key", "stage": "st-found", "stageName": "Key found", "status": "succeeded", "previous": "st-search" }
{ "event": "action", "node": "c", "label": "Shake camera", "attributes": {} }
{ "event": "end", "node": "end" }
```

A runtime's harness turns its own events into this shape, then compares them with the expected list:

- The two lists must have the same length.
- Each expected event must **match** the actual event at the same position:
  - **Objects:** every key the expected object names must be in the actual one, with a matching value. Keys the expected object leaves out aren't checked.
  - **Lists:** the same length, and each item matches.
  - **Numbers:** equal as numbers, so `5` matches `5.0`.
  - **Everything else:** equal.

### 11.3 Table cases

- **`conditions.json`:**
  - `conditions[]` holds `{ state, quests?, condition, expect }`. Evaluate `condition` against `state`, which is keyed by id;
  - `groups[]` holds `{ state, group, expect }`.
- **`interpolation.json`:** `cases[]` holds `{ text, values, expect }`, where `values` is keyed by variable name.
- **`operations.json`:** `cases[]` holds `{ current, action: { operation, value? }, expect }`.

The three table files are generated: don't edit them by hand. To change them, change the inputs in `scripts/build-runtime-cases.ts` and run it; `npm run check:runtime` fails if the files are out of date with the editor's code.

### 11.4 Running them

| Runtime | Command |
| --- | --- |
| TypeScript (this repo) | `npm run check:runtime` |
| Godot ([dialogue-forge-godot](https://github.com/nikatopu/dialogue-forge-godot)) | `godot --headless --import`, then `godot --headless -s tests/run_cases.gd` |
| Unity ([dialogue-forge-unity](https://github.com/nikatopu/dialogue-forge-unity)) | `dotnet run --project "Tests~/dotnet/Cases"`, or the Test Runner in Unity |

The plugin repos keep a copy of `cases/` and `fixtures/` (Godot: `tests/cases`, `tests/fixtures`; Unity: `Tests~/cases`, `Tests~/fixtures`). When the cases change here, copy them over and run each repo's tests.

## 12. Differences from the editor's Preview

Preview is a tool for checking a graph while writing it, so it shows more than a game would. A runtime differs from it in these ways, on purpose:

1. **Preview stops at every node,** Start, Trigger and Set Variable included, with a "Continue" button. A runtime stops only at lines, choice steps and the end.
2. **Several edges without option text:**
   - Preview offers each of them as a "Continue" choice;
   - a runtime follows the first available one (§3.3), which gives the writer "if / else" routing without visible choices;
   - Branch nodes always ask, in both.
3. **Lines and Branches:** a line followed by a Branch is one step in a runtime (the line with the Branch's choices). Preview shows two.
4. **Choice text** is interpolated in a runtime. Preview shows it as written.
5. **Trigger timing** is applied in a runtime (§4). Preview only shows the trigger.
6. **Locked choices:** a runtime ends the dialogue when no choice is available. Preview shows the locked choices and stops.

## 13. Changes

| Spec | Export format | Change |
| --- | --- | --- |
| 1.0 | 1.6.0 | First version, with Dialogue Forge v1.7. |
