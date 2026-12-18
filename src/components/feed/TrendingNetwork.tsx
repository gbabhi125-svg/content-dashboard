"use client";

import { useState, type CSSProperties } from "react";
import type { ContentCategory, ContentItem } from "@/types/content";
import { ContentDetailModal } from "@/components/cards/ContentDetailModal";

const CATEGORY_COLOR_VAR: Record<ContentCategory, string> = {
  technology: "--neon-teal",
  finance: "--neon-amber",
  entertainment: "--neon-pink",
  science: "--neon-purple",
  sports: "--neon-blue",
  health: "--neon-coral",
};

const WIDTH = 720;
const HEIGHT = 340;
const CENTER = { x: WIDTH / 2, y: HEIGHT / 2 };

// Hub-and-spoke network graph: the hottest item anchors the center, every
// other trending item orbits it at a radius inversely proportional to its
// trending score (hotter = closer), colored by category. Clicking a node
// opens the same detail modal the cards use, so this is a genuine
// alternate view of the data, not just decoration.
export function TrendingNetwork({ items }: { items: ContentItem[] }) {
  const [openItem, setOpenItem] = useState<ContentItem | null>(null);
  if (items.length === 0) return null;

  const [hub, ...rest] = items;
  const maxScore = Math.max(...items.map((i) => i.trendingScore), 1);
  const nodes = rest.slice(0, 11).map((item, i) => {
    const angle = (i / Math.max(rest.length, 1)) * Math.PI * 2 - Math.PI / 2;
    const closeness = item.trendingScore / maxScore;
    const radius = 150 - closeness * 60;
    const size = 6 + closeness * 10;
    return {
      item,
      x: CENTER.x + radius * Math.cos(angle),
      y: CENTER.y + radius * Math.sin(angle) * 0.72,
      size,
    };
  });

  return (
    <div
      className="obsidian-card mb-6 overflow-hidden rounded-2xl p-2"
      style={{ "--glow-color": "rgba(232, 121, 201, 0.35)", "--glow-x": "10%", "--glow-y": "0%" } as CSSProperties}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Trending items as a connected network, hottest in the center"
        className="h-auto w-full"
      >
        {nodes.map(({ item, x, y }) => (
          <line
            key={`line-${item.id}`}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={x}
            y2={y}
            stroke={`var(${CATEGORY_COLOR_VAR[item.category]})`}
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        ))}

        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={22}
          fill={`var(${CATEGORY_COLOR_VAR[hub.category]})`}
          fillOpacity={0.22}
          stroke={`var(${CATEGORY_COLOR_VAR[hub.category]})`}
          strokeWidth={1.5}
          style={{ filter: `drop-shadow(0 0 10px var(${CATEGORY_COLOR_VAR[hub.category]}))`, cursor: "pointer" }}
          role="button"
          tabIndex={0}
          aria-label={hub.title}
          onClick={() => setOpenItem(hub)}
          onKeyDown={(e) => e.key === "Enter" && setOpenItem(hub)}
        />
        <text
          x={CENTER.x}
          y={CENTER.y + 4}
          textAnchor="middle"
          fontSize="9"
          fill="var(--foreground)"
          style={{ pointerEvents: "none" }}
        >
          #1
        </text>

        {nodes.map(({ item, x, y, size }) => (
          <g key={item.id} style={{ cursor: "pointer" }} onClick={() => setOpenItem(item)}>
            <circle
              cx={x}
              cy={y}
              r={size}
              fill={`var(${CATEGORY_COLOR_VAR[item.category]})`}
              fillOpacity={0.28}
              stroke={`var(${CATEGORY_COLOR_VAR[item.category]})`}
              strokeWidth={1}
              role="button"
              tabIndex={0}
              aria-label={item.title}
              onKeyDown={(e) => e.key === "Enter" && setOpenItem(item)}
              style={{
                filter: `drop-shadow(0 0 6px var(${CATEGORY_COLOR_VAR[item.category]}))`,
                ["--r" as string]: size,
                animation: "node-pulse 2.6s ease-in-out infinite",
                animationDelay: `${(x % 7) * 0.2}s`,
              }}
            />
          </g>
        ))}
      </svg>

      <ContentDetailModal item={openItem} onClose={() => setOpenItem(null)} />
    </div>
  );
}
