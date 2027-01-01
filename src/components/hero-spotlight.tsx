"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * How close the pointer has to come before the portrait reacts, in CSS px,
 * measured from the edge of the portrait's box. Beyond this the layer stays
 * at rest; inside it the reveal climbs to full as the pointer reaches the box.
 */
const PROXIMITY_RANGE = 72;
/**
 * Reveal radius as a fraction of the box diagonal.
 * REST: the soft centred glimpse. SPOT: the focused window that follows the
 * pointer. TAP: the full reveal a touch toggles, since a finger cannot hover.
 */
const REST_RADIUS = 0.36;
const SPOT_RADIUS = 0.24;
const TAP_RADIUS = 0.78;
/** Peak layer opacity. */
const MAX_OPACITY = 0.9;
/** Strength at which the layer reaches its full opacity curve; below it the layer fades out. */
const OPACITY_KNEE = 0.3;
/**
 * Where the reveal rests before and after any interaction: a soft, centred
 * glimpse of the portrait. Fully hidden left half the hero empty on first load
 * and on every touch device, which read as a missing image rather than an
 * invitation to look closer.
 */
const RESTING_STRENGTH = 0.2;

/**
 * The hero's portrait, hidden until the cursor finds it.
 *
 * State model, deliberately simple:
 *
 *   at rest  ->  pointer comes near the portrait  ->  a focused spot around it
 *            <-  pointer moves away               <-  follows the pointer while near
 *
 * Before any interaction the layer rests at RESTING_STRENGTH, a soft centred
 * glimpse; when the pointer moves away it eases back to that. Nothing reacts
 * until the pointer is within PROXIMITY_RANGE of the portrait's box. From
 * there the reveal centre tracks it (clamped to the box, so an approach from
 * the left lights the left edge first), the strength climbs to full as the
 * pointer reaches the box, and the window narrows from the resting glimpse to
 * a small spot.
 *
 * Performance:
 * - No React state per pointer move. Position, radius, opacity and parallax
 *   are eased in one requestAnimationFrame loop that runs only while a value
 *   is still settling, and are written as CSS custom properties. The mask
 *   gradient itself lives in the stylesheet (`.hero-portrait`).
 * - The box's rectangle is cached and refreshed on resize and scroll rather
 *   than measured on every move.
 * - Pointer events are read from the hero section, not the window, so moving
 *   the mouse elsewhere on the page costs nothing.
 *
 * Coarse-pointer devices have no cursor to approach with, so a tap on the
 * portrait toggles a full reveal, and it starts at rest like everywhere
 * else. Reduced motion keeps the same two states but switches them instantly
 * when the pointer enters or leaves the portrait, with no animation loop.
 *
 * `alt` describes the portrait; only the current theme's image is announced.
 */
