"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { ContentGrid } from "./ContentGrid";
import { TrendingNetwork } from "./TrendingNetwork";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppSelector } from "@/store/hooks";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useContentFeed } from "@/lib/useContentFeed";
import type { ContentSource } from "@/types/content";

const SOURCES: ContentSource[] = ["news", "recommendation", "social"];

export function TrendingSection() {
  const { t } = useTranslation();
  const categories = useAppSelector((state) => state.preferences.categories);
  const rawSearch = useAppSelector((state) => state.ui.searchQuery);
  const search = useDebouncedValue(rawSearch);

  const { items, isLoading, isError } = useContentFeed({
    sources: SOURCES,
    categories,
    search,
  });

  const trending = useMemo(
    () => [...items].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 12),
    [items]
  );

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size={32} />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        variant="error"
        title={t("error_feed_title")}
        description={t("error_feed_description")}
      />
    );
  }

  if (trending.length === 0) {
    return (
      <EmptyState title={t("empty_trending_title")} description={t("empty_trending_description")} />
    );
  }

  return (
    <>
      <TrendingNetwork items={trending} />
      <ContentGrid section="trending" items={trending} />
    </>
  );
}
