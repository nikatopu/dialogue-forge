"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import style from "./GuidePage.module.scss";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // No clipboard access (an insecure context or a refused permission):
      // the code is still there to select by hand.
    }
  }

  return (
    <button type="button" className={style.copy} onClick={copy} aria-label={copied ? "Copied" : "Copy code"}>
      {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span aria-hidden="true">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
