"use client";

import { useMemo, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import type { ContentCategory, ContentItem } from "@/types/content";

const CATEGORY_COLOR_VAR: Record<ContentCategory, string> = {
  technology: "--neon-teal",
  finance: "--neon-amber",
  entertainment: "--neon-pink",
  science: "--neon-purple",
  sports: "--neon-blue",
  health: "--neon-coral",
};

const CATEGORY_ORDER: ContentCategory[] = [
  "technology",
  "entertainment",
  "finance",
  "science",
  "sports",
  "health",
];

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// A quick "content mix" ring chart - how the currently loaded feed splits
// across categories. Mirrors the donut-chart stat tiles from the design
// references without pulling in a full charting library for one widget.
export function CategoryDonut({ items }: { items: ContentItem[] }) {
  const { t } = useTranslation();

  const segments = useMemo(() => {
    const counts = new Map<ContentCategory, number>();
    for (const item of items) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    const total = items.length || 1;

    const present = CATEGORY_ORDER.filter((category) => (counts.get(category) ?? 0) > 0);
    return present.reduce<{ category: ContentCategory; count: number; dash: number; offset: number }[]>(
      (acc, category) => {
        const count = counts.get(category) ?? 0;
        const dash = (count / total) * CIRCUMFERENCE;
        const offset = acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].dash : 0;
        return [...acc, { category, count, dash, offset }];
      },
      []
    );
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div
      className="obsidian-card mb-6 flex items-center gap-5 rounded-2xl p-4"
      style={{ "--glow-color": "rgba(167, 139, 250, 0.4)", "--glow-x": "95%", "--glow-y": "100%" } as CSSProperties}
    >
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        role="img"
        aria-label="Content mix by category"
        className="shrink-0 -rotate-90"
      >
        <circle cx="40" cy="40" r={RADIUS} fill="none" stroke="var(--border-color)" strokeWidth="9" />
        {segments.map(({ category, dash, offset }) => (
          <circle
            key={category}
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            stroke={`var(${CATEGORY_COLOR_VAR[category]})`}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
            strokeDashoffset={-offset}
            style={{
              filter: `drop-shadow(0 0 5px var(${CATEGORY_COLOR_VAR[category]}))`,
              transition: "stroke-dasharray 0.4s ease",
            }}
          />
        ))}
      </svg>

      <div className="flex min-w-0 flex-1 flex-wrap gap-x-4 gap-y-1.5">
        {segments.map(({ category, count }) => (
          <div key={category} className="flex items-center gap-1.5 text-xs">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                background: `var(${CATEGORY_COLOR_VAR[category]})`,
                boxShadow: `0 0 6px var(${CATEGORY_COLOR_VAR[category]})`,
              }}
              aria-hidden
            />
            <span className="text-foreground/70">{t(`category_${category}`)}</span>
            <span className="text-foreground/40">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
