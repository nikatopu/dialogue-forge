# v1.5 social posts

Three posts for the Character Library release, in the launch series' style. Post them in this order, once v1.5 is live on dialogueforge.org: the features aren't in production until `staging` is merged to `main`.

| # | Image | Topic |
| --- | --- | --- |
| 1 | [1-cast.png](1-cast.png) | The character library |
| 2 | [2-portraits.png](2-portraits.png) | Portraits by emotion |
| 3 | [3-voice-over.png](3-voice-over.png) | Voice-over fields and validation |

Images are 2160 × 2160 (1080 at 2×). Instagram scales them down; X and Bluesky show them as they are.

---

## 1. The cast

**Instagram**

```text
New in Dialogue Forge 1.5: the character library.

Add each character once, with a name, colour, portrait, description and tags. Then pick who speaks on each line from a list, or create someone new right from the line. Rename a character and every line they speak updates with them.

Older projects upgrade by themselves: the names you already typed become your cast.

Free, in your browser: Link in bio.

#gamedev #indiedev #narrativedesign #gamewriting #interactivefiction
```

**X**

```text
New in Dialogue Forge 1.5: a character library.

Add each character once: name, colour, portrait, tags. Pick who speaks on every line. Rename them and every line follows.

Free, in your browser: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-5
```

**Bluesky**

```text
New in Dialogue Forge 1.5: a character library.

Add each character once: name, colour, portrait, tags. Pick who speaks on every line. Rename them and every line follows.

Free, in your browser: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-5
```

**Alt text**

> A character library panel listing Guard, Captain Rhea and Innkeeper, each with a colour, a line count and tags. Dotted lines connect each character to a line they speak on the canvas.

---

## 2. Portraits

**Instagram**

```text
Put a face to every line.

In Dialogue Forge 1.5 each character can have a default portrait plus one for each emotion. Mark a line "angry" and it shows the angry portrait, or pick a different one for just that line. Portraits show on the canvas and in Preview, so you can play through a scene and see who's talking.

No account needed: in local projects, the images stay in your browser.

Free, in your browser: Link in bio.

#gamedev #indiedev #visualnovel #narrativedesign #gamewriting
```

**X**

```text
Put a face to every line.

Dialogue Forge 1.5 adds portraits: a default one per character, plus one for each emotion. They show on the canvas and in Preview.

No account needed. Free, in your browser: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-5
```

**Bluesky**

```text
Put a face to every line.

Dialogue Forge 1.5 adds portraits: a default one per character, plus one for each emotion. They show on the canvas and in Preview.

No account needed. Free, in your browser: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-5
```

**Alt text**

> Three portraits of a helmeted guard: default, angry and suspicious. The angry one is selected and appears in a preview of the line "Halt. Who goes there?", with two choices: Offer a bribe, and Draw your sword.

---

## 3. Voice-over

**Instagram**

```text
Ready for the recording booth.

Dialogue Forge 1.5 adds voice-over fields. Every line gets a VO line ID (Suggest picks the next free one, like GUARD_002) and an audio file. Every character gets a voice actor and notes for the session.

Validation flags any VO line ID used twice. Turn on "Require a VO line ID on every line" and it flags lines without one too. It's all in the JSON export, so your engine can find the right clip.

Free, in your browser: Link in bio.

#gamedev #indiedev #voiceacting #gameaudio #narrativedesign
```

**X**

```text
Ready for the recording booth.

Dialogue Forge 1.5 adds VO line IDs and audio files to every line, and a voice actor and notes to every character. Validation catches duplicate IDs. All in the JSON export.

Free: https://dialogueforge.org/?utm_source=x&utm_medium=social&utm_campaign=v1-5
```

**Bluesky**

```text
Ready for the recording booth.

Dialogue Forge 1.5 adds VO line IDs and audio files to every line, and a voice actor and notes to every character. Validation catches duplicate IDs. All in the JSON export.

Free: https://dialogueforge.org/?utm_source=bluesky&utm_medium=social&utm_campaign=v1-5
```

**Alt text**

> Two lines by the Guard on the canvas, each tagged with a voice-over ID. The second reuses GUARD_001, and a warning says the ID is used on two lines. Beside them, the exported JSON shows the voLineId and audioFile fields.

---

## Changing the images

The source is [posts.html](posts.html). Open it in a browser from the repo (it loads Geist from `node_modules`). To export, screenshot each `<section class="post">` at 2× device scale, for example with Playwright:

```js
await page.goto("file://…/docs/marketing/posts/v1.5/posts.html");
await page.evaluate(() => document.fonts.ready);
await page.locator("#post-1").screenshot({ path: "1-cast.png" }); // deviceScaleFactor: 2
```

The Guard's portraits are drawn in the page (`guardFace()`), so they're original art, safe to post.