export function HeroSpotlight({ alt }: { alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const coarsePointer = useMediaQuery("(pointer: coarse)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Fetch the hidden theme's portrait once the page is idle (see the note on
  // the two images below).
  useEffect(() => {
    const warm = () => {
      for (const img of layerRef.current?.querySelectorAll("img") ?? []) {
        img.fetchPriority = "low";
        img.loading = "eager";
      }
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(warm, 2500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    const hint = hintRef.current;
    if (!container || !layer) return;

    // The hero section. The container itself is only the portrait's box.
    const surface = container.closest("section") ?? container;

    const setVars = (x: number, y: number, radius: number, opacity: number) => {
      layer.style.setProperty("--sx", `${x.toFixed(1)}px`);
      layer.style.setProperty("--sy", `${y.toFixed(1)}px`);
      layer.style.setProperty("--sr", `${radius.toFixed(1)}px`);
      layer.style.setProperty("--so", opacity.toFixed(3));
    };

    let rect = container.getBoundingClientRect();
    let diagonal = Math.hypot(rect.width, rect.height);

    const measure = () => {
      rect = container.getBoundingClientRect();
      diagonal = Math.hypot(rect.width, rect.height);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    window.addEventListener("scroll", measure, { passive: true });

    /* ------------------------------------------------------------------ */
    /* Reduced motion: two states, switched instantly, no loop.            */
    /* ------------------------------------------------------------------ */
    if (reducedMotion) {
      const show = () =>
        setVars(rect.width / 2, rect.height * 0.46, diagonal * 0.62, MAX_OPACITY);
      const hide = () =>
        setVars(rect.width / 2, rect.height * 0.46, diagonal * 0.42, MAX_OPACITY * 0.35);
      let shown = false;
      const toggle = () => {
        shown = !shown;
        if (shown) show();
        else hide();
      };

      hide();
      if (coarsePointer) {
        container.addEventListener("pointerdown", toggle, { passive: true });
      } else {
        // The portrait's own box, not the whole hero: nothing reacts from afar.
        container.addEventListener("pointerenter", show);
        container.addEventListener("pointerleave", hide);
      }

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("scroll", measure);
        container.removeEventListener("pointerdown", toggle);
        container.removeEventListener("pointerenter", show);
        container.removeEventListener("pointerleave", hide);
      };
    }

    /* ------------------------------------------------------------------ */
    /* Full motion: eased follow while inside, eased fade-out on leave.    */
    /* ------------------------------------------------------------------ */
    const centre = () => ({ x: rect.width / 2, y: rect.height * 0.46 });
    const target = { ...centre(), strength: RESTING_STRENGTH, radius: REST_RADIUS };
    const current = { ...centre(), strength: RESTING_STRENGTH, radius: REST_RADIUS };
    let rafId = 0;
    let running = false;
    let tapRevealed = false;

    const paint = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      current.strength += (target.strength - current.strength) * 0.11;
      current.radius += (target.radius - current.radius) * 0.11;

      const s = current.strength;
      // Eased so the last stretch toward the portrait does the work.
      const eased = Math.pow(s, 1.3);

      // Opacity reaches zero exactly when strength does.
      const opacity = Math.min(1, s / OPACITY_KNEE) * (0.55 + 0.45 * eased) * MAX_OPACITY;
      setVars(current.x, current.y, diagonal * current.radius, opacity);

      // The portrait itself does not move. The reveal window is the only
      // thing that follows the pointer; the image stays exactly where it is.

      // The hint retires as the portrait arrives and returns when it goes.
      if (hint) hint.style.opacity = String(Math.max(0, 1 - Math.max(0, s - RESTING_STRENGTH) * 2));

      const settled =
        Math.abs(target.strength - current.strength) < 0.002 &&
        Math.abs(target.radius - current.radius) < 0.002 &&
        Math.abs(target.x - current.x) < 0.3 &&
        Math.abs(target.y - current.y) < 0.3;

      if (!settled) {
        rafId = requestAnimationFrame(paint);
      } else {
        // Snap to the exact resting value so a hidden layer is truly at 0.
        if (target.strength === 0) {
          current.strength = 0;
          setVars(current.x, current.y, diagonal * current.radius, 0);
        }
        running = false;
      }
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(paint);
      }
    };

    const rest = () => {
      const atRest =
        target.strength === RESTING_STRENGTH && target.radius === REST_RADIUS && target.x === centre().x;
      if (atRest) return;
      target.x = centre().x;
      target.y = centre().y;
      target.strength = RESTING_STRENGTH;
      target.radius = REST_RADIUS;
      ensureRunning();
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      // Distance to the nearest point on the box: zero inside, growing outside.
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / PROXIMITY_RANGE);

      // Too far away to react: stay at (or ease back to) the resting glimpse.
      // A tap-revealed portrait is left alone until it is tapped again.
      if (proximity === 0) {
        if (!tapRevealed) rest();
        return;
      }

      tapRevealed = false;
      target.x = Math.min(Math.max(e.clientX, rect.left), rect.right) - rect.left;
      target.y = Math.min(Math.max(e.clientY, rect.top), rect.bottom) - rect.top;
      target.strength = RESTING_STRENGTH + (1 - RESTING_STRENGTH) * proximity;
      target.radius = REST_RADIUS + (SPOT_RADIUS - REST_RADIUS) * proximity;
      ensureRunning();
    };

    const handleLeave = () => {
      if (!tapRevealed) rest();
    };

    // Touch and stylus taps: no cursor to enter with, so it is a toggle.
    const handleTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      tapRevealed = !tapRevealed;
      if (tapRevealed) {
        target.x = e.clientX - rect.left;
        target.y = e.clientY - rect.top;
        target.strength = 1;
        target.radius = TAP_RADIUS;
        ensureRunning();
      } else {
        rest();
      }
    };

    // Start at rest: one paint settles the resting glimpse.
    ensureRunning();

    surface.addEventListener("pointermove", handleMove, { passive: true });
    surface.addEventListener("pointerleave", handleLeave);
    container.addEventListener("pointerdown", handleTap, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", measure);
      surface.removeEventListener("pointermove", handleMove);
      surface.removeEventListener("pointerleave", handleLeave);
      container.removeEventListener("pointerdown", handleTap);
    };
  }, [coarsePointer, reducedMotion]);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none overflow-hidden">
      {/*
        The caption. Sits above the portrait's visual mass and never intercepts
        the pointer, so it cannot block the very hover it is asking for.
      */}
      <div
        ref={hintRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1 z-10 select-none transition-opacity duration-300"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          The person behind the systems &rarr;
        </p>
      </div>

      <div ref={layerRef} className="hero-portrait absolute inset-0">
        {/*
          One portrait per theme, same pixel dimensions, both absolutely
          filling this layer, so the swap is a `display` change in CSS
          (`.theme-dark-only` / `.theme-light-only`): instant, first-paint
          safe, and with nothing to reflow. The dark one keeps its own dark
          backdrop and is blended into the page; the light one is a
          transparent cutout that sits straight on the light background.
          Neither is preloaded. Marking the dark one `priority` and the light
          one eager made every visitor download both, one of them never seen.
          Both are lazy now, which a browser honours for a `display: none`
          image by not fetching it, and the visible one is fetched at high
          priority as soon as it is laid out. The effect above then asks for
          the other theme's image once the page is idle, so it is still
          already there when the toggle is pressed.
        */}
        <Image
          src="/images/hero-developer.png"
          alt={alt}
          fill
          loading="lazy"
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, calc(100vw - 3rem)"
          className="theme-dark-only object-contain object-center"
        />
        <Image
          src="/images/hero-developer-light.webp"
          alt={alt}
          fill
          loading="lazy"
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, calc(100vw - 3rem)"
          className="theme-light-only object-contain object-center"
        />
      </div>
    </div>
  );
}
