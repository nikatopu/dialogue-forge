"use client";

import { createClient } from "@/lib/supabase/client";
import {
  dataUrlToBlob,
  getLocalPortrait,
  isDataUrl,
  isLocalAsset,
  mapPortraitRefs,
  PortraitError,
} from "@/lib/characters/portraits";
import { PLANS, formatBytes } from "@/lib/billing/plans";
import { BILLING_ENABLED } from "@/lib/billing/config";
import type { CharacterNodeData, ProjectContent } from "@/types";

/**
 * Portrait uploads for cloud projects, in the Supabase Storage bucket
 * `portraits` (see lib/supabase/schema.sql, v1.5.0 section).
 *
 * Files live at `<user id>/<project id>/<uuid>.<ext>`. The bucket is public
 * for reading, so a portrait URL works in exports and game engines; only the
 * owner can upload, list or delete in their folder.
 */

const BUCKET = "portraits";
const PUBLIC_MARKER = `/storage/v1/object/public/${BUCKET}/`;

/** Free plan allowance for uploaded portraits; paid plans get more (lib/billing/plans.ts). */
export const FREE_PORTRAIT_STORAGE_BYTES = PLANS.free.limits.portraitBytes;

/** Files uploaded less than this long ago are never cleaned up (another tab may still be saving them). */
const CLEANUP_GRACE_MS = 60 * 60 * 1000;

const EXTENSIONS: Record<string, string> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
};

async function currentUserId(): Promise<string> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) throw new PortraitError("Sign in to upload portraits to a cloud project.");
  return session.user.id;
}

/** Storage path of a portrait URL in our bucket, or null for any other URL. */
export function portraitPath(url: string | undefined): string | null {
  if (!url) return null;
  const at = url.indexOf(PUBLIC_MARKER);
  if (at === -1) return null;
  return decodeURIComponent(url.slice(at + PUBLIC_MARKER.length).split("?")[0]);
}

function publicUrl(path: string): string {
  return createClient().storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Every portrait reference a project uses. */
function referencedRefs(content: Pick<ProjectContent, "characters" | "nodes">): Set<string> {
  const refs = new Set<string>();
  for (const c of content.characters) {
    if (c.portrait) refs.add(c.portrait);
    for (const ref of Object.values(c.emotionPortraits)) if (ref) refs.add(ref);
  }
  for (const n of content.nodes) {
    if (n.type === "character") {
      const p = (n.data as CharacterNodeData).portrait;
      if (p) refs.add(p);
    }
  }
  return refs;
}

async function storageError(message: string): Promise<PortraitError> {
  // Uploads are refused by the bucket policy once the allowance is used up.
  try {
    const [used, allowance] = await Promise.all([portraitService.usage(), portraitService.allowance()]);
    if (used >= allowance) {
      return new PortraitError(
        `Portrait storage is full (${formatBytes(allowance)}). Remove portraits you no longer use${BILLING_ENABLED ? ", or see Pricing for more space" : ""}.`,
      );
    }
  } catch {
    // Fall through to the generic message.
  }
  return new PortraitError(message);
}

export const portraitService = {
  /** Upload a prepared image to a cloud project and return its public URL. */
  async upload(blob: Blob, projectId: string): Promise<string> {
    const userId = await currentUserId();
    const ext = EXTENSIONS[blob.type] ?? "webp";
    const path = `${userId}/${projectId}/${crypto.randomUUID()}.${ext}`;
    const { error } = await createClient()
      .storage.from(BUCKET)
      .upload(path, blob, { contentType: blob.type, cacheControl: "31536000", upsert: false });
    if (error) throw await storageError("Couldn't upload the portrait. Check your connection and try again.");
    return publicUrl(path);
  },

  /** Bytes of portrait storage the signed-in user has used, across all projects. */
  async usage(): Promise<number> {
    const { data, error } = await createClient().rpc("portrait_storage_used");
    if (error) throw error;
    return Number(data ?? 0);
  },

  /** Bytes the signed-in user's plan allows. Free's allowance if it can't be read. */
  async allowance(): Promise<number> {
    const { data, error } = await createClient().rpc("portrait_storage_limit");
    return error || data == null ? FREE_PORTRAIT_STORAGE_BYTES : Number(data);
  },

  /** Delete every portrait stored for a project (when the project is deleted). */
  async removeProjectFolder(projectId: string): Promise<void> {
    const userId = await currentUserId();
    const folder = `${userId}/${projectId}`;
    const storage = createClient().storage.from(BUCKET);
    const { data } = await storage.list(folder, { limit: 1000 });
    const paths = (data ?? []).map((f) => `${folder}/${f.name}`);
    if (paths.length > 0) await storage.remove(paths);
  },

  /**
   * Delete a project's uploaded portraits that nothing references any more,
   * e.g. after a portrait was replaced. Run when a project opens, when the
   * undo history is empty, and skips anything uploaded in the last hour.
   */
  async removeUnreferenced(projectId: string, content: Pick<ProjectContent, "characters" | "nodes">): Promise<void> {
    const userId = await currentUserId();
    const folder = `${userId}/${projectId}`;
    const storage = createClient().storage.from(BUCKET);
    const { data } = await storage.list(folder, { limit: 1000 });
    if (!data?.length) return;

    const referenced = new Set(
      [...referencedRefs(content)].map((ref) => portraitPath(ref)).filter((p): p is string => !!p),
    );
    const cutoff = Date.now() - CLEANUP_GRACE_MS;
    const stale = data
      .filter((f) => !referenced.has(`${folder}/${f.name}`))
      .filter((f) => f.created_at && new Date(f.created_at).getTime() < cutoff)
      .map((f) => `${folder}/${f.name}`);
    if (stale.length > 0) await storage.remove(stale);
  },
};

/**
 * Make every portrait in a cloud project's content live in that project's
 * own folder:
 *   - images kept only in this browser (`asset:`) or inline (`data:`) are uploaded;
 *   - the user's uploads that belong to another of their projects (a paste,
 *     or a duplicated project) are copied, so deleting the other project
 *     can't break this one.
 * Other URLs are left alone. Returns the new content and the references that
 * changed (old → new), so the editor can update its copy.
 */
export async function ensureProjectPortraits(
  content: ProjectContent,
  projectId: string,
): Promise<{ content: ProjectContent; changed: Map<string, string> }> {
  const userId = await currentUserId();
  const ownFolder = `${userId}/${projectId}/`;
  const storage = createClient().storage.from(BUCKET);

  const needsWork = (ref: string) => {
    if (isLocalAsset(ref) || isDataUrl(ref)) return true;
    const path = portraitPath(ref);
    return !!path && path.startsWith(`${userId}/`) && !path.startsWith(ownFolder);
  };

  return mapPortraitRefs(content, needsWork, async (ref) => {
    try {
      if (isLocalAsset(ref) || isDataUrl(ref)) {
        const blob = isLocalAsset(ref) ? await getLocalPortrait(ref) : await dataUrlToBlob(ref);
        // An `asset:` from another browser can't be uploaded from here; keep it.
        return blob ? await portraitService.upload(blob, projectId) : ref;
      }
      const from = portraitPath(ref)!;
      const to = `${ownFolder}${from.split("/").pop()}`;
      const { error } = await storage.copy(from, to);
      // "Already exists" means an earlier save copied it; reuse it.
      if (error && !/exist/i.test(error.message)) return ref;
      return publicUrl(to);
    } catch {
      return ref;
    }
  });
}
