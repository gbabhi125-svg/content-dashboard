"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { ContentGrid } from "./ContentGrid";
import { InfiniteSentinel } from "./InfiniteSentinel";
import { LiveBanner } from "./LiveBanner";
import { CategoryDonut } from "./CategoryDonut";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppSelector } from "@/store/hooks";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useContentFeed } from "@/lib/useContentFeed";
import type { ContentSource } from "@/types/content";

const SOURCES: ContentSource[] = ["news", "recommendation", "social"];

export function FeedSection() {
  const { t } = useTranslation();
  const categories = useAppSelector((state) => state.preferences.categories);
  const rawSearch = useAppSelector((state) => state.ui.searchQuery);
  const search = useDebouncedValue(rawSearch);

  const { items: fetchedItems, isLoading, isError, isFetching, hasMore, loadMore } = useContentFeed(
    {
      sources: SOURCES,
      categories,
      search,
    }
  );

  const liveVisible = useAppSelector((state) => state.live.visible);
  const items = [
    ...liveVisible.filter((live) => !fetchedItems.some((i) => i.id === live.id)),
    ...fetchedItems,
  ];

  const handleVisible = useCallback(() => loadMore(), [loadMore]);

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

  return (
    <div className="flex flex-col gap-6">
      <LiveBanner categories={categories} />

      {items.length === 0 ? (
        <EmptyState title={t("empty_feed_title")} description={t("empty_feed_description")} />
      ) : (
        <>
          <CategoryDonut items={items} />
          <ContentGrid section="feed" items={items} />
          <InfiniteSentinel onVisible={handleVisible} disabled={!hasMore || isFetching} />
          {isFetching && (
            <div className="flex justify-center py-4">
              <Spinner />
            </div>
          )}
          {!hasMore && <p className="py-2 text-center text-sm text-foreground/40">{t("caught_up")}</p>}
        </>
      )}
    </div>
  );
}
