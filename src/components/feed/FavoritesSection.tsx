"use client";

import { ContentGrid } from "./ContentGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppSelector } from "@/store/hooks";

export function FavoritesSection() {
  const favorites = useAppSelector((state) => Object.values(state.favorites.items));

  if (favorites.length === 0) {
    return (
      <EmptyState
        title="No favorites yet"
        description="Tap the heart icon on any card to save it here."
      />
    );
  }

  return <ContentGrid section="favorites" items={favorites} />;
}
