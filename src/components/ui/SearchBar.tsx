"use client";

import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSearchQuery } from "@/store/slices/uiSlice";

export function SearchBar() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const query = useAppSelector((state) => state.ui.searchQuery);

  return (
    <div className="relative w-full max-w-md">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        type="text"
        role="searchbox"
        aria-label="Search content"
        placeholder={t("search_placeholder")}
        value={query}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        className="w-full rounded-full border border-border-color bg-surface py-2 pl-9 pr-9 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => dispatch(setSearchQuery(""))}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
