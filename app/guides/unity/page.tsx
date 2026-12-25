import type { Metadata } from "next";
import Link from "next/link";
import { Callout, Cards, Code, GuidePage, GuideSection, Table } from "@/components/organisms/GuidePage";
import { guideFor, guideJsonLd } from "@/lib/guides";
import { DISCUSSIONS_URL, RUNTIME_CASE_COUNT, SPEC_URL } from "@/lib/runtimes";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

const GUIDE = guideFor("unity");
const REPO = GUIDE.runtime.repoUrl;
const GIT_URL = `${REPO}.git`;

export const metadata: Metadata = pageMetadata({
  title: GUIDE.title,
  description: GUIDE.description,
  path: GUIDE.path,
  ogType: "article",
});

const CRUMBS = [
  { name: SITE_NAME, path: "/" },
  { name: "Guides", path: "/guides" },
  { name: GUIDE.shortName, path: GUIDE.path },
];

const SECTIONS = [
  { id: "write", title: "Write the dialogue" },
  { id: "install", title: "Install the package" },
  { id: "play", title: "Play it in a scene" },
  { id: "triggers", title: "Triggers: music, animation, events" },
  { id: "state", title: "Variables, quests and saving" },
  { id: "plain-csharp", title: "Without a component" },
  { id: "rules", title: "How the runner reads a graph" },
  { id: "reference", title: "Events and members" },
];

const QUICK_START = `
using System.Collections.Generic;
using DialogueForge;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class DialogueBox : MonoBehaviour
{
    [SerializeField] DialogueForgePlayer player;
    [SerializeField] TMP_Text speaker;
    [SerializeField] TMP_Text text;
    [SerializeField] Transform choiceList;
    [SerializeField] Button choicePrefab;

    bool waitingForPlayer;

    void Awake()
    {
        player.LineShown += OnLineShown;
        player.ChoicesShown += (nodeId, choices) => ShowChoices(choices);
        player.Ended += OnEnded;
    }

    void OnLineShown(DialogueLine line, IReadOnlyList<DialogueChoice> choices)
    {
        speaker.text = line.Speaker;
        speaker.color = ColorUtility.TryParseHtmlString(line.Color, out var c) ? c : Color.white;
        text.text = line.Text; // {playerName} and other variables are already filled in
        waitingForPlayer = choices.Count == 0;
        ShowChoices(choices);
    }

    void ShowChoices(IReadOnlyList<DialogueChoice> choices)
    {
        foreach (Transform child in choiceList) Destroy(child.gameObject);
        foreach (var choice in choices)
        {
            var button = Instantiate(choicePrefab, choiceList);
            button.GetComponentInChildren<TMP_Text>().text = string.IsNullOrEmpty(choice.Text) ? "Continue" : choice.Text;
            button.interactable = choice.Available; // false when its conditions fail right now
            var index = choice.Index;
            button.onClick.AddListener(() => player.Choose(index));
        }
    }

    void Update()
    {
        // A line with no choices waits for the player to move on.
        if (waitingForPlayer && Input.GetKeyDown(KeyCode.Space))
        {
            waitingForPlayer = false;
            player.Continue();
        }
    }

    void OnEnded(string endNodeId)
    {
        waitingForPlayer = false;
        gameObject.SetActive(false);
    }
}
`;

const TRIGGERS = `
[SerializeField] AudioSource music;
[SerializeField] AudioClip battleMusic;
[SerializeField] Animator guard;

void Awake()
{
    // ...
    player.TriggerFired += OnTrigger;
}

void OnTrigger(DialogueTrigger trigger)
{
    switch (trigger.Name)
    {
        case "PlayMusic":
            music.clip = battleMusic; // trigger.Params["track"] is "battle_theme"
            music.Play();
            break;
        case "PlayAnimation":
            guard.SetTrigger(trigger.Params["clip"]); // "attack"
            break;
    }
}
`;

const STATE = `
void Start()
{
    // Play On Start is off on the component, so the game can set variables first.
    player.Runner.SetVariable("playerName", "Ash");
    player.Runner.SetVariable("playerCourage", 7);
    player.Play(); // or player.Play("Combat"): a Start node's name

    player.VariableChanged += change => Debug.Log($"{change.Name} is now {change.Value}");
    player.QuestChanged += (quest, previousStage) => questLog.UpdateQuest(quest.Name, quest.StageName, quest.Status);
}

// Saving: variables and quests, as plain values. ForgeJson turns them into text and back.
string SaveDialogueState() => ForgeJson.Stringify(player.Runner.SaveState());

void LoadDialogueState(string json) =>
    player.Runner.LoadState((Dictionary<string, object>)ForgeJson.Parse(json));
`;

