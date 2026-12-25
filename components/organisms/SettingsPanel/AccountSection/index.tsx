"use client";

import { useState } from "react";
import { Cloud, CreditCard, Download, LogOut, GitBranch, Globe, Loader2, Upload, User } from "lucide-react";
import Link from "next/link";
import cn from "classnames";
import { Button } from "@/components/atoms/Button";
import { Separator } from "@/components/atoms/Separator";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { useProjectStore } from "@/store/useProjectStore";
import { FREE_PLAN_CLOUD_LIMIT } from "@/lib/services/projectService";
import { saveContentToCloud } from "@/lib/services/cloudDraft";
import { downloadProjectFile } from "@/lib/exportGraph";
import { readProjectContent } from "@/store/projectContent";
import { SignInModal } from "@/components/organisms/SignInModal";
import { useEmailPreference } from "@/hooks/useEmailPreference";
import { toast } from "@/lib/toast";
import sections from "../sections.module.scss";
import style from "./AccountSection.module.scss";
import { useShallow } from "zustand/react/shallow";

export function AccountSection() {
  const { settingsOpen } = useEditorStore(useShallow((s) => ({ settingsOpen: s.settingsOpen })));
  const {
    user,
    signOut,
    cloudProjectCount,
    canCreateCloudProject,
    loadProjects,
  } = useProjectStore(
    useShallow((s) => ({
      user: s.user,
      signOut: s.signOut,
      cloudProjectCount: s.cloudProjectCount,
      canCreateCloudProject: s.canCreateCloudProject,
      loadProjects: s.loadProjects,
    })),
  );
  const { nodes } = useGraphStore(useShallow((s) => ({ nodes: s.nodes })));
  const {
    currentProjectId,
    setCurrentProjectId,
  } = useEditorStore(
    useShallow((s) => ({
      currentProjectId: s.currentProjectId,
      setCurrentProjectId: s.setCurrentProjectId,
    })),
  );
  const [signInOpen, setSignInOpen] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const isLocalDraft = !currentProjectId && nodes.length > 0;
  const emailPreference = useEmailPreference();
  const emailOptedIn = emailPreference.status === "in";

  async function toggleProductEmails() {
    const saved = await emailPreference.choose(!emailOptedIn);
    if (!saved) toast.error("Couldn't save your email preference. Try again.");
  }

  function handleExportLocal() {
    const { projectName } = useEditorStore.getState();
    downloadProjectFile(readProjectContent(), projectName).catch(() => toast.error("Export failed. Please try again."));
  }

  async function handleSaveDraftToCloud() {
    if (!user || !canCreateCloudProject()) return;
    setSavingDraft(true);
    try {
      const { projectName } = useEditorStore.getState();
      const { project, changed } = await saveContentToCloud(readProjectContent(), projectName);
      // The editor keeps working on this content, now as the cloud project.
      useGraphStore.getState().replacePortraitRefs(changed);
      setCurrentProjectId(project.id);
      await loadProjects();
    } catch {
      toast.error("Failed to save to cloud. Please try again.");
    } finally { setSavingDraft(false); }
  }

  // Closing Settings clears the spinner (adjusted while rendering, not in an effect).
  if (!settingsOpen && savingDraft) setSavingDraft(false);

  return (
    <div>
      <div className={sections.sectionHeader}><h2 className={sections.sectionTitle}>Account</h2></div>
      {user ? (
        <div className={style.stack}>
          <div className={style.profileCard}>
            <div className={style.profileRow}>
              {user.avatarUrl
                ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a Google/GitHub avatar URL; next/image would put each one through Vercel's billed image optimisation
                  <img src={user.avatarUrl} alt="" className={style.profileAvatar} />
                )
                : <div className={style.profileInitials}>{(user.fullName || user.email || "?")[0].toUpperCase()}</div>
              }
              <div className={style.profileMeta}>
                {user.fullName && <p className={style.profileName}>{user.fullName}</p>}
                {user.email && <p className={style.profileEmail}>{user.email}</p>}
                {user.provider && (
                  <p className={style.profileProvider}>
                    {user.provider === "github" ? <GitBranch size={10} /> : <Globe size={10} />}
                    {user.provider}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className={style.usageCard}>
            <div className={style.usageHeader}>
              <div className={style.usageLeft}><Cloud size={12} /><span>Cloud projects</span></div>
              <span className={style.usageCount}>{cloudProjectCount} / {FREE_PLAN_CLOUD_LIMIT}</span>
            </div>
            <div className={style.usageBar}>
              <div className={cn(style.usageFill, cloudProjectCount >= FREE_PLAN_CLOUD_LIMIT && style.usageFillLimit)} style={{ width: `${Math.min(100, (cloudProjectCount / FREE_PLAN_CLOUD_LIMIT) * 100)}%` }} />
            </div>
          </div>
          <div className={style.settingCard}>
            <div className={style.settingRow}>
              <div>
                <p className={style.settingTitle}>Plan: Free</p>
                <p className={style.settingDesc}>Pro and Premium are coming soon, with more cloud space.</p>
              </div>
              <Link href="/pricing" className={style.planLink}><CreditCard size={14} />See plans</Link>
            </div>
          </div>
          {emailPreference.status !== "unavailable" && (
            <div className={style.settingCard}>
              <div className={style.settingRow}>
                <div>
                  <p className={style.settingTitle}>Product emails</p>
                  <p className={style.settingDesc}>
                    An email when a release ships, and now and then a request for feedback.
                    A few a year at most. Off unless you turn it on.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={emailOptedIn}
                  aria-label="Product emails"
                  disabled={emailPreference.status === "unknown" || emailPreference.saving}
                  onClick={toggleProductEmails}
                  className={cn(style.toggle, emailOptedIn && style.toggleOn)}
                >
                  <span className={style.toggleKnob} />
                </button>
              </div>
            </div>
          )}
          <div className={style.actionList}>
            {isLocalDraft && canCreateCloudProject() && (
              <button type="button" onClick={handleSaveDraftToCloud} disabled={savingDraft} className={style.actionBtn}>
                {savingDraft ? <Loader2 size={14} className={style.spin} /> : <Upload size={14} />}
                {savingDraft ? "Saving to cloud…" : "Save local draft to cloud"}
              </button>
            )}
            {nodes.length > 0 && (
              <button type="button" onClick={handleExportLocal} className={style.actionBtn}><Download size={14} />Export local data</button>
            )}
            <Separator className={style.actionSeparator} />
            <button type="button" onClick={signOut} className={cn(style.actionBtn, style.actionBtnDanger)}><LogOut size={14} />Sign out</button>
          </div>
        </div>
      ) : (
        <div className={style.guestCard}>
          <div className={style.guestIconBox}><User size={18} className={style.guestIcon} /></div>
          <div>
            <p className={style.guestTitle}>No account</p>
            <p className={style.guestDesc}>Sign in to save projects to the cloud and access them from any device.</p>
          </div>
          <Button size="sm" className={style.signInBtn} onClick={() => setSignInOpen(true)}>Sign in</Button>
        </div>
      )}
      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
