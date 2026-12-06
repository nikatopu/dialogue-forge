"use client";

/**
 * Keeps one harmless browser warning out of error reports.
 *
 * "ResizeObserver loop completed with undelivered notifications" (and its
 * older wording, "ResizeObserver loop limit exceeded") fires when an observer's
 * callback changes layout, which React Flow and the resizable panels do
 * routinely. The browser just delivers the rest next frame; nothing is broken.
 * It was every JavaScript error Clarity recorded, which would hide real ones.
 *
 * Registered in the capture phase at app start, so it runs before any error
 * reporter that loads later (Clarity only loads after cookie consent).
 */

const BENIGN_MESSAGES = [
  "ResizeObserver loop completed with undelivered notifications",
  "ResizeObserver loop limit exceeded",
];

let installed = false;

export function silenceBenignErrors(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;

  window.addEventListener(
    "error",
    (event) => {
      const message = event.message ?? "";
      if (BENIGN_MESSAGES.some((benign) => message.startsWith(benign))) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true,
  );
}
