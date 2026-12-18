"use client";

import clsx from "clsx";
import { Flame, Heart, LayoutGrid, Settings } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveSection, DashboardSection } from "@/store/slices/uiSlice";

const NAV_ITEMS: { key: DashboardSection; labelKey: string; icon: typeof LayoutGrid }[] = [
  { key: "feed", labelKey: "nav_feed", icon: LayoutGrid },
  { key: "trending", labelKey: "nav_trending", icon: Flame },
  { key: "favorites", labelKey: "nav_favorites", icon: Heart },
];

export function Sidebar({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const favoritesCount = useAppSelector((state) => Object.keys(state.favorites.items).length);
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <aside
      className={clsx(
        "glass-panel shrink-0 rounded-none border-y-0 border-l-0 transition-all duration-200",
        sidebarOpen ? "w-64 px-4" : "w-0 overflow-hidden px-0 md:w-20 md:px-2"
      )}
    >
      <div className="flex h-16 items-center gap-2 px-1">
        <div className="neon-text flex h-8 w-8 items-center justify-center rounded-lg border border-[color:var(--neon-teal)] text-[color:var(--neon-teal)] shadow-[var(--glow-teal)]">
          C
        </div>
        {sidebarOpen && (
          <span className="neon-text font-semibold text-foreground">{t("app_name")}</span>
        )}
      </div>

      <nav className="mt-4 flex flex-col gap-1" aria-label="Dashboard sections">
        {NAV_ITEMS.map(({ key, labelKey, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => dispatch(setActiveSection(key))}
            aria-current={activeSection === key ? "page" : undefined}
            className={clsx(
              "neon-text flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
              activeSection === key
                ? "border border-[color:var(--neon-teal)] bg-[color:var(--neon-teal)]/10 text-[color:var(--neon-teal)] shadow-[var(--glow-teal)]"
                : "text-foreground/50 hover:bg-surface-muted hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span className="flex-1 text-left">{t(labelKey)}</span>}
            {sidebarOpen && key === "favorites" && favoritesCount > 0 && (
              <span className="rounded-full border border-[color:var(--neon-pink)] bg-[color:var(--neon-pink)]/10 px-2 py-0.5 text-xs text-[color:var(--neon-pink)]">
                {favoritesCount}
              </span>
            )}
          </button>
        ))}

        <button
          type="button"
          onClick={onOpenSettings}
          className="neon-text mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground/50 transition hover:bg-surface-muted hover:text-foreground"
        >
          <Settings className="h-4 w-4 shrink-0" />
          {sidebarOpen && <span>{t("nav_preferences")}</span>}
        </button>
      </nav>
    </aside>
  );
}
