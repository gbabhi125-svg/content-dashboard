"use client";

import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { ContentGrid } from "./ContentGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppSelector } from "@/store/hooks";

export function FavoritesSection() {
  const { t } = useTranslation();
  const favorites = useAppSelector((state) => Object.values(state.favorites.items));

  if (favorites.length === 0) {
    return (
      <EmptyState title={t("empty_favorites_title")} description={t("empty_favorites_description")} />
    );
  }

  return <ContentGrid section="favorites" items={favorites} />;
}
