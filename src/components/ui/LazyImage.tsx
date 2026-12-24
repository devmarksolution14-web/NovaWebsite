"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * next/image that loads lazily (only when it nears the screen) and fades in
 * once its file has arrived, instead of painting in line by line. Images
 * marked `priority` (above the fold) load at once and skip the fade.
 */
export function LazyImage({
  className,
  priority,
  onLoad,
  onError,
  src,
  fallbackSrc,
  ...props
}: ImageProps & { /** Shown instead if `src` fails to load (e.g. the file isn't there yet). */ fallbackSrc?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(Boolean(priority));
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  // A cached image can finish before React hydrates and never fire onLoad.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <Image
      ref={ref}
      {...props}
      src={failed && fallbackSrc ? fallbackSrc : src}
      onError={(e) => {
        if (fallbackSrc && !failed) setFailed(true);
        onError?.(e);
      }}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={cn(
        "transition-opacity duration-700 ease-out motion-reduce:transition-none",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
