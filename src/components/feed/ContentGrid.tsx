"use client";

import { useMemo } from "react";
import { ContentCard } from "@/components/cards/ContentCard";
import { useAppSelector } from "@/store/hooks";
import type { ContentItem } from "@/types/content";

interface ContentGridProps {
  section: string;
  items: ContentItem[];
  draggable?: boolean;
}

export function ContentGrid({ section, items, draggable = true }: ContentGridProps) {
  const savedOrder = useAppSelector((state) => state.feedOrder.order[section]);

  const orderedItems = useMemo(() => {
    if (!savedOrder || savedOrder.length === 0) return items;
    const byId = new Map(items.map((item) => [item.id, item]));
    const ordered: ContentItem[] = [];
    for (const id of savedOrder) {
      const item = byId.get(id);
      if (item) {
        ordered.push(item);
        byId.delete(id);
      }
    }
    // Append any new/unordered items (e.g. freshly fetched page) at the end.
    return [...ordered, ...byId.values()];
  }, [items, savedOrder]);

  const orderedIds = useMemo(() => orderedItems.map((i) => i.id), [orderedItems]);

  return (
    <div
      data-testid="content-grid"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {orderedItems.map((item, index) => (
        <ContentCard
          key={item.id}
          item={item}
          section={section}
          index={index}
          orderedIds={orderedIds}
          draggable={draggable}
          // Bento mosaic: every 5th tile (starting with the very first) is a
          // big feature tile, the rest are regular - an asymmetric grid
          // rather than a uniform one.
          featured={index % 5 === 0}
        />
      ))}
    </div>
  );
}
