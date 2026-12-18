import type { ContentCategory } from "@/types/content";

// Single source of truth for category -> accent color, used by the obsidian
// card glow, the trending network graph and the category donut chart so they
// all agree on which color means what.
export const CATEGORY_COLOR_VAR: Record<ContentCategory, string> = {
  technology: "--neon-teal",
  finance: "--neon-amber",
  entertainment: "--neon-pink",
  science: "--neon-purple",
  sports: "--neon-blue",
  health: "--neon-coral",
};

const CATEGORY_GLOW_RGBA: Record<ContentCategory, string> = {
  technology: "rgba(45, 212, 191, 0.5)",
  finance: "rgba(251, 191, 125, 0.5)",
  entertainment: "rgba(232, 121, 201, 0.5)",
  science: "rgba(167, 139, 250, 0.5)",
  sports: "rgba(125, 211, 252, 0.5)",
  health: "rgba(251, 154, 138, 0.5)",
};

export function categoryGlow(category: ContentCategory): string {
  return CATEGORY_GLOW_RGBA[category];
}
