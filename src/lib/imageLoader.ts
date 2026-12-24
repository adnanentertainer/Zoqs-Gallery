"use client";

import type { ImageLoaderProps } from "next/image";

const CLOUDINARY_UPLOAD_PATH = "/image/upload/";
// Uploaded URLs are stored either plain (".../upload/v123/a.png") or with
// this automatic format/quality step already in front of the version.
const AUTO_FORMAT_PREFIX = /^(?:f_auto,q_auto|q_auto,f_auto)\//;

/**
 * Used by every next/image on the site (see images.loaderFile in
 * next.config.ts). Asks Cloudinary for a photo at the width the browser
 * actually needs: product photos are uploaded at full size, up to about
 * 3 MB each, so without this a grid of cards downloads tens of megabytes.
 *
 * Images hosted anywhere else are returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("https://res.cloudinary.com/")) return src;

  const uploadIndex = src.indexOf(CLOUDINARY_UPLOAD_PATH);
  if (uploadIndex === -1) return src;

  const base = src.slice(0, uploadIndex + CLOUDINARY_UPLOAD_PATH.length);
  const rest = src
    .slice(uploadIndex + CLOUDINARY_UPLOAD_PATH.length)
    .replace(AUTO_FORMAT_PREFIX, "");
  // c_limit only ever shrinks, so a small original is never blown up.
  return `${base}f_auto,q_auto,c_limit,w_${width}/${rest}`;
}
