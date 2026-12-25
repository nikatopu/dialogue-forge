# v1.7 launch kit: drafts

Drafts for the Runtime Ecosystem release (1.8-09, MK-39), in the order of the launch waves in [marketing-strategy.md](../../marketing-strategy.md) §5. **Nothing here is posted or sent yet.** Post a wave only once its runtime is live on production and listed (§6–8 of [listings.md](../../listings.md)). Newsletter submissions and the creator pitch need the owner's OK (MK-39).

Every link carries `utm_campaign=v1-7` and a `utm_source` for the place it's posted, so PostHog can tell the channels apart.

| Wave | Goes out when | Pieces |
| --- | --- | --- |
| 1. Godot | v1.7.0 on production, addon tagged and in the Godot Asset Store | Bluesky, X, Instagram, r/godot, itch.io devlog, Godot Digest, the Nodeletter, the GameFromScratch pitch |
| 2. Unity | the package is on OpenUPM | Bluesky, X, r/Unity3D, Game Dev Digest |
| 3. Web | `dialogue-forge` is published on npm | Bluesky, X, Show HN (once, technical) |

**Image for every wave 1 post:** [../../store/godot-thumbnail-1920x1080.png](../../store/godot-thumbnail-1920x1080.png).

**Alt text:**

> The Dialogue Forge editor with a branching conversation as a node graph. In front of it, a game window: Elder Voss says "Ah, a wanderer. You seek the Shard of Dawn, no doubt. Few who enter leave unchanged." with two numbered choices, "I'm ready. Tell me more." and "I don't need your guidance."

---

## Wave 1: Godot

### Bluesky

```text
Dialogue Forge now runs in Godot 4.

Write branching dialogue in the free browser editor, export it, and play it with a small GDScript addon: choices with conditions, variables, quests and triggers, with signals for your own UI.

MIT, Godot 4.3+: https://dialogueforge.org/guides/godot?utm_source=bluesky&utm_medium=social&utm_campaign=v1-7

#godot #gamedev #indiedev
```

### X

No link in the post (Release Checklist step 18); the link goes in the first reply.

```text
Dialogue Forge now runs in Godot 4.

Write branching dialogue in the free browser editor, then play it with a GDScript addon: choices, conditions, variables, quests and triggers, with signals for your UI.

Free and MIT-licensed.
```

**Reply:**

```text
https://dialogueforge.org/guides/godot?utm_source=x&utm_medium=social&utm_campaign=v1-7
```

### Instagram

```text
Your dialogue, in your Godot game.

Dialogue Forge 1.7 adds a free Godot 4 addon. Write the conversation as a graph in the browser, export it, and a DialogueForgeRunner node plays it: lines, choices with their conditions, variables, quests and triggers. Your scene draws the dialogue box however you like.

Pure GDScript, MIT licence, Godot 4.3 and later.

Free, in your browser: Link in bio.

#godot #godotengine #gamedev #indiedev #narrativedesign
```

### r/godot

Check the sidebar's flair and self-promotion rules on the day; post from the warmed-up account (MK-35), and reply to every comment for 48 hours.

**Title:** I made a free visual dialogue editor, and a GDScript addon that plays its exports in Godot 4

```text
I've been building Dialogue Forge, a free visual editor for branching game dialogue that runs in the browser (no account, commercial use included). Until now it only exported JSON and you wrote your own loader. This week it got a Godot addon, so here's how that works.

You write the conversation as a node graph: lines, choices, conditions on variables, quests, triggers for music or animation. Preview plays it in the browser. Export gives you a .forge.json, which Godot imports as a JSON resource, so there's no import step.

In Godot you add a DialogueForgeRunner node, set its Dialogue property and connect signals:

    func _ready() -> void:
        dialogue.line_shown.connect(_on_line_shown)
        dialogue.trigger_fired.connect(_on_trigger)
        dialogue.start()

    func _on_line_shown(line, choices: Array) -> void:
        $Speaker.text = line.speaker
        $Text.text = line.text   # {playerName} already filled in

The runner has no UI: line_shown gives you the line and its choices (locked ones included, with available = false), and you call advance() or choose(index). Triggers fire at their timing (immediately, before the next line, or after it), which is how a door opens after the guard finishes talking.

Some details for the curious:
- Pure GDScript, no GDExtension, Godot 4.3+.
- There's a written runtime spec, with 367 shared test cases. The addon runs them in CI on Godot 4.3 and 4.4, and the Unity package and npm package run the same ones.
- MIT licence.

Guide with the full code: https://dialogueforge.org/guides/godot?utm_source=reddit&utm_medium=social&utm_campaign=v1-7
Addon: https://github.com/nikatopu/dialogue-forge-godot

I'd love to hear what's missing for your game, and where the API feels wrong.
```

