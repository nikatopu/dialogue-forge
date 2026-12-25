import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MAIN_REPO_URL, RUNTIMES } from "@/lib/runtimes";
import style from "./LandingEngines.module.scss";

/**
 * "Runs in your engine" (roadmap MK-32): the code a developer writes to play
 * an export, in the engines picked for v1.7, then who makes Dialogue Forge,
 * with the source and licence. The snippets are cut from the guides, which
 * were run in Godot 4.3 and compiled against the Unity package.
 */
const SNIPPETS = [
  {
    id: "godot",
    label: "Godot 4 · GDScript",
    code: `@onready var dialogue: DialogueForgeRunner = $DialogueForgeRunner

func _ready() -> void:
	dialogue.line_shown.connect(_on_line_shown)
	dialogue.trigger_fired.connect(func(event_name, params, _id, _mode):
		print("Play ", event_name, " ", params))
	dialogue.start()

func _on_line_shown(line, choices: Array) -> void:
	$Speaker.text = line.speaker
	$Text.text = line.text  # {playerName} already filled in`,
  },
  {
    id: "unity",
    label: "Unity · C#",
    code: `[SerializeField] DialogueForgePlayer player;

void Awake()
{
    player.LineShown += (line, choices) =>
    {
        speaker.text = line.Speaker;
        text.text = line.Text; // {playerName} already filled in
    };
    player.TriggerFired += t => Debug.Log($"Play {t.Name}");
    player.Ended += _ => gameObject.SetActive(false);
}`,
  },
];

export function LandingEngines() {
  return (
    <section id="engines" className={style.section} aria-labelledby="engines-title">
      <div className={style.header}>
        <h2 id="engines-title" className={style.title}>Runs in your engine</h2>
        <p className={style.subtitle}>
          Free, MIT-licensed runtimes play your export: lines, choices with their conditions, variables, quests and
          triggers. Your game draws the dialogue box; the runtime tells it what to show.
        </p>
      </div>

      <div className={style.snippets}>
        {SNIPPETS.map((s) => {
          const runtime = RUNTIMES.find((r) => r.id === s.id)!;
          return (
            <figure key={s.id} className={style.snippet}>
              <figcaption className={style.snippetHead}>
                <span>{s.label}</span>
                <Link href={runtime.guidePath} className={style.snippetLink}>
                  Guide
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </figcaption>
              <pre className={style.code}>
                <code>{s.code}</code>
              </pre>
            </figure>
          );
        })}
      </div>

      <p className={style.more}>
        Making a web game or a visual novel in the browser?{" "}
        <Link href="/guides/react">dialogue-forge on npm</Link> plays it in JavaScript and React. Another engine reads
        the plain JSON: <Link href="/how-to-use#json-format">the format</Link> has a JSON Schema.
      </p>

      <div className={style.maker}>
        <Image src="/landing/maker.jpg" alt="" width={44} height={44} unoptimized className={style.avatar} />
        <p className={style.makerText}>
          Made by <a href="https://github.com/nikatopu">Nikoloz Topuridze</a>. The editor’s source is on{" "}
          <a href={MAIN_REPO_URL}>GitHub</a> under <a href={`${MAIN_REPO_URL}/blob/main/LICENSE.md`}>FSL-1.1-MIT</a>,
          which turns each version into MIT after two years; the runtimes are MIT now.
        </p>
      </div>
    </section>
  );
}
