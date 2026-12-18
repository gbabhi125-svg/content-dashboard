"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import type { ContentCategory } from "@/types/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleCategory } from "@/store/slices/preferencesSlice";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const ALL_CATEGORIES: ContentCategory[] = [
  "technology",
  "sports",
  "finance",
  "entertainment",
  "health",
  "science",
];

export function PreferencesPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.preferences.categories);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            data-testid="preferences-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-label="Content preferences"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="glass-panel fixed right-0 top-0 z-50 h-full w-full max-w-sm rounded-none border-y-0 border-r-0 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="neon-text text-lg font-semibold text-foreground">
                {t("preferences_title")}
              </h2>
              <button
                type="button"
                aria-label="Close preferences"
                onClick={onClose}
                className="rounded-full p-1 text-foreground/40 hover:bg-surface-muted hover:text-[color:var(--neon-pink)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-sm text-foreground/60">{t("preferences_description")}</p>

            <fieldset className="mt-6 grid grid-cols-2 gap-2">
              <legend className="sr-only">Favorite categories</legend>
              {ALL_CATEGORIES.map((category) => {
                const checked = categories.includes(category);
                return (
                  <label
                    key={category}
                    className={clsx(
                      "neon-text flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm transition",
                      checked
                        ? "border-[color:var(--neon-teal)] bg-[color:var(--neon-teal)]/10 text-[color:var(--neon-teal)] shadow-[var(--glow-teal)]"
                        : "border-border-color text-foreground/50 hover:bg-surface-muted"
                    )}
                  >
                    {t(`category_${category}`)}
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() => dispatch(toggleCategory(category))}
                    />
                  </label>
                );
              })}
            </fieldset>

            <div className="mt-6 flex items-center justify-between border-t border-border-color pt-4">
              <span className="text-sm font-medium text-foreground">
                {t("preferences_language")}
              </span>
              <LanguageSwitcher />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