### itch.io devlog

**Title:** Dialogue Forge 1.7: one runtime spec, three engines

```text
Dialogue Forge has always exported plain JSON. That kept it engine-neutral, but it left the last step to you: write a loader, then work out what the editor meant by each node and edge. 1.7 closes that gap.

There are now three free, MIT-licensed runtimes:
- Dialogue Forge for Godot: a GDScript addon for Godot 4.3+
- Dialogue Forge for Unity: a Package Manager package for Unity 2022.3+
- dialogue-forge on npm: JavaScript, with a React hook and a ready-made player

Each one plays lines, choices with their conditions, variables and {interpolation}, quests, jumps and triggers with their timing. None of them draws a dialogue box: they tell your game what to show, and your game shows it.

The interesting part was making three runtimes agree. "Edges with option text are choices" is easy to say; "what happens when every choice is locked" or "does text '5' equal the number 5" are where runtimes drift apart. So 1.7 starts with a written runtime spec and 367 shared test cases. Some are generated from the editor's own code, so the editor and the runtimes can't quietly disagree. All three runtimes run the same cases in CI.

Guides, with code for each engine: https://dialogueforge.org/guides?utm_source=itch&utm_medium=devlog&utm_campaign=v1-7

Also in 1.7: Branch is in the node list, "Add a choice" turns a line into a choice point in one step, and dropping a connection on empty canvas offers the next node.
```

### Godot Digest and the Nodeletter (submission blurb)

```text
Dialogue Forge for Godot: a free (MIT) GDScript addon that plays branching dialogue written in Dialogue Forge, a free browser-based visual dialogue editor. A DialogueForgeRunner node emits signals for lines, choices (with their conditions), triggers, variables and quests; your scene draws the UI. Godot 4.3+, pure GDScript.
Guide: https://dialogueforge.org/guides/godot?utm_source=newsletter&utm_medium=email&utm_campaign=v1-7
Repo: https://github.com/nikatopu/dialogue-forge-godot
```

### GameFromScratch pitch (needs the owner's OK)

**Subject:** Free visual dialogue editor, now with a Godot 4 addon

```text
Hi,

You've covered free dialogue tools before (Dialogue Manager, articy's free version), so this might fit.

Dialogue Forge (dialogueforge.org) is a free visual editor for branching game dialogue that runs in the browser: no account, commercial use included on the free plan. Version 1.7 adds runtimes, so the exports play directly in Godot 4 (a GDScript addon), Unity (a UPM package) and JavaScript/React (npm). All three are MIT and pass the same shared test suite.

Godot guide: https://dialogueforge.org/guides/godot?utm_source=gamefromscratch&utm_medium=email&utm_campaign=v1-7
Addon: https://github.com/nikatopu/dialogue-forge-godot

Happy to answer anything or send a build walk-through.

Nikoloz Topuridze
Dialogue Forge
```

---

## Wave 2: Unity

### Bluesky

```text
Dialogue Forge now runs in Unity.

Write branching dialogue in the free browser editor, export it, and play it with a UPM package: a component with C# events for lines, choices, triggers, variables and quests.

MIT, Unity 2022.3+: https://dialogueforge.org/guides/unity?utm_source=bluesky&utm_medium=social&utm_campaign=v1-7

#unity3d #gamedev #indiedev
```

### X

No link in the post (Release Checklist step 18); the link goes in the first reply.

```text
Dialogue Forge now runs in Unity.

Write branching dialogue in the free browser editor, then play it with a UPM package: C# events for lines, choices, triggers, variables and quests. You draw the UI.

Free and MIT-licensed.
```

**Reply:**

```text
https://dialogueforge.org/guides/unity?utm_source=x&utm_medium=social&utm_campaign=v1-7
```

### r/Unity3D (Resources/Tutorial flair; at most 2 posts a week)

