"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { DarkModeSync } from "./DarkModeSync";
import { PreferencesPanel } from "@/components/settings/PreferencesPanel";
import { FeedSection } from "@/components/feed/FeedSection";
import { TrendingSection } from "@/components/feed/TrendingSection";
import { FavoritesSection } from "@/components/feed/FavoritesSection";
import { useAppSelector } from "@/store/hooks";

const SECTION_TITLES: Record<string, string> = {
  feed: "Personalized Feed",
  trending: "Trending Now",
  favorites: "Your Favorites",
};

export function DashboardShell() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const activeSection = useAppSelector((state) => state.ui.activeSection);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DarkModeSync />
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
                <h1 className="mb-6 text-2xl font-semibold text-foreground">
                  {SECTION_TITLES[activeSection]}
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
