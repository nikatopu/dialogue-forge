import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import style from "./LandingHero.module.scss";

/** A real screenshot of the editor (roadmap MK-32). A new screenshot gets a new file name: next/image keeps each copy for 31 days. */
const SCREENSHOT = {
  src: "/landing/editor-2026-12.png",
  width: 2880,
  height: 1620,
  alt: "The Dialogue Forge editor: two branching conversations as a node graph, with the inspector open on Elder Voss's line",
};

const TRUST_CHIPS = [
  "No account needed",
  "Free incl. commercial use",
  "Exports to any engine",
];

export function LandingHero() {
  return (
    <section className={style.hero}>
      {/*
        No entrance animation here on purpose. The headline is the page's
        largest text, and starting it at opacity 0 kept it from counting as
        painted until JavaScript hydrated and faded it in, which is what made
        the landing page's LCP slow. The screenshot doesn't animate either: on
        a wide screen it is the largest thing painted.
      */}
      <div className={style.content}>
        <span className={style.eyebrow}>
          Branching dialogue, forged in your browser.
        </span>

        <h1 className={style.title}>
          The free, zero&#8209;setup
          <br />
          <span className={style.titleAccent}>visual dialogue editor</span>
        </h1>

        <p className={style.subtitle}>
          Design branching conversations as a graph, gate them behind variables
          and conditions, then play them in Godot, Unity or the web with a free
          runtime, or export clean JSON for any engine. No account, no seat
          pricing, no lock-in.
        </p>

        <div className={style.actions}>
          <Link href="/editor" className={style.primaryCta}>
            Open the editor — no signup
            <ArrowRight size={15} />
          </Link>
          <a href="#how-it-works" className={style.secondaryCta}>
            See how it works
          </a>
        </div>

        <ul className={style.trustChips}>
          {TRUST_CHIPS.map((chip) => (
            <li key={chip} className={style.trustChip}>
              <Check size={13} />
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <figure className={style.preview}>
        <Image
          src={SCREENSHOT.src}
          width={SCREENSHOT.width}
          height={SCREENSHOT.height}
          alt={SCREENSHOT.alt}
          sizes="(min-width: 1216px) 46rem, (min-width: 1024px) 54vw, 100vw"
          preload
          className={style.screenshot}
        />
      </figure>
    </section>
  );
}
