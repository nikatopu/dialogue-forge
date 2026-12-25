import type { Metadata } from "next";
import Link from "next/link";
import { Callout, Cards, Code, GuidePage, GuideSection, Table } from "@/components/organisms/GuidePage";
import { guideFor, guideJsonLd } from "@/lib/guides";
import { DISCUSSIONS_URL, RUNTIME_CASE_COUNT, SPEC_URL } from "@/lib/runtimes";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

const GUIDE = guideFor("godot");
const REPO = GUIDE.runtime.repoUrl;
const ZIP_URL = `${REPO}/archive/refs/heads/main.zip`;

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
  { id: "install", title: "Install the addon" },
  { id: "play", title: "Play it in a scene" },
  { id: "choices", title: "Choices and locked options" },
  { id: "triggers", title: "Triggers: music, animation, events" },
  { id: "state", title: "Variables, quests and saving" },
  { id: "rules", title: "How the runner reads a graph" },
  { id: "reference", title: "Signals and methods" },
];

const QUICK_START = `
extends Control

@onready var dialogue: DialogueForgeRunner = $DialogueForgeRunner
@onready var speaker: Label = $Box/Speaker
@onready var text: Label = $Box/Text
@onready var choices: VBoxContainer = $Box/Choices

var waiting_for_player := false

func _ready() -> void:
	dialogue.line_shown.connect(_on_line_shown)
	dialogue.dialogue_ended.connect(_on_dialogue_ended)
	dialogue.start()  # the first Start node; or dialogue.start("Combat")

func _on_line_shown(line: DialogueForgeRunner.Line, options: Array) -> void:
	speaker.text = line.speaker
	speaker.modulate = Color(line.color) if line.color != "" else Color.WHITE
	text.text = line.text  # {playerName} and other variables are already filled in
	waiting_for_player = options.is_empty()
	_show_choices(options)

func _unhandled_input(event: InputEvent) -> void:
	# A line with no choices waits for the player to move on.
	if waiting_for_player and event.is_action_pressed("ui_accept"):
		waiting_for_player = false
		dialogue.advance()

func _on_dialogue_ended(_end_node_id: String) -> void:
	waiting_for_player = false
	hide()
`;

const CHOICES = `
func _show_choices(options: Array) -> void:
	for child in choices.get_children():
		child.queue_free()
	for choice: DialogueForgeRunner.Choice in options:
		var button := Button.new()
		button.text = choice.text if choice.text != "" else "Continue"
		button.disabled = not choice.available  # its conditions fail right now
		button.pressed.connect(dialogue.choose.bind(choice.index))
		choices.add_child(button)
`;

const TRIGGERS = `
func _ready() -> void:
	# ...
	dialogue.trigger_fired.connect(_on_trigger)

func _on_trigger(event_name: String, params: Dictionary, _node_id: String, _mode: String) -> void:
	match event_name:
		"PlayMusic":  # params: {"track": "battle_theme", "volume": "0.8"}
			$Music.stream = load("res://audio/%s.ogg" % params["track"])
			$Music.volume_db = linear_to_db(float(params.get("volume", "1")))
			$Music.play()
		"PlayAnimation":  # params: {"clip": "attack"}
			$Guard/AnimationPlayer.play(params["clip"])
`;

const STATE = `
# Before the dialogue: set what the game already knows.
dialogue.set_variable("playerName", "Ash")
dialogue.set_variable("playerCourage", 7)

# During it: react to changes made by Set Variable nodes.
dialogue.variable_changed.connect(func(var_name, value, _previous):
	print(var_name, " is now ", value))
dialogue.quest_changed.connect(func(quest, _previous_stage):
	$QuestLog.update_quest(quest.name, quest.stage_name, quest.status))

# Saving: variables and quests, as a Dictionary you can store with your save.
var saved := dialogue.save_state()
# ...later
dialogue.load_state(saved)
`;

const LOAD_IN_CODE = `
var dialogue := DialogueForgeRunner.new()
add_child(dialogue)
dialogue.load_json(FileAccess.get_file_as_string("res://dialogue/intro.forge.json"))
dialogue.start()
`;

const STRUCTURED_DATA = jsonLdScript(
  guideJsonLd(GUIDE, absoluteUrl, SITE_URL, SITE_NAME),
  breadcrumbJsonLd(CRUMBS),
);

