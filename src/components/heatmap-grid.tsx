"use client";

import { memo } from "react";

/** One character per day, `0` to `4`, in date order. */
export type HeatmapDays = { start: string; levels: string; counts: number[] };

/**
 * The calendar's cells, drawn from a compact description of the year.
 *
 * A client component on purpose. As server-rendered elements every one of the
 * 365 days was sent twice, once as HTML and once in the page's React payload,
 * each time with its full class list and label: 40% of the homepage's HTML.
 * Here the payload is one short string, and the HTML (still complete without
 * JavaScript) is one small tag per day. Dates and labels are worked out in
 * heatmap-tooltip.tsx when a day is pointed at.
 *
 * The grid flows by column: the weekday labels, then per week its month label
 * and seven days, so the cells are in date order. Labels are <span>: as <b>
 * they told crawlers and screen readers of 62 emphasised texts, 46 of them empty. Memoised because the tooltip
 * re-renders its parent on every move.
 */
export const HeatmapGrid = memo(function HeatmapGrid({
  days,
  summary,
  weekdays,
  months,
}: {
  days: HeatmapDays;
  summary: string;
  /** Seven labels from Sunday; an empty string leaves the row unnamed. */
  weekdays: string[];
  /** Month label by week index. */
  months: Record<number, string>;
}) {
  // Weeks run Sunday to Saturday, and the first one can be partial.
  const lead = new Date(days.start).getUTCDay();
  const weeks = Math.ceil((lead + days.levels.length) / 7);
  return (
    <div
      role="img"
      aria-label={summary}
      className="heat-grid"
      style={{ "--weeks": weeks } as React.CSSProperties}
    >
      <span />
      {weekdays.map((name, i) => (
        <span key={i}>{name}</span>
      ))}
      {Array.from({ length: weeks }, (_, week) => {
        const first = week * 7 - lead;
        return [
          <span key={`m${week}`}>{months[week] ? <span>{months[week]}</span> : null}</span>,
          ...Array.from({ length: 7 }, (_, d) => {
            const level = days.levels[first + d];
            if (level !== undefined) return <i key={first + d} className={level === "0" ? "heat" : `heat heat-${level}`} />;
            // Before the first day a slot is kept; after the last none is needed.
            return first + d < 0 ? <span key={first + d} /> : null;
          }),
        ];
      })}
    </div>
  );
});
