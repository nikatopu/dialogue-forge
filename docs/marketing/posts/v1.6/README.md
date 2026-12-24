# v1.6 social posts

Three posts for the Quests & Chapters release, in the same style as the v1.5 posts. v1.6 is already live on dialogueforge.org (merged to `main` on 10 Dec 2026), so they can go out now. Post them in this order:

| # | Image | Topic |
| --- | --- | --- |
| 1 | [1-quests.png](1-quests.png) | Quests and the quest map |
| 2 | [2-chapters.png](2-chapters.png) | Chapters |
| 3 | [3-timeline.png](3-timeline.png) | The Timeline |

Images are 2160 × 2160 (1080 at 2×). Instagram scales them down; X and Bluesky show them as they are.

The images use the Quest Chain template (Mara's Ring), with the text the app shows for it: stage names, quest map entries, chapter and node counts, and the Timeline's lines and conditions. Anyone who opens the template sees the same thing.

---

## 1. Quests

**Instagram**

```text
New in Dialogue Forge 1.6: quests.

List a quest's stages in story order and mark the ones that complete or fail it. Set Variable nodes move the quest on. Choices check how far it's got: at a stage, reached it, not reached it, not started, in progress, completed or failed.

The quest map shows every stage, the nodes that move the quest there and the choices that check it. Preview follows the quest as you play.

Free, in your browser: Link in bio.

#gamedev #indiedev #rpgdev #narrativedesign #gamewriting
```

**X**

```text
New in Dialogue Forge 1.6: quests.

Give a quest its stages. Set Variable nodes move it on, choices check how far it's got, and the quest map shows both.

Free, in your browser: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-6
```

**Bluesky**

```text
New in Dialogue Forge 1.6: quests.

Give a quest its stages. Set Variable nodes move it on, choices check how far it's got, and the quest map shows both.

Free, in your browser: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-6
```

**Alt text**

> The quest map for a quest called Mara's Ring. Down the middle are its stages in order: Not started, Agreed to help, Found the ring, Returned the ring (completes the quest) and Sold the ring (fails the quest). On the left of each stage is the node that moves the quest there. On the right are the choices that check it, such as "Search behind the barrel." at Agreed to help.

---

## 2. Chapters

**Instagram**

```text
Split a long story into chapters.

Dialogue Forge 1.6 adds chapters. Each start node joins one and shows it on the canvas. Pick a chapter in the sidebar and the canvas shows only its part of the graph. Nothing is hidden for good: Show all brings everything back.

Add, rename, describe and reorder chapters as the story grows.

Free, in your browser: Link in bio.

#gamedev #indiedev #rpgdev #narrativedesign #interactivefiction
```

**X**

```text
Split a long story into chapters.

In Dialogue Forge 1.6, each start node joins a chapter. Pick one and the canvas shows only its part of the graph. Show all brings the rest back.

Free, in your browser: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-6
```

**Bluesky**

```text
Split a long story into chapters.

In Dialogue Forge 1.6, each start node joins a chapter. Pick one and the canvas shows only its part of the graph. Show all brings the rest back.

Free, in your browser: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-6
```

**Alt text**

> A list of three chapters, The Inn, The Cellar and The Return, each with its number of start nodes and nodes. The Cellar is selected. Next to the list, the canvas shows only that chapter, under a banner that reads "Showing 2. The Cellar, 6 of 29 nodes" with a Show all button. Below the banner are a start node called Cellar door, a Narrator line and a branch with two choices.

---

## 3. Timeline

**Instagram**

```text
Read any flow like a script.

Dialogue Forge 1.6 adds the Timeline. Pick a start node and read its flow top to bottom: lines in order, choices numbered with their conditions, and the lines after each choice indented under it. Loops show as a link back to where they first appear.

Copy it as plain text for a read-through or a recording session, or jump from any line to the canvas.

Free, in your browser: Link in bio.

#gamedev #indiedev #gamewriting #narrativedesign #writingcommunity
```

**X**

```text
Read any flow like a script.

Dialogue Forge 1.6 adds the Timeline: lines in order, choices numbered with their conditions, each choice's lines indented under it. Copy it as text in one click.

Free: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-6
```

**Bluesky**

```text
Read any flow like a script.

Dialogue Forge 1.6 adds the Timeline: lines in order, choices numbered with their conditions, each choice's lines indented under it. Copy it as text in one click.

Free: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-6
```

**Alt text**

> The Timeline for a start node called Back at the inn, in chapter 3, The Return. Mara says: "You're back! Please tell me you found it." Two numbered choices follow. Choice 1, "Here's your ring.", only shows if Mara's Ring is at Found the ring. It sets the quest to Returned the ring, adds 20 gold, and Mara thanks the player. Choice 2, "Not yet.", shows while the quest is in progress, and Mara says: "Keep looking. Please." A Copy as text button sits at the top right.

---

## Changing the images

The source is [posts.html](posts.html). Open it in a browser from the repo (it loads Geist from `node_modules`). To export, screenshot each `<section class="post">` at 2× device scale, for example with Playwright:

```js
await page.goto("file://…/docs/marketing/posts/v1.6/posts.html");
await page.evaluate(() => document.fonts.ready);
await page.locator("#post-1").screenshot({ path: "1-quests.png" }); // deviceScaleFactor: 2
```

If you change the Quest Chain template in `lib/templates.ts`, check the images still match it.
