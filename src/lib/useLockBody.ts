"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/** Locks page scroll while `locked` is true (drawers, overlays), pausing smooth scroll too. */
export function useLockBody(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [locked, lenis]);
}
