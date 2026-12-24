import Link from "next/link";
import cn from "classnames";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import style from "./CompareCta.module.scss";

interface CompareCtaProps {
  /** Line under the title; defaults to naming the tools people ask about most. */
  text?: string;
  className?: string;
}

/** A small card that points to /compare, for the landing, pricing and guide pages. */
export function CompareCta({ text, className }: CompareCtaProps) {
  return (
    <aside className={cn(style.card, className)} aria-label="Compare dialogue tools">
      <span className={style.icon} aria-hidden="true">
        <GitCompareArrows size={18} />
      </span>
      <div className={style.body}>
        <p className={style.title}>How does Dialogue Forge compare?</p>
        <p className={style.text}>
          {text ??
            "An honest side-by-side with Twine, Ink, Yarn Spinner, Arcweave and a dozen more, including where another tool is the better pick."}
        </p>
      </div>
      <Link href="/compare" className={style.link}>
        See the comparison
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </aside>
  );
}
