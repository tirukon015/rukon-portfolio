"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocaleContext } from "@/components/locale-provider";
import { HeatmapGrid, type HeatmapDays } from "@/components/heatmap-grid";
import { fill, formatDate, plural, type PluralForms } from "@/lib/i18n/text";

const DAY_MS = 86_400_000;

type Tip = { x: number; y: number; below: boolean; date: string; count: number };

/**
 * The contribution calendar's grid and what a visitor can do with it.
 *
 * The cells carry no data of their own: a cell's position is its day, counted
 * from `days.start`. This wrapper does three things:
 *
 * - Pointer: listens for the pointer over any cell and
 *   positions a single two-line tooltip (date, then count) near it. One
 *   element, event delegation, no per-cell handlers, nothing rendered until
 *   a cell is actually hovered.
 * - Keyboard: the scroller is one tab stop. Arrow keys move a focus marker
 *   across days by calendar date (left and right a week, up and down a day),
 *   Home and End jump to the first and last day, and the tooltip follows.
 *   That gives keyboard users the per-day detail without turning 365 cells
 *   into 365 tab stops. The current label is announced through a polite
 *   live region.
 * - Layout: scrolls the calendar to its most recent week on mount, because on
 *   a narrow screen the grid overflows sideways and the interesting end is
 *   the right-hand one. The tooltip is clamped inside the wrapper and flips
 *   below the cell when there is no room above, so it never clips at an edge.
 */
export function HeatmapTooltip({
  days,
  summary,
  weekdays,
  months,
  labels,
}: {
  days: HeatmapDays;
  summary: string;
  weekdays: string[];
  months: Record<number, string>;
  labels: {
    calendarAria: string;
    none: string;
    contributions: PluralForms;
    noneOn: string;
    contributionsOn: PluralForms;
  };
}) {
  const { locale } = useLocaleContext();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const [announce, setAnnounce] = useState("");
  const focusIndex = useRef(-1);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, []);

  const cells = useCallback(
    () => Array.from(wrapperRef.current?.querySelectorAll<HTMLElement>(".heat") ?? []),
    []
  );

  const dayAt = useCallback(
    (index: number) => ({
      date: new Date(Date.parse(days.start) + index * DAY_MS).toISOString().slice(0, 10),
      count: days.counts[index] ?? 0,
    }),
    [days]
  );

  const showFor = useCallback((cell: HTMLElement) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const wrapperRect = wrapper.getBoundingClientRect();
    const rect = cell.getBoundingClientRect();
    const x = rect.left - wrapperRect.left + rect.width / 2;
    // Keep the bubble inside the wrapper horizontally (it is ~200px wide).
    const half = 100;
    const clampedX = Math.min(Math.max(x, half), Math.max(half, wrapperRect.width - half));
    // Flip below the cell when the cell sits near the top of the viewport.
    const below = rect.top < 72;
    setTip({
      x: clampedX,
      y: below ? rect.bottom - wrapperRect.top + 8 : rect.top - wrapperRect.top - 8,
      below,
      ...dayAt(cells().indexOf(cell)),
    });
  }, [cells, dayAt]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const over = (e: Event) => {
      const cell = (e.target as HTMLElement | null)?.closest<HTMLElement>(".heat");
      if (cell) showFor(cell);
    };
    const out = (e: Event) => {
      const next = (e as PointerEvent).relatedTarget as HTMLElement | null;
      if (next?.closest(".heat")) return;
      if (document.activeElement === scrollerRef.current && focusIndex.current >= 0) return;
      setTip(null);
    };

    wrapper.addEventListener("pointerover", over);
    wrapper.addEventListener("pointerout", out);
    return () => {
      wrapper.removeEventListener("pointerover", over);
      wrapper.removeEventListener("pointerout", out);
    };
  }, [showFor]);

  const moveFocus = useCallback(
    (index: number) => {
      const all = cells();
      if (all.length === 0) return;
      const clamped = Math.min(Math.max(index, 0), all.length - 1);
      const previous = all[focusIndex.current];
      if (previous) previous.removeAttribute("data-focused");
      focusIndex.current = clamped;
      const cell = all[clamped];
      cell.setAttribute("data-focused", "");
      cell.scrollIntoView({ block: "nearest", inline: "nearest" });
      showFor(cell);
      const { date: iso, count } = dayAt(clamped);
      const date = formatDate(iso, locale, "long");
      setAnnounce(count === 0 ? fill(labels.noneOn, { date }) : plural(locale, count, labels.contributionsOn, { date }));
    },
    [cells, showFor, dayAt, locale, labels]
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const all = cells();
    if (all.length === 0) return;
    const current = focusIndex.current < 0 ? all.length - 1 : focusIndex.current;

    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      moveFocus(e.key === "Home" ? 0 : all.length - 1);
      return;
    }

    // Cells are in date order. Left and right move a week, up and down a day.
    const deltaDays: Record<string, number> = {
      ArrowLeft: -7,
      ArrowRight: 7,
      ArrowUp: -1,
      ArrowDown: 1,
    };
    const delta = deltaDays[e.key];
    if (delta === undefined) return;
    e.preventDefault();

    const index = current + delta;
    if (index >= 0 && index < all.length) moveFocus(index);
  };

  const onFocus = () => {
    if (focusIndex.current < 0) moveFocus(cells().length - 1);
    else moveFocus(focusIndex.current);
  };

  const onBlur = () => {
    const all = cells();
    const previous = all[focusIndex.current];
    if (previous) previous.removeAttribute("data-focused");
    setTip(null);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div
        ref={scrollerRef}
        tabIndex={0}
        role="group"
        aria-label={labels.calendarAria}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        className="heat-scroller overflow-x-auto pb-1 outline-none [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-accent"
      >
        <HeatmapGrid days={days} summary={summary} weekdays={weekdays} months={months} />
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      {tip ? (
        <div
          role="tooltip"
          className={`pointer-events-none absolute z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-border-strong bg-bg-elevated-2 px-3 py-2 text-xs shadow-[var(--shadow-lift)] ${
            tip.below ? "" : "-translate-y-full"
          }`}
          style={{ left: tip.x, top: tip.y }}
        >
          <p className="font-medium text-text">{formatDate(tip.date, locale, "long")}</p>
          <p className="mt-0.5 text-text-muted">
            {tip.count === 0 ? labels.none : plural(locale, tip.count, labels.contributions)}
          </p>
        </div>
      ) : null}
    </div>
  );
}
