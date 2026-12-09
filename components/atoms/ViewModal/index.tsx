"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import style from "./ViewModal.module.scss";

type ViewModalProps = {
  open: boolean;
  onClose: () => void;
  icon: React.ElementType;
  title: string;
  subtitle?: ReactNode;
  /** Buttons at the right of the header, before Close. */
  actions?: ReactNode;
  /** A row under the header, e.g. a picker. */
  toolbar?: ReactNode;
  children: ReactNode;
};

/**
 * A large read-only view over the editor (Quest map, Timeline): header,
 * optional toolbar, scrolling body. Full screen on phones. Escape closes it.
 */
export function ViewModal({ open, onClose, icon: Icon, title, subtitle, actions, toolbar, children }: ViewModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented) { e.preventDefault(); onClose(); }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className={style.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className={style.backdrop} onClick={onClose} />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className={style.panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <div className={style.header}>
              <div className={style.headerIcon}><Icon size={14} /></div>
              <div className={style.titles}>
                <h2 className={style.title}>{title}</h2>
                {subtitle && <p className={style.subtitle}>{subtitle}</p>}
              </div>
              <div className={style.actions}>
                {actions}
                <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close">
                  <X size={15} />
                </Button>
              </div>
            </div>
            {toolbar && <div className={style.toolbar}>{toolbar}</div>}
            <div className={style.body}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
