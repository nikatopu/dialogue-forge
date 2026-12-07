"use client";

import type { CharacterNodeData, ProjectCharacter, ProjectContent } from "@/types";

/**
 * Portrait images: resizing uploads, and keeping images for local projects in
 * this browser's IndexedDB. Local projects are saved in localStorage (~5 MB in
 * total), which can't hold images, so the project only stores an `asset:<id>`
 * reference and the image itself lives in IndexedDB. Cloud uploads are in
 * lib/services/portraitService.ts.
 */

export const LOCAL_ASSET_PREFIX = "asset:";
/** Longest side of a stored portrait, in pixels. */
export const PORTRAIT_MAX_PX = 512;
/** Hard cap for one stored portrait; matches the `portraits` bucket limit in schema.sql. */
export const PORTRAIT_MAX_BYTES = 1024 * 1024;
/** Files bigger than this aren't even decoded. */
const SOURCE_MAX_BYTES = 15 * 1024 * 1024;

export function isLocalAsset(ref: string | undefined): ref is string {
  return !!ref && ref.startsWith(LOCAL_ASSET_PREFIX);
}

export function isDataUrl(ref: string | undefined): ref is string {
  return !!ref && ref.startsWith("data:image/");
}

/* ─── Resizing ─────────────────────────────────────────────── */

export class PortraitError extends Error {}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function decode(file: Blob): Promise<{ source: CanvasImageSource; width: number; height: number }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height };
    } catch {
      // Fall through to <img>, which some browsers decode more formats with.
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return { source: img, width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Shrink an image to at most 512 px on its longest side and re-encode it,
 * as WebP where the browser can, PNG otherwise (JPEG if PNG is too big).
 */
export async function preparePortraitImage(file: Blob): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new PortraitError("That file isn't an image.");
  if (file.size > SOURCE_MAX_BYTES) throw new PortraitError("That image is over 15 MB. Pick a smaller one.");

  let decoded;
  try {
    decoded = await decode(file);
  } catch {
    throw new PortraitError("Couldn't read that image. Try a PNG, JPEG or WebP.");
  }

  const scale = Math.min(1, PORTRAIT_MAX_PX / Math.max(decoded.width, decoded.height));
  const width = Math.max(1, Math.round(decoded.width * scale));
  const height = Math.max(1, Math.round(decoded.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new PortraitError("Your browser couldn't process the image.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(decoded.source, 0, 0, width, height);
  if ("close" in decoded.source && typeof decoded.source.close === "function") decoded.source.close();

  // Browsers that can't encode WebP silently return PNG instead.
  let blob = await canvasToBlob(canvas, "image/webp", 0.85);
  if (!blob || blob.type !== "image/webp") blob = await canvasToBlob(canvas, "image/png");
  if (blob && blob.size > PORTRAIT_MAX_BYTES) blob = await canvasToBlob(canvas, "image/jpeg", 0.85);
  if (!blob) throw new PortraitError("Your browser couldn't process the image.");
  if (blob.size > PORTRAIT_MAX_BYTES) throw new PortraitError("That image is still over 1 MB after resizing.");
  return blob;
}

/* ─── IndexedDB (local projects) ───────────────────────────── */

const DB_NAME = "dialogue-forge-assets";
const STORE = "portraits";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new PortraitError("This browser can't store images for local projects."));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new PortraitError("Couldn't open image storage."));
  });
}

async function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = run(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error ?? new PortraitError("Image storage failed."));
      tx.onabort = () => reject(tx.error ?? new PortraitError("Image storage is full."));
    });
  } finally {
    db.close();
  }
}

/** Store an image in this browser and return its `asset:` reference. */
export async function saveLocalPortrait(blob: Blob): Promise<string> {
  const id = crypto.randomUUID();
  await withStore("readwrite", (store) => store.put(blob, id));
  return `${LOCAL_ASSET_PREFIX}${id}`;
}

export async function getLocalPortrait(ref: string): Promise<Blob | null> {
  if (!isLocalAsset(ref)) return null;
  try {
    const blob = await withStore<Blob | undefined>("readonly", (store) => store.get(ref.slice(LOCAL_ASSET_PREFIX.length)));
    return blob ?? null;
  } catch {
    return null;
  }
}

export async function deleteLocalPortrait(ref: string): Promise<void> {
  if (!isLocalAsset(ref)) return;
  try {
    await withStore("readwrite", (store) => store.delete(ref.slice(LOCAL_ASSET_PREFIX.length)));
  } catch {
    // Non-fatal: an orphaned image only costs local disk space.
  }
  const cached = objectUrls.get(ref);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrls.delete(ref);
  }
}

/* Object URLs for rendering local portraits; one per asset for the page's life. */
const objectUrls = new Map<string, string>();

export function cachedLocalPortraitUrl(ref: string): string | undefined {
  return objectUrls.get(ref);
}

export async function localPortraitUrl(ref: string): Promise<string | null> {
  const cached = objectUrls.get(ref);
  if (cached) return cached;
  const blob = await getLocalPortrait(ref);
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  objectUrls.set(ref, url);
  return url;
}

/* ─── Conversions ──────────────────────────────────────────── */

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

/**
 * Apply `convert` to every portrait reference in a project (character
 * defaults, emotion portraits and per-line overrides) that `matches`. Each
 * distinct reference is converted once. Returns the new content and whether
 * anything changed.
 */
export async function mapPortraitRefs(
  content: ProjectContent,
  matches: (ref: string) => boolean,
  convert: (ref: string) => Promise<string>,
): Promise<{ content: ProjectContent; changed: Map<string, string> }> {
  const changed = new Map<string, string>();
  const pending = new Map<string, Promise<string>>();
  const map = (ref: string | undefined): Promise<string | undefined> => {
    if (!ref || !matches(ref)) return Promise.resolve(ref);
    if (!pending.has(ref)) {
      pending.set(ref, convert(ref).then((next) => {
        if (next !== ref) changed.set(ref, next);
        return next;
      }));
    }
    return pending.get(ref)!;
  };

  const characters: ProjectCharacter[] = await Promise.all(
    content.characters.map(async (c) => {
      const emotionPortraits: Record<string, string> = {};
      for (const [emotion, ref] of Object.entries(c.emotionPortraits)) {
        emotionPortraits[emotion] = (await map(ref)) ?? "";
      }
      return { ...c, portrait: (await map(c.portrait)) ?? "", emotionPortraits };
    }),
  );

  const nodes = await Promise.all(
    content.nodes.map(async (n) => {
      if (n.type !== "character") return n;
      const d = n.data as CharacterNodeData;
      if (!d.portrait || !matches(d.portrait)) return n;
      return { ...n, data: { ...d, portrait: (await map(d.portrait)) ?? "" } };
    }),
  );

  return { content: { ...content, characters, nodes }, changed };
}

/** For export: replace `asset:` references with self-contained data URLs. */
export async function inlineLocalPortraits(content: ProjectContent): Promise<ProjectContent> {
  const { content: out } = await mapPortraitRefs(content, isLocalAsset, async (ref) => {
    const blob = await getLocalPortrait(ref);
    return blob ? blobToDataUrl(blob) : "";
  });
  return out;
}

/** For importing into a local project: move data-URL images into IndexedDB. */
export async function storePortraitsLocally(content: ProjectContent): Promise<ProjectContent> {
  const { content: out } = await mapPortraitRefs(content, isDataUrl, async (ref) => {
    try {
      return await saveLocalPortrait(await dataUrlToBlob(ref));
    } catch {
      return ref; // keep the inline image rather than lose it
    }
  });
  return out;
}
