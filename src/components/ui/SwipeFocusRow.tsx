"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A horizontal swipe row (below lg) with two jobs:
 *
 * 1. Focus: whichever child is most in view is the focus; the rest get
 *    `data-dim` and are softly blurred by the `.swipe-focus` rule in globals.css.
 * 2. Weighty swiping on touch: the row follows the finger, and on release it
 *    glides to the neighbouring card (one card per swipe, never skipping) with a
 *    long, soft ease-out. CSS scroll-snap stays as the fallback for wheels and
 *    trackpads and before JavaScript loads.
 */
export function SwipeFocusRow({
  as: Tag = "ul",
  className,
  children,
  ...rest
}: {
  as?: "ul" | "ol";
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);

  // Focus / blur
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = row.getBoundingClientRect();
      const items = Array.from(row.children) as HTMLElement[];
      let best = 0;
      let bestShown = -1;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const shown = Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) / (r.width || 1);
        if (shown > bestShown + 0.001) {
          bestShown = shown;
          best = i;
        }
      });
      items.forEach((el, i) => {
        if (i === best) el.removeAttribute("data-dim");
        else el.setAttribute("data-dim", "");
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    row.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      row.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Weighty one-card-per-swipe gesture (touch and pen only; mice keep native scrolling).
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scrollable = () => row.scrollWidth - row.clientWidth > 1;
    const setTouchAction = () => {
      row.style.touchAction = scrollable() ? "pan-y pinch-zoom" : "";
    };
    setTouchAction();
    window.addEventListener("resize", setTouchAction);

    /** Scroll position that snaps child `i` into place, honouring its snap-align. */
    const stops = () => {
      const box = row.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
      const max = row.scrollWidth - row.clientWidth;
      return (Array.from(row.children) as HTMLElement[]).map((el) => {
        const r = el.getBoundingClientRect();
        const left = row.scrollLeft + r.left - box.left;
        const pos =
          getComputedStyle(el).scrollSnapAlign.includes("center")
            ? left - (row.clientWidth - r.width) / 2
            : left - pad;
        return Math.min(max, Math.max(0, pos));
      });
    };
    const nearest = (list: number[], x: number) =>
      list.reduce((bi, p, i) => (Math.abs(p - x) < Math.abs(list[bi] - x) ? i : bi), 0);

    let anim = 0;
    const stopAnim = () => {
      if (anim) cancelAnimationFrame(anim);
      anim = 0;
    };
    // A long ease-out with a soft landing: quick to respond, slow to settle.
    const ease = (t: number) => 1 - Math.pow(1 - t, 4);
    const glide = (to: number) => {
      stopAnim();
      const from = row.scrollLeft;
      const dist = Math.abs(to - from);
      const duration = reduce ? 0 : Math.min(950, 520 + dist * 0.9);
      const start = performance.now();
      const step = (now: number) => {
        const t = duration ? Math.min(1, (now - start) / duration) : 1;
        row.scrollLeft = from + (to - from) * ease(t);
        if (t < 1) anim = requestAnimationFrame(step);
        else {
          anim = 0;
          row.style.scrollSnapType = "";
        }
      };
      anim = requestAnimationFrame(step);
    };

    let id: number | null = null;
    let mode: "idle" | "pending" | "drag" = "idle";
    let x0 = 0;
    let y0 = 0;
    let left0 = 0;
    let index0 = 0;
    let samples: { x: number; t: number }[] = [];
    let dragged = false;

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !scrollable() || id !== null) return;
      id = e.pointerId;
      mode = "pending";
      x0 = e.clientX;
      y0 = e.clientY;
      dragged = false;
      stopAnim();
      left0 = row.scrollLeft;
      index0 = nearest(stops(), left0);
      samples = [{ x: e.clientX, t: e.timeStamp }];
    };

    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (mode === "pending") {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          mode = "idle";
          id = null;
          return;
        }
        mode = "drag";
        dragged = true;
        row.style.scrollSnapType = "none";
        row.setPointerCapture(e.pointerId);
      }
      if (mode !== "drag") return;
      row.scrollLeft = left0 - dx;
      samples.push({ x: e.clientX, t: e.timeStamp });
      if (samples.length > 6) samples.shift();
    };

    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = null;
      if (mode !== "drag") {
        mode = "idle";
        return;
      }
      mode = "idle";
      const dx = e.clientX - x0;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const v = last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0; // px per ms
      const list = stops();
      let target = index0;
      if (dx < -48 || v < -0.35) target = index0 + 1;
      else if (dx > 48 || v > 0.35) target = index0 - 1;
      target = Math.max(0, Math.min(list.length - 1, target));
      glide(list[target]);
    };

    // A drag should never also open the card's link.
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    };

    row.addEventListener("pointerdown", down);
    row.addEventListener("pointermove", move);
    row.addEventListener("pointerup", up);
    row.addEventListener("pointercancel", up);
    row.addEventListener("click", click, true);
    return () => {
      stopAnim();
      window.removeEventListener("resize", setTouchAction);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", move);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", up);
      row.removeEventListener("click", click, true);
    };
  }, []);

  return (
    <Tag ref={ref} className={`swipe-focus ${className ?? ""}`} {...rest}>
      {children}
    </Tag>
  );
}
