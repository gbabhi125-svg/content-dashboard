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
            className="fixed inset-0 z-40 bg-black/40"
          />
          <motion.aside
            role="dialog"
            aria-label="Content preferences"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-sm border-l border-border-color bg-surface p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">{t("preferences_title")}</h2>
              <button
                type="button"
                aria-label="Close preferences"
                onClick={onClose}
                className="rounded-full p-1 text-slate-400 hover:bg-surface-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-500">{t("preferences_description")}</p>

            <fieldset className="mt-6 grid grid-cols-2 gap-2">
              <legend className="sr-only">Favorite categories</legend>
              {ALL_CATEGORIES.map((category) => {
                const checked = categories.includes(category);
                return (
                  <label
                    key={category}
                    className={clsx(
                      "flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm transition",
                      checked
                        ? "border-indigo-400 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                        : "border-border-color text-slate-500 hover:bg-surface-muted"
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