export default function GodotGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      <GuidePage
        crumbs={CRUMBS}
        title={GUIDE.h1}
        lede={
          <>
            Write the conversation in Dialogue Forge, a free visual editor in your browser, then play it in Godot with
            a small GDScript addon. Choices, conditions, variables, quests and triggers all carry over, and your scene
            draws the dialogue box however you like.
          </>
        }
        facts={[
          "Godot 4.3 or later",
          "Pure GDScript, no dependencies",
          "MIT licence",
          <a key="repo" href={REPO} target="_blank" rel="noopener noreferrer">Source on GitHub</a>,
        ]}
        sections={SECTIONS}
      >
        <GuideSection id="write" title="Write the dialogue">
          <ol>
            <li>
              Open the <Link href="/editor">editor</Link>. There’s no account to make. To follow along with a finished
              example, click <strong>Load demo project</strong> on the empty canvas: it has two conversations, Main
              Story and Combat, with choices, a condition on a variable and three triggers.
            </li>
            <li>
              Press <strong>Preview</strong> to play it through in the browser. Fix the writing here, where it’s
              quick, before it goes into the game.
            </li>
            <li>
              Open the <strong>⋯</strong> menu, choose <strong>Export JSON</strong> and pick Godot. You get a{" "}
              <code>.forge.json</code> file: the whole project, with characters, variables and quests.
            </li>
          </ol>
          <p>
            Put the file anywhere in your Godot project, for example <code>res://dialogue/</code>. Godot imports it as
            a JSON resource, so there’s no import step. When you change the dialogue, export again and replace
            the file.
          </p>
        </GuideSection>

        <GuideSection id="install" title="Install the addon">
          <ol>
            <li>
              <a href={ZIP_URL}>Download the addon</a> (or clone <a href={REPO}>the repository</a>) and copy its{" "}
              <code>addons/dialogue_forge</code> folder into your project’s <code>addons</code> folder.
            </li>
            <li>
              Turn it on in <strong>Project → Project Settings → Plugins</strong>. That registers the{" "}
              <code>DialogueForgeRunner</code> node. There’s nothing else to set up.
            </li>
          </ol>
          <Callout>
            To see it working first, open the repository itself as a Godot project and press Play: its main scene
            plays the demo project. <strong>Space</strong> moves on, <strong>1</strong> to <strong>9</strong> choose.
          </Callout>
        </GuideSection>

        <GuideSection id="play" title="Play it in a scene">
          <p>
            Add a <strong>DialogueForgeRunner</strong> node to your scene and drop the <code>.forge.json</code> on its{" "}
            <strong>Dialogue</strong> property. The runner has no UI of its own: it emits a signal for each line, and
            your scene shows it. Here a <code>Control</code> with two labels and a <code>VBoxContainer</code> for the
            choices:
          </p>
          <Code label="dialogue_box.gd">{QUICK_START}</Code>
          <p>
            <code>start()</code> takes a Start node’s name, such as <code>&quot;Combat&quot;</code>, or any
            node’s id. Without one it starts at the first Start node. Turn on the runner’s{" "}
            <strong>Autostart</strong> property to start when the scene loads.
          </p>
          <p>To load a file in code instead of in the Inspector:</p>
          <Code label="GDScript">{LOAD_IN_CODE}</Code>
        </GuideSection>

        <GuideSection id="choices" title="Choices and locked options">
          <p>
            <code>line_shown</code> passes the line and its choices. A line followed by a Branch node gets the
            Branch’s options as its own choices, so the player sees the question and the answers together.
          </p>
          <Code label="dialogue_box.gd">{CHOICES}</Code>
          <ul>
            <li>
              A choice whose conditions fail is still in the list, with <code>available = false</code>, so you can show
              it locked (as above) or skip it. <code>choose()</code> refuses it.
            </li>
            <li>
              A Branch on its own, with no line before it, emits <code>choices_shown</code> instead. Connect it to the
              same <code>_show_choices</code>.
            </li>
            <li>
              When none of the choices is available, the dialogue ends, so the player is never stuck.
            </li>
          </ul>
        </GuideSection>

        <GuideSection id="triggers" title="Triggers: music, animation, events">
          <p>
            A Trigger node tells the game to do something. The runner emits <code>trigger_fired</code> with the
            node’s <strong>Event Name</strong> (or its label when that’s empty) and its{" "}
            <strong>Parameters</strong>, which are always text. The demo’s Combat chapter has two:
          </p>
          <Code label="dialogue_box.gd">{TRIGGERS}</Code>
          <p>
            The trigger’s <strong>Execution Mode</strong> decides when it fires: <code>immediate</code> as soon as
            play reaches it, <code>beforeNext</code> just before the next line appears, <code>afterNext</code> when the
            player moves past the next line. That last one is how a door opens after the guard finishes talking.
          </p>
        </GuideSection>

        <GuideSection id="state" title="Variables, quests and saving">
          <p>
            Variables are read and set by name, the same names you see in the editor. Conditions on choices and
            edges are checked against them when play reaches that point.
          </p>
          <Code label="GDScript">{STATE}</Code>
          <p>
            Variables keep their values from one <code>start()</code> to the next, so one runner can carry what the
            player did through the whole game. <code>reset()</code> puts every variable back to its default and every
            quest to not started.
          </p>
        </GuideSection>

        <GuideSection id="rules" title="How the runner reads a graph">
          <ul>
            <li>
              <strong>Character nodes are lines.</strong> The runner stops at each one and waits for{" "}
              <code>advance()</code> or <code>choose()</code>.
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
            are in the <a href={SPEC_URL}>runtime spec</a>, and the addon passes its {RUNTIME_CASE_COUNT} shared test
            cases, like the <Link href="/guides/unity">Unity package</Link> and the{" "}
            <Link href="/guides/react">npm package</Link>, so a dialogue plays the same in each.
          </p>
        </GuideSection>

        <GuideSection id="reference" title="Signals and methods">
          <Table
            head={["Signal", "When"]}
            rows={[
              [<code key="s">line_shown(line, choices)</code>, "A line is ready. choices is empty when the player just moves on."],
              [<code key="s">choices_shown(node_id, choices)</code>, "The player has to choose, with no line (a Branch on its own)."],
              [<code key="s">trigger_fired(event_name, params, node_id, mode)</code>, "A Trigger node fires, at its timing."],
              [<code key="s">variable_changed(var_name, value, previous)</code>, "A Set Variable node changes a variable."],
              [<code key="s">quest_changed(quest, previous_stage)</code>, "A Set Variable node moves a quest."],
              [<code key="s">custom_action(node_id, label, attributes)</code>, "A Custom action node is reached."],
              [<code key="s">dialogue_ended(end_node_id)</code>, "The dialogue is over. Empty when it ran out of edges instead of reaching an End node."],
            ]}
          />
          <Table
            head={["Method", "Does"]}
            rows={[
              [<code key="m">start(entry := &quot;&quot;)</code>, "Starts at a Start node (by name) or any node (by id)."],
              [<code key="m">advance()</code>, "Moves past a line with no choices."],
              [<code key="m">choose(index)</code>, "Picks a choice."],
              [<code key="m">get_variable(name)</code>, "Reads a variable. set_variable(name, value) sets one, or moves a quest to a stage."],
              [<code key="m">get_quest(name)</code>, "The quest's stage, stage name and status."],
              [<code key="m">save_state()</code>, "Variables and quests as a Dictionary. load_state(state) restores them."],
              [<code key="m">stop()</code>, "Stops without firing waiting triggers. reset() restores the defaults."],
            ]}
          />
          <p>
            A call that isn’t possible right now, such as <code>advance()</code> while choices are on offer,
            returns <code>false</code>, changes nothing and leaves the reason in <code>last_error</code>. The{" "}
            <a href={REPO}>README</a> lists every field of <code>Line</code> and <code>Choice</code>.
          </p>
        </GuideSection>

        <GuideSection id="next" title="Next">
          <Cards
            links={[
              { href: REPO, title: "Dialogue Forge for Godot", text: "The addon's source, README and issues on GitHub." },
              { href: "/how-to-use#json-format", title: "The export format", text: "What's in a .forge.json, with its JSON Schema." },
              { href: DISCUSSIONS_URL, title: "Questions and showcase", text: "Ask on GitHub Discussions, or show what you made." },
            ]}
          />
        </GuideSection>
      </GuidePage>
    </>
  );
}
