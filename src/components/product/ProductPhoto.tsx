"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Gem } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductPhotoProps extends Omit<ImageProps, "src" | "onLoad"> {
  src: string;
  /** Extra classes for the loader's own layer, not the photo. */
  loaderClassName?: string;
  /** Sweep a soft light across the empty frame while the first photo loads. */
  shimmer?: boolean;
}

/**
 * A `fill` next/image with a small jewel loader in the middle until the photo has
 * arrived. The parent must be positioned, as for any `fill` image.
 */
export function ProductPhoto({
  src,
  alt,
  loaderClassName,
  shimmer = true,
  ...imageProps
}: ProductPhotoProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  // The last photo that finished (or failed). Comparing it with `src` turns
  // the loader back on whenever the shopper moves to another photo.
  const [settledSrc, setSettledSrc] = useState<string | null>(null);
  const isLoading = settledSrc !== src;
  const isFirstPhoto = settledSrc === null;

  // A photo that fails must not spin forever. This listens on the element
  // instead of using next/image's `onError`, because passing that makes
  // next/image restart every photo's download when the page hydrates.
  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;
    const settle = () => setSettledSrc(src);
    image.addEventListener("error", settle);
    // Already failed before this ran, so no event is coming.
    const failedEarly =
      image.complete && image.currentSrc !== "" && image.naturalWidth === 0;
    const timer = failedEarly ? setTimeout(settle) : undefined;
    return () => {
      image.removeEventListener("error", settle);
      clearTimeout(timer);
    };
  }, [src]);

  return (
    <>
      {isLoading && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden",
            // On the first photo the loader sits behind the image, so an
            // arrived photo covers it even before the page's JS has run.
            // After that the previous photo is still showing, so it goes on top.
            !isFirstPhoto && "z-[1]",
            loaderClassName,
          )}
        >
          {shimmer && isFirstPhoto && <span className="photo-loader-shimmer" />}
          <span className="photo-loader">
            <span className="photo-loader-ring" />
            <Gem className="photo-loader-gem" strokeWidth={1.5} />
          </span>
        </span>
      )}
      <Image
        {...imageProps}
        ref={imageRef}
        src={src}
        alt={alt}
        fill
        onLoad={() => setSettledSrc(src)}
      />
    </>
  );
}