const PLAIN = `
using System;
using System.IO;
using DialogueForge;

var runner = new DialogueRunner(File.ReadAllText("intro.forge.json"));
runner.LineShown += (line, choices) => Console.WriteLine($"{line.Speaker}: {line.Text}");

var step = runner.Start();
while (step.Kind != StepKind.End)
    step = step.Choices.Count > 0 ? runner.Choose(0) : runner.Continue();
`;

const STRUCTURED_DATA = jsonLdScript(
  guideJsonLd(GUIDE, absoluteUrl, SITE_URL, SITE_NAME),
  breadcrumbJsonLd(CRUMBS),
);

export default function UnityGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      <GuidePage
        crumbs={CRUMBS}
        title={GUIDE.h1}
        lede={
          <>
            Write the conversation in Dialogue Forge, a free visual editor in your browser, then play it in Unity with a
            small C# package. Choices, conditions, variables, quests and triggers all carry over, and you draw the
            dialogue box with uGUI, UI Toolkit or anything else.
          </>
        }
        facts={[
          "Unity 2022.3 LTS or later",
          "Plain C# core",
          "MIT licence",
          <a key="repo" href={REPO} target="_blank" rel="noopener noreferrer">Source on GitHub</a>,
        ]}
        sections={SECTIONS}
      >
        <GuideSection id="write" title="Write the dialogue">
          <ol>
            <li>
              Open the <Link href="/editor">editor</Link>. There’s no account to make. To follow along with a
              finished example, click <strong>Load demo project</strong> on the empty canvas: it has two
              conversations, Main Story and Combat, with choices, a condition on a variable and three triggers.
            </li>
            <li>
              Press <strong>Preview</strong> to play it through in the browser. Fix the writing here, where it’s
              quick, before it goes into the game.
            </li>
            <li>
              Open the <strong>⋯</strong> menu, choose <strong>Export JSON</strong> and pick Unity. You get a{" "}
              <code>.forge.json</code> file: the whole project, with characters, variables and quests.
            </li>
          </ol>
          <p>
            Put the file in your <code>Assets</code> folder. Unity imports a <code>.json</code> file as a TextAsset, so
            there’s no import step. When you change the dialogue, export again and replace the file.
          </p>
        </GuideSection>

        <GuideSection id="install" title="Install the package">
          <ol>
            <li>
              In Unity, open <strong>Window → Package Manager</strong>, click <strong>+</strong> and choose{" "}
              <strong>Add package from git URL…</strong>
            </li>
            <li>
              Paste <code>{GIT_URL}</code> and click <strong>Add</strong>. Package Manager installs Unity’s
              Newtonsoft JSON package with it, the only dependency.
            </li>
          </ol>
          <Callout>
            To see it working first: in Package Manager, select <strong>Dialogue Forge for Unity</strong>, open{" "}
            <strong>Samples</strong> and import <strong>Demo</strong>. Open <code>DialogueForgeDemo.unity</code> and
            press Play. <strong>Space</strong> moves on, <strong>1</strong> to <strong>9</strong> choose.
          </Callout>
        </GuideSection>

        <GuideSection id="play" title="Play it in a scene">
          <p>
            Add a <strong>Dialogue Forge Player</strong> component to a GameObject and drop the{" "}
            <code>.forge.json</code> on its <strong>Dialogue</strong> field. The component has no UI of its own: it
            raises a C# event for each line, and your script shows it. Here with TextMeshPro labels and a button
            prefab for the choices:
          </p>
          <Code label="DialogueBox.cs">{QUICK_START}</Code>
          <ul>
            <li>
              The component starts the dialogue in <code>Start()</code>. Turn off <strong>Play On Start</strong> to
              call <code>player.Play()</code> yourself, and set <strong>Entry</strong> to start at a Start node by
              name, such as <code>Combat</code>.
            </li>
            <li>
              A line followed by a Branch node gets the Branch’s options as its own choices, so the player sees
              the question and the answers together. A Branch on its own raises <code>ChoicesShown</code>.
            </li>
            <li>
              A choice whose conditions fail is still in the list with <code>Available == false</code>: show it
              locked, as above, or skip it. When no choice is available, the dialogue ends, so the player is never
              stuck.
            </li>
            <li>
              The example reads the keyboard with the Input Manager. With the Input System package, call{" "}
              <code>player.Continue()</code> from your own action instead.
            </li>
          </ul>
        </GuideSection>

        <GuideSection id="triggers" title="Triggers: music, animation, events">
          <p>
            A Trigger node tells the game to do something. <code>TriggerFired</code> passes the node’s{" "}
            <strong>Event Name</strong> (or its label when that’s empty) and its <strong>Parameters</strong>, which are
            always text. The demo’s Combat chapter has two:
          </p>
          <Code label="DialogueBox.cs">{TRIGGERS}</Code>
          <p>
            The component’s <strong>On Trigger</strong> UnityEvent gets the event name too, so simple triggers can
            be wired in the Inspector. The trigger’s <strong>Execution Mode</strong> decides when it fires:{" "}
            <code>immediate</code> as soon as play reaches it, <code>beforeNext</code> just before the next line
            appears, <code>afterNext</code> when the player moves past the next line.
          </p>
        </GuideSection>

        <GuideSection id="state" title="Variables, quests and saving">
          <p>
            Variables are read and set by name, the same names you see in the editor, through{" "}
            <code>player.Runner</code>. Conditions on choices and edges are checked against them when play reaches
            that point. Numbers are doubles; <code>GetVariable&lt;int&gt;(&quot;gold&quot;)</code> converts.
          </p>
          <Code label="DialogueBox.cs">{STATE}</Code>
          <p>
            Variables keep their values from one <code>Play()</code> to the next, so one player can carry what the
            player did through the whole game. <code>Runner.Reset()</code> puts every variable back to its default and
            every quest to not started.
          </p>
        </GuideSection>

        <GuideSection id="plain-csharp" title="Without a component">
          <p>
            <code>DialogueRunner</code> uses no UnityEngine types, so the same code runs in edit-mode tests, tools and
            game servers:
          </p>
          <Code label="C#">{PLAIN}</Code>
        </GuideSection>

        <GuideSection id="rules" title="How the runner reads a graph">
          <ul>
            <li>
              <strong>Character nodes are lines.</strong> The runner stops at each one and waits for{" "}
              <code>Continue()</code> or <code>Choose()</code>.
            </li>
            <li>
              <strong>Edges with option text are choices</strong>, and a Branch node always asks. Edges without text
              are followed automatically: the first whose conditions pass. That’s an if / else with nothing on
              screen.
            </li>
            <li>
              <strong>Everything else runs without stopping:</strong> Start, Trigger, Set Variable, Custom and Jump
              nodes do their job and play moves on. An End node ends the dialogue; so does a node with no way on.
            </li>
          </ul>
          <p>
            Two things play slightly differently from the editor’s Preview, which is built for checking every
            path: Preview stops at every node, and it offers each edge without text as a separate step. All the rules
            are in the <a href={SPEC_URL}>runtime spec</a>, and the package passes its {RUNTIME_CASE_COUNT} shared test
            cases, like the <Link href="/guides/godot">Godot addon</Link> and the{" "}
            <Link href="/guides/react">npm package</Link>, so a dialogue plays the same in each.
          </p>
        </GuideSection>

        <GuideSection id="reference" title="Events and members">
          <Table
            head={["Event", "When"]}
            rows={[
              [<code key="e">LineShown(line, choices)</code>, "A line is ready. choices is empty when the player just moves on."],
              [<code key="e">ChoicesShown(nodeId, choices)</code>, "The player has to choose, with no line (a Branch on its own)."],
              [<code key="e">TriggerFired(trigger)</code>, "A Trigger node fires, at its timing: Name, Params, NodeId, Mode."],
              [<code key="e">VariableChanged(change)</code>, "A Set Variable node changes a variable: Name, Value, Previous."],
              [<code key="e">QuestChanged(quest, previousStage)</code>, "A Set Variable node moves a quest."],
              [<code key="e">CustomActionReached(action)</code>, "A Custom action node is reached."],
              [<code key="e">Ended(endNodeId)</code>, "The dialogue is over. null when it ran out of edges instead of reaching an End node."],
            ]}
          />
          <Table
            head={["Member", "Does"]}
            rows={[
              [<code key="m">Play(entry)</code>, "Starts at a Start node (by name) or any node (by id). On DialogueRunner: Start(entry)."],
              [<code key="m">Continue()</code>, "Moves past a line with no choices."],
              [<code key="m">Choose(index)</code>, "Picks a choice."],
              [<code key="m">Runner.GetVariable(name)</code>, "Reads a variable. SetVariable(name, value) sets one, or moves a quest to a stage."],
              [<code key="m">Runner.GetQuest(name)</code>, "The quest's Stage, StageName and Status."],
              [<code key="m">Runner.SaveState()</code>, "Variables and quests as plain values. LoadState(state) restores them."],
              [<code key="m">Stop()</code>, "Stops without firing waiting triggers."],
            ]}
          />
          <p>
            A call that isn’t possible right now, such as <code>Continue()</code> while choices are on offer, throws{" "}
            <code>DialogueException</code> and changes nothing. The <a href={REPO}>README</a> lists every property of{" "}
            <code>DialogueLine</code> and <code>DialogueChoice</code>.
          </p>
        </GuideSection>

        <GuideSection id="next" title="Next">
          <Cards
            links={[
              { href: REPO, title: "Dialogue Forge for Unity", text: "The package's source, README and issues on GitHub." },
              { href: "/how-to-use#json-format", title: "The export format", text: "What's in a .forge.json, with its JSON Schema." },
              { href: DISCUSSIONS_URL, title: "Questions and showcase", text: "Ask on GitHub Discussions, or show what you made." },
            ]}
          />
        </GuideSection>
      </GuidePage>
    </>
  );
}
