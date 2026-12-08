"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Below this width the row is a looping carousel; at lg and up it is the section's own layout. */
const MOBILE = "(max-width: 1023.98px)";

/**
 * A horizontal swipe row (below lg) with three jobs:
 *
 * 1. Loop: the cards are rendered three times (copy, real, copy) and the row
 *    quietly jumps back to the real set after each move, so it rotates
 *    endlessly. The first card starts centred, with the last card peeking on
 *    the left and the second on the right. The copies are hidden from screen
 *    readers and keyboards, and are never rendered at lg and up.
 * 2. Focus: whichever card is most in view is the focus; the rest get
 *    `data-dim` and are softly blurred by the `.swipe-focus` rule in globals.css.
 * 3. Weighty swiping on touch: the row follows the finger, and on release it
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
  const items = Children.toArray(children);
  const count = items.length;
  const [loop, setLoop] = useState(false);

  // Loop only below lg, and only when there is something to rotate through.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const sync = () => setLoop(mq.matches && count > 1);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [count]);

  const copies = (tag: string) =>
    items.map((child) =>
      isValidElement(child) ? cloneElement(child, { key: `${tag}${child.key ?? ""}` }) : child,
    );

  /** Scroll position that snaps child `i` into place, honouring its snap-align. */
  const stops = (row: HTMLElement) => {
    const box = row.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
    const max = row.scrollWidth - row.clientWidth;
    return (Array.from(row.children) as HTMLElement[]).map((el) => {
      const r = el.getBoundingClientRect();
      const left = row.scrollLeft + r.left - box.left;
      const pos = getComputedStyle(el).scrollSnapAlign.includes("center")
        ? left - (row.clientWidth - r.width) / 2
        : left - pad;
      return Math.min(max, Math.max(0, pos));
    });
  };

  /** Mark which cards are out of focus. `instant` skips the blur fade (used after a loop jump). */
  const refocus = (row: HTMLElement, instant = false) => {
    const box = row.getBoundingClientRect();
    const els = Array.from(row.children) as HTMLElement[];
    let best = 0;
    let bestShown = -1;
    els.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const shown = Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) / (r.width || 1);
      if (shown > bestShown + 0.001) {
        bestShown = shown;
        best = i;
      }
    });
    if (instant) row.setAttribute("data-jump", "");
    els.forEach((el, i) => {
      if (i === best) el.removeAttribute("data-dim");
      else el.setAttribute("data-dim", "");
    });
    if (instant) {
      void row.offsetWidth; // apply the new blur state before transitions come back
      row.removeAttribute("data-jump");
    }
  };

  /** Width of one full set of cards (distance from a card to its copy). */
  const setWidth = (row: HTMLElement) => {
    const els = row.children;
    if (!loop || els.length < count * 3) return 0;
    return (els[count] as HTMLElement).offsetLeft - (els[0] as HTMLElement).offsetLeft;
  };

  /**
   * If the row has drifted into a copy, jump by one set to the identical spot in the real set.
   * Returns how many card positions the jump moved (+count, -count or 0).
   */
  const recentre = (row: HTMLElement) => {
    const w = setWidth(row);
    if (!w) return 0;
    const home = stops(row)[count];
    let x = row.scrollLeft;
    let moved = 0;
    if (x < home - w / 2) {
      x += w;
      moved = count;
    } else if (x > home + w / 2) {
      x -= w;
      moved = -count;
    } else return 0;
    const snap = row.style.scrollSnapType;
    row.style.scrollSnapType = "none";
    row.scrollLeft = x;
    row.style.scrollSnapType = snap;
    refocus(row, true);
    return moved;
  };

  // When the loop turns on: hide the copies from assistive tech and start on the first real card.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    if (!loop) {
      refocus(row, true);
      return;
    }
    const els = Array.from(row.children) as HTMLElement[];
    els.forEach((el, i) => {
      const copy = i < count || i >= count * 2;
      if (copy) {
        el.setAttribute("data-clone", "");
        el.setAttribute("aria-hidden", "true");
        el.setAttribute("inert", "");
      }
    });
    const snap = row.style.scrollSnapType;
    row.style.scrollSnapType = "none";
    row.scrollLeft = stops(row)[count];
    row.style.scrollSnapType = snap;
    refocus(row, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, count]);

  // Focus / blur, plus recentring after native (wheel, trackpad) scrolling settles.
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    let raf = 0;
    let idle = 0;
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          refocus(row);
        });
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (!row.hasAttribute("data-busy")) recentre(row);
      }, 180);
    };
    const resize = () => {
      refocus(row, true);
      const w = setWidth(row);
      if (w) {
        // Keep the focused card centred after a rotation or resize.
        const list = stops(row);
        const i = list.reduce((bi, p, k) => (Math.abs(p - row.scrollLeft) < Math.abs(list[bi] - row.scrollLeft) ? k : bi), 0);
        row.scrollLeft = list[i];
        recentre(row);
      }
    };
    refocus(row);
    row.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      row.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, count]);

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

    const nearest = (list: number[], x: number) =>
      list.reduce((bi, p, i) => (Math.abs(p - x) < Math.abs(list[bi] - x) ? i : bi), 0);

    let anim = 0;
    /** Card index the current glide is heading to (null when settled). */
    let heading: number | null = null;
    const busy = (on: boolean) => (on ? row.setAttribute("data-busy", "") : row.removeAttribute("data-busy"));
    const stopAnim = () => {
      if (anim) cancelAnimationFrame(anim);
      anim = 0;
    };

    /**
     * Glide to card `index` on a critically damped spring that starts at the finger's
     * release speed: no jolt when the finger lets go, no overshoot, a long soft landing.
     */
    const OMEGA = 0.0105; // per ms; settles in roughly 0.6 s
    const glide = (index: number, velocity: number) => {
      stopAnim();
      busy(true);
      heading = index;
      const to = stops(row)[index];
      const x0 = row.scrollLeft - to;
      const v0 = velocity;
      const start = performance.now();
      const finish = () => {
        anim = 0;
        heading = null;
        row.scrollLeft = to;
        row.style.scrollSnapType = "";
        busy(false);
        recentre(row);
      };
      if (reduce || Math.abs(x0) < 0.5) return finish();
      const step = (now: number) => {
        const t = now - start;
        const x = (x0 + (v0 + OMEGA * x0) * t) * Math.exp(-OMEGA * t);
        if (t > 1400 || (Math.abs(x) < 0.4 && t > 120)) return finish();
        row.scrollLeft = to + x;
        anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };

    let id: number | null = null;
    let mode: "idle" | "pending" | "drag" = "idle";
    let x0 = 0;
    let y0 = 0;
    let left0 = 0;
    let base = 0;
    let samples: { x: number; t: number }[] = [];
    let dragged = false;

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !scrollable() || id !== null) return;
      id = e.pointerId;
      mode = "pending";
      x0 = e.clientX;
      y0 = e.clientY;
      dragged = false;
      // Grabbing mid-glide counts from the card it was heading to, so quick
      // swipes in a row each move one more card instead of landing back.
      const was = heading;
      stopAnim();
      heading = null;
      busy(true);
      const moved = recentre(row);
      left0 = row.scrollLeft;
      base = was !== null ? was + moved : nearest(stops(row), left0);
      samples = [{ x: e.clientX, t: e.timeStamp }];
    };

    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (mode === "pending") {
        if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.2) {
          // A vertical scroll: let the page have it, and settle any interrupted glide.
          mode = "idle";
          id = null;
          glide(base, 0);
          return;
        }
        mode = "drag";
        dragged = true;
        row.style.scrollSnapType = "none";
        try {
          row.setPointerCapture(e.pointerId);
        } catch {}
        // Start following from here so the card does not jump by the slop distance.
        x0 = e.clientX;
        left0 = row.scrollLeft;
      }
      if (mode !== "drag") return;
      row.scrollLeft = left0 - (e.clientX - x0);
      samples.push({ x: e.clientX, t: e.timeStamp });
      // Keep only the last ~100 ms for the release speed.
      while (samples.length > 2 && e.timeStamp - samples[0].t > 100) samples.shift();
    };

    const release = (e: PointerEvent, cancelled: boolean) => {
      if (e.pointerId !== id) return;
      id = null;
      if (mode !== "drag") {
        mode = "idle";
        glide(base, 0);
        return;
      }
      mode = "idle";
      // A cancelled pointer can report a bogus position: use the last real sample.
      const last = samples[samples.length - 1];
      const first = samples[0];
      const v = last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0; // finger px per ms
      const fingerX = cancelled ? last.x : e.clientX;
      const travelled = fingerX - x0; // >0 when the finger moved right (towards the previous card)
      const list = stops(row);
      const width = row.clientWidth;
      const far = Math.max(28, width * 0.08);
      let target = base;
      if (v < -0.2 || (v <= 0.2 && travelled < -far)) target = base + 1;
      else if (v > 0.2 || (v >= -0.2 && travelled > far)) target = base - 1;
      target = Math.max(0, Math.min(list.length - 1, target));
      // Carry the finger's speed into the glide only when it points the same way.
      const scrollV = -v;
      const toward = Math.sign(list[target] - row.scrollLeft);
      glide(target, Math.sign(scrollV) === toward ? Math.max(-3, Math.min(3, scrollV)) : 0);
    };
    const up = (e: PointerEvent) => release(e, false);
    const cancel = (e: PointerEvent) => release(e, true);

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
    row.addEventListener("pointercancel", cancel);
    row.addEventListener("click", click, true);
    return () => {
      stopAnim();
      busy(false);
      window.removeEventListener("resize", setTouchAction);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", move);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", cancel);
      row.removeEventListener("click", click, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, count]);

  return (
    <Tag ref={ref} className={`swipe-focus ${className ?? ""}`} {...rest}>
      {loop ? [...copies("a"), ...items, ...copies("c")] : items}
    </Tag>
  );
}