**Title:** Free visual dialogue editor + an MIT UPM package that plays its exports (C# events, no UI lock-in)

```text
Dialogue Forge is a free browser-based editor for branching dialogue. 1.7 adds a Unity package, so the export plays directly in your game.

Install from Package Manager → Add package from git URL:
https://github.com/nikatopu/dialogue-forge-unity.git

Drop the .forge.json in Assets (it's a TextAsset), add a Dialogue Forge Player component, and subscribe:

    player.LineShown += (line, choices) =>
    {
        speaker.text = line.Speaker;
        text.text = line.Text; // {playerName} already filled in
    };
    player.TriggerFired += t => Debug.Log(t.Name);

The core DialogueRunner is plain C# (no UnityEngine types), so it also runs in edit-mode tests and tools. The only dependency is Unity's Newtonsoft JSON package. It passes the same 367 shared test cases as the Godot and npm runtimes.

Guide: https://dialogueforge.org/guides/unity?utm_source=reddit&utm_medium=social&utm_campaign=v1-7
```

### Game Dev Digest (submission blurb)

```text
Dialogue Forge for Unity: a free (MIT) UPM package that plays branching dialogue written in Dialogue Forge, a free browser-based visual dialogue editor. A component raises C# events for lines, choices (with conditions), triggers, variables and quests; the core runner is plain C#. Unity 2022.3+.
Guide: https://dialogueforge.org/guides/unity?utm_source=newsletter&utm_medium=email&utm_campaign=v1-7
```

---

## Wave 3: Web

### Bluesky

```text
Dialogue Forge dialogue now plays on the web too.

npm install dialogue-forge: a runner with no dependencies, a React hook and a ready-made player. Try it live on the guide page, with your own export if you like (it never leaves your browser).

https://dialogueforge.org/guides/react?utm_source=bluesky&utm_medium=social&utm_campaign=v1-7
```

### X

No link in the post (Release Checklist step 18); the link goes in the first reply.

```text
npm install dialogue-forge

Play branching dialogue from the free Dialogue Forge editor in JavaScript or React: a headless runner, a useDialogue hook and a drop-in player. Live demo on the page.
```

**Reply:**

```text
https://dialogueforge.org/guides/react?utm_source=x&utm_medium=social&utm_campaign=v1-7
```

### Show HN (once, after the community waves; MK-23)

**Title:** Show HN: One dialogue runtime spec, three engines, 367 shared test cases

**URL:** `https://dialogueforge.org/guides?utm_source=hn&utm_medium=social&utm_campaign=v1-7`

**First comment:**

```text
I make Dialogue Forge, a free browser-based editor for branching game dialogue. Its exports used to be "plain JSON, write your own loader". This release adds runtimes for Godot (GDScript), Unity (C#) and JavaScript/React, and most of the work went into making them agree.

What I did:
- A written runtime spec: which edges are choices, what happens when every choice is locked, when a trigger fires relative to the next line, how "5" compares with 5.
- 367 test cases in JSON: a graph plus inputs, and the expected events and final state. The condition, interpolation and operation tables are generated from the editor's own code, so the editor's Preview and the runtimes can't drift apart silently.
- The TypeScript package is the reference; the GDScript and C# ports run the same cases in CI (Godot headless, and .NET without Unity).

Things I'd like feedback on: the spec's edge cases, and whether "the runtime emits events, your game draws the UI" is the right split.

Spec: https://github.com/nikatopu/dialogue-forge/blob/main/runtime-spec/README.md
```

---

## Tutorial video (MK-14): description draft

For the Godot tutorial once it's recorded; the title follows the guide's.

**Title:** How to Make Branching Dialogue in Godot 4 (Free Visual Editor + GDScript Addon)

```text
Write branching dialogue in Dialogue Forge, a free visual editor in your browser, then play it in Godot 4 with a small GDScript addon: choices with conditions, variables, quests and triggers.

Guide with all the code: https://dialogueforge.org/guides/godot?utm_source=youtube&utm_medium=video&utm_campaign=v1-7
Editor: https://dialogueforge.org/editor?utm_source=youtube&utm_medium=video&utm_campaign=v1-7
Addon (MIT): https://github.com/nikatopu/dialogue-forge-godot

Chapters:
0:00 What we're making
(fill in when the video is cut)
```
