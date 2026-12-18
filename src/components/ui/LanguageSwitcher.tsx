"use client";

import { Languages } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLanguage } from "@/store/slices/preferencesSlice";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/i18n/resources";

export function LanguageSwitcher() {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.preferences.language);

  return (
    <div className="glass-panel flex items-center gap-1 rounded-full px-2 py-1">
      <Languages className="h-4 w-4 text-foreground/40" aria-hidden />
      <select
        aria-label="Language"
        value={language}
        onChange={(e) => dispatch(setLanguage(e.target.value as SupportedLanguage))}
        className="bg-transparent text-sm text-foreground/70 outline-none"
      >
        {SUPPORTED_LANGUAGES.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
