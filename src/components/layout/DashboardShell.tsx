"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { DarkModeSync } from "./DarkModeSync";
import { I18nSync } from "./I18nSync";
import { PreferencesPanel } from "@/components/settings/PreferencesPanel";
import { LoginScreen } from "@/components/auth/LoginScreen";
import { FeedSection } from "@/components/feed/FeedSection";
import { TrendingSection } from "@/components/feed/TrendingSection";
import { FavoritesSection } from "@/components/feed/FavoritesSection";
import { useAppSelector } from "@/store/hooks";

const SECTION_TITLE_KEYS: Record<string, string> = {
  feed: "section_feed",
  trending: "section_trending",
  favorites: "section_favorites",
};

export function DashboardShell() {
  const { t } = useTranslation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const user = useAppSelector((state) => state.auth.user);

  if (!user) {
    return (
      <>
        <DarkModeSync />
        <I18nSync />
        <LoginScreen />
      </>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DarkModeSync />
      <I18nSync />
      <Sidebar onOpenSettings={() => setSettingsOpen(true)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="mb-6 text-2xl font-semibold text-foreground [text-shadow:var(--glow-teal)]">
                  {t(SECTION_TITLE_KEYS[activeSection])}
                </h1>

                {activeSection === "feed" && <FeedSection />}
                {activeSection === "trending" && <TrendingSection />}
                {activeSection === "favorites" && <FavoritesSection />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <PreferencesPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
