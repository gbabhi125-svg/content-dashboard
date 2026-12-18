"use client";

import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleDarkMode } from "@/store/slices/preferencesSlice";

export function DarkModeToggle() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((state) => state.preferences.darkMode);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label="Toggle dark mode"
      onClick={() => dispatch(toggleDarkMode())}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border-color bg-surface text-slate-500 transition hover:text-indigo-500"
    >
      {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
