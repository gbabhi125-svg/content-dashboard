import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import { FavoritesSection } from "./FavoritesSection";
import type { ContentItem } from "@/types/content";

const favoriteItem: ContentItem = {
  id: "rec-1",
  source: "recommendation",
  category: "entertainment",
  title: "A favorited movie",
  description: "Description",
  imageUrl: "https://example.com/image.jpg",
  url: "https://example.com",
  author: "2026",
  publishedAt: new Date().toISOString(),
  ctaLabel: "Play Now",
  trendingScore: 800,
};

describe("FavoritesSection", () => {
  it("shows an empty state when there are no favorites", () => {
    renderWithProviders(<FavoritesSection />);
    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.getByText(/no favorites yet/i)).toBeInTheDocument();
  });

  it("renders favorited items from the store", () => {
    renderWithProviders(<FavoritesSection />, {
      preloadedState: { favorites: { items: { "rec-1": favoriteItem } } },
    });

    expect(screen.queryByTestId("empty-state")).not.toBeInTheDocument();
    expect(screen.getByText("A favorited movie")).toBeInTheDocument();
  });
});
