"use client";

import { useCallback } from "react";
import { ContentGrid } from "./ContentGrid";
import { InfiniteSentinel } from "./InfiniteSentinel";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppSelector } from "@/store/hooks";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useContentFeed } from "@/lib/useContentFeed";
import type { ContentSource } from "@/types/content";

const SOURCES: ContentSource[] = ["news", "recommendation", "social"];

export function FeedSection() {
  const categories = useAppSelector((state) => state.preferences.categories);
  const rawSearch = useAppSelector((state) => state.ui.searchQuery);
  const search = useDebouncedValue(rawSearch);

  const { items, isLoading, isError, isFetching, hasMore, loadMore } = useContentFeed({
    sources: SOURCES,
    categories,
    search,
  });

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
        title="Couldn't load your feed"
        description="Something went wrong while fetching content. Please try again shortly."
      />
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No content matches your filters"
        description="Try selecting more categories in Preferences or clearing your search."
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ContentGrid section="feed" items={items} />
      <InfiniteSentinel onVisible={handleVisible} disabled={!hasMore || isFetching} />
      {isFetching && (
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      )}
      {!hasMore && (
        <p className="py-2 text-center text-sm text-slate-400">You&apos;re all caught up.</p>
      )}
    </div>
  );
}
