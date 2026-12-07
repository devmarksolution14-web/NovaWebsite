"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Wordmark } from "@/components/ui/Wordmark";

const EASE = [0.76, 0, 0.24, 1] as const;
const MIN_MS = 1400; // always show the bar filling for at least this long
const MAX_MS = 6000; // never hold the page longer than this

/**
 * Full-screen loader shown on a fresh page load. The bar eases towards 90%
 * while the page loads, fills to 100% once the window `load` event has fired,
 * then the screen lifts away. Client-side navigation doesn't show it again.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad);
    document.body.style.overflow = "hidden";

    let p = 0;
    let raf = 0;
    let finish: ReturnType<typeof setTimeout> | undefined;
    const minMs = reduce ? 300 : MIN_MS;

    const tick = (now: number) => {
      const t = now - start;
      const ready = (loaded && t >= minMs) || t >= MAX_MS;
      const target = ready ? 100 : Math.min(90, (t / minMs) * 90);
      p += (target - p) * (ready ? 0.14 : 0.06);
      if (ready && p > 99.5) p = 100;
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else finish = setTimeout(() => setDone(true), reduce ? 0 : 300);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (finish) clearTimeout(finish);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  // Hold the smooth scroller still while the loader is up, so the page underneath can't drift.
  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [done, lenis]);

  const pct = Math.round(progress);

  return (
    <>
      {/* Without JavaScript the loader could never finish, so hide it. */}
      <noscript>
        <style>{`#preloader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {!done && (
          <motion.div
            id="preloader"
            role="progressbar"
            aria-label="Loading Nova Decor"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            initial={false}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="fixed inset-0 z-[100] flex flex-col bg-paper text-teal-900"
          >
            <div className="container-nova w-full">
              <div className="flex items-center justify-between border-b border-stone py-7">
                <span className="eyebrow text-[10.5px]">Loading</span>
                <span className="eyebrow text-[10.5px]">Please wait</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <Wordmark height={52} />
             <p className="mt-10 font-display text-[clamp(1.4rem,2.5vw,2rem)] font-medium leading-[1.1] tracking-[-0.02em]">
  Premium furniture,
  <br />
  <span className="font-semibold text-teal-600">made to move.</span>
</p>

              <div className="mt-10 w-full max-w-[500px]">
                <div className="h-[2px] w-full bg-stone">
                  <div className="h-full bg-teal-900" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-3 text-right font-display text-[11.5px] font-bold tabular-nums">{pct}%</p>
              </div>
            </div>

            <div className="container-nova w-full pb-8">
              <span className="eyebrow text-[10.5px]">Preparing your space</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
