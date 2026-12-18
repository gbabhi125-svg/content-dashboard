"use client";

import { useEffect } from "react";
import { useAppSelector } from "@/store/hooks";

export function DarkModeSync() {
  const darkMode = useAppSelector((state) => state.preferences.darkMode);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return null;
}
