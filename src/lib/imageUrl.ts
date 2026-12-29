/**
 * Venue photos are the restaurants' original uploads in Supabase Storage (often 1-2 MB PNGs). Supabase's
 * render endpoint serves a resized copy, re-encoded to WebP for browsers that accept it: the Cyclone
 * cover goes from 2.1 MB to about 54 KB at 800 px. Anything that isn't a Supabase public object is returned as is.
 */
const OBJECT_PATH = '/storage/v1/object/public/';
const RENDER_PATH = '/storage/v1/render/image/public/';

export function sized(url: string, width: number, quality = 70): string {
  if (!url.includes(OBJECT_PATH)) return url;
  const base = url.split('?')[0].replace(OBJECT_PATH, RENDER_PATH);
  return `${base}?width=${width}&quality=${quality}&resize=contain`;
}

/** A srcset of resized copies, for <img srcSet>. Empty for photos that can't be resized. */
export function sizedSet(url: string, widths: number[], quality = 70): string | undefined {
  if (!url.includes(OBJECT_PATH)) return undefined;
  return widths.map((w) => `${sized(url, w, quality)} ${w}w`).join(', ');
}

/**
 * The same photo served from our own domain through Next's image optimizer (AVIF/WebP, cached on the CDN).
 * Used for the deal photo only: it is the largest paint, and skipping the extra connection to Supabase saves
 * about half a second on a slow phone network. Widths must be in next.config images sizes (480, 640, 750...).
 */
export function local(url: string, width: number, quality = 60): string {
  if (!url.includes(OBJECT_PATH)) return url;
  return `/_next/image?url=${encodeURIComponent(sized(url, 750))}&w=${width}&q=${quality}`;
}
export function localSet(url: string, widths: number[], quality = 60): string | undefined {
  if (!url.includes(OBJECT_PATH)) return undefined;
  return widths.map((w) => `${local(url, w, quality)} ${w}w`).join(', ');
}
