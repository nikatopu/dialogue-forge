"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, HardDrive, Upload, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { saveContentToCloud } from "@/lib/services/cloudDraft";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { useProjectStore } from "@/store/useProjectStore";
import { clearProjectContent, readProjectContent } from "@/store/projectContent";
import { toast } from "@/lib/toast";
import cn from "classnames";
import style from "./CloudMigrationModal.module.scss";
import { useShallow } from "zustand/react/shallow";

interface CloudMigrationModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (projectId: string) => void;
}

export function CloudMigrationModal({ open, onClose, onSuccess }: CloudMigrationModalProps) {
  const [keepLocal, setKeepLocal] = useState(true);
  const [phase, setPhase] = useState<"idle" | "saving" | "done">("idle");
  const nodeCount = useGraphStore((s) => s.nodes.length);
  const {
    projectName,
    setCurrentProjectId,
  } = useEditorStore(
    useShallow((s) => ({
      projectName: s.projectName,
      setCurrentProjectId: s.setCurrentProjectId,
    })),
  );
  const {
    canCreateCloudProject,
    cloudProjectCount,
    loadProjects,
  } = useProjectStore(
    useShallow((s) => ({
      canCreateCloudProject: s.canCreateCloudProject,
      cloudProjectCount: s.cloudProjectCount,
      loadProjects: s.loadProjects,
    })),
  );
  const atLimit = !canCreateCloudProject();

  async function handleImport() {
    if (atLimit) { toast.error("Cloud project limit reached (5/5). Upgrade to save more."); return; }
    setPhase("saving");
    try {
      const { theme } = useEditorStore.getState();
      // The local draft keeps its browser-stored portraits; the cloud copy gets uploads.
      const { project } = await saveContentToCloud(readProjectContent(), projectName, theme);
      setCurrentProjectId(project.id);
      await loadProjects();
      if (!keepLocal) clearProjectContent();
      setPhase("done");
      toast.success(`"${project.name}" saved to cloud`);
      setTimeout(() => { setPhase("idle"); onSuccess?.(project.id); onClose(); }, 900);
    } catch (err) {
      setPhase("idle");
      const msg = err instanceof Error ? err.message : "Unknown error";
      if (msg.toLowerCase().includes("auth") || msg.toLowerCase().includes("not authenticated")) toast.error("Sign in to save projects to the cloud.");
      else if (!navigator.onLine) toast.error("You're offline. Connect to the internet and try again.");
      else toast.error("Failed to save to cloud. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className={style.overlay} onClick={(e) => { if (e.target === e.currentTarget && phase === "idle") onClose(); }}>
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 8 }} transition={{ type: "spring", stiffness: 380, damping: 28 }} className={style.panel}>
            <div className={style.header}>
              <div className={style.headerIcon}><Upload size={16} style={{ color: "var(--accent-blue)" }} /></div>
              <div>
                <p className={style.headerTitle}>Import to Cloud</p>
                <p className={style.headerSub}>Upload your local draft as a cloud project</p>
              </div>
            </div>
            <div className={style.body}>
              <div className={style.draftSummary}>
                <div className={style.draftIcon}><HardDrive size={14} style={{ color: "var(--muted-foreground)" }} /></div>
                <div className={style.draftMeta}>
                  <p className={style.draftName}>{projectName}</p>
                  <p className={style.draftSub}>{nodeCount} node{nodeCount !== 1 ? "s" : ""} · local draft</p>
                </div>
                <Cloud size={14} style={{ color: "color-mix(in oklch, var(--accent-blue) 70%, transparent)", flexShrink: 0 }} />
              </div>
              {atLimit && <p className={style.limitWarning}>Cloud project limit reached ({cloudProjectCount}/5). Delete a project to continue.</p>}
              <button type="button" onClick={() => setKeepLocal((v) => !v)} className={style.keepLocalBtn}>
                <div className={cn(style.checkbox, keepLocal && style.checkboxChecked)}>
                  {keepLocal && <svg viewBox="0 0 10 8" className={style.checkIcon} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="1,4 3.5,6.5 9,1" /></svg>}
                </div>
                <span className={style.keepLocalLabel}>Keep local copy after importing</span>
              </button>
            </div>
            <div className={style.footer}>
              <Button variant="outline" size="sm" style={{ height: "2rem", fontSize: "0.75rem" }} onClick={onClose} disabled={phase !== "idle"}>Cancel</Button>
              <Button size="sm" style={{ height: "2rem", fontSize: "0.75rem", gap: "0.375rem" }} onClick={handleImport} disabled={nodeCount === 0 || phase !== "idle" || atLimit}>
                {phase === "saving" ? <><Loader2 size={14} className="animate-spin" />Saving…</> : phase === "done" ? <><CheckCircle2 size={14} />Saved!</> : <><Upload size={14} />Import to Cloud</>}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
