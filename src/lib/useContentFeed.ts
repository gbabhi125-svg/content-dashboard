import { useMemo, useState } from "react";
import { useGetContentPageQuery } from "@/store/api/contentApi";
import type { ContentCategory, ContentItem, ContentSource } from "@/types/content";

interface UseContentFeedOptions {
  sources: ContentSource[];
  categories: ContentCategory[];
  search: string;
}

function interleave(lists: ContentItem[][]): ContentItem[] {
  const result: ContentItem[] = [];
  const maxLen = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < maxLen; i++) {
    for (const list of lists) {
      if (list[i]) result.push(list[i]);
    }
  }
  return result;
}

export function useContentFeed({ sources, categories, search }: UseContentFeedOptions) {
  const [page, setPage] = useState(0);
  const filterKey = `${categories.join(",")}::${search}`;

  // Reset pagination synchronously when the filters change, during render
  // rather than in an effect, to avoid an extra cascading render.
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    if (page !== 0) setPage(0);
  }

  const queries = sources.map((source) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useGetContentPageQuery({ source, page, categories, search })
  );

  const isLoading = queries.some((q) => q.isLoading);
  const isFetching = queries.some((q) => q.isFetching);
  const isError = queries.every((q) => q.isError);

  const itemsKey = queries.map((q) => q.data?.items).join("|");
  const items = useMemo(
    () => interleave(queries.map((q) => q.data?.items ?? [])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemsKey]
  );

  const hasMore = queries.some((q) => q.data?.hasMore);

  function loadMore() {
    if (!isFetching && hasMore) setPage((p) => p + 1);
  }

  function reset() {
    setPage(0);
  }

  return { items, isLoading, isFetching, isError, hasMore, loadMore, reset, page };
}
