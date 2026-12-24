"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { track } from "@/lib/analytics";
import { TRAILER } from "../landingContent";
import style from "./LandingTrailer.module.scss";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
} as const;

const MINUTES = Math.floor(TRAILER.durationSeconds / 60);
const SECONDS = TRAILER.durationSeconds % 60;
const DURATION = `${MINUTES}:${String(SECONDS).padStart(2, "0")}`;

const WATCH_URL = `https://www.youtube.com/watch?v=${TRAILER.youtubeId}`;

/**
 * The trailer (roadmap MK-16), click to play.
 *
 * Until play is pressed this is a poster served from this site and a button,
 * so the page makes no request to YouTube: no third-party script, no cookies,
 * nothing added to LCP. Pressing play swaps in the youtube-nocookie.com player
 * with autoplay on. The privacy page lists YouTube because of that player.
 */
export function LandingTrailer() {
  const [playing, setPlaying] = useState(false);

  function play() {
    setPlaying(true);
    track("trailer_play", {});
  }

  return (
    <section id="trailer" className={style.section} aria-labelledby="trailer-title">
      <motion.div className={style.header} {...fadeIn}>
        <h2 id="trailer-title" className={style.title}>
          See it in two minutes
        </h2>
        <p className={style.subtitle}>
          Drag in nodes, branch the player&#39;s choices, lock one behind a
          condition, then play the conversation through in the editor.
        </p>
      </motion.div>

      <motion.div className={style.frame} {...fadeIn}>
        {playing ? (
          <iframe
            // The button that started it is gone, so focus moves to the player
            // instead of falling back to <body>.
            ref={(el) => el?.focus()}
            className={style.player}
            src={`https://www.youtube-nocookie.com/embed/${TRAILER.youtubeId}?autoplay=1&rel=0`}
            title={TRAILER.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className={style.poster}
            onClick={play}
            aria-label={`Play the trailer, ${DURATION}, from YouTube`}
          >
            <Image
              src={TRAILER.poster}
              alt=""
              fill
              sizes="(min-width: 960px) 56rem, 100vw"
              className={style.posterImage}
            />
            <span className={style.playIcon} aria-hidden>
              <Play size={26} fill="currentColor" />
            </span>
            <span className={style.duration} aria-hidden>
              {DURATION}
            </span>
          </button>
        )}
      </motion.div>

      <p className={style.note}>
        Plays from YouTube in privacy-enhanced mode, only once you press play.{" "}
        <a href={WATCH_URL} target="_blank" rel="noopener noreferrer" className={style.noteLink}>
          Watch on YouTube
        </a>
      </p>
    </section>
  );
}
