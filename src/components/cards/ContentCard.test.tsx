import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import { ContentCard } from "./ContentCard";
import type { ContentItem } from "@/types/content";

const item: ContentItem = {
  id: "news-1",
  source: "news",
  category: "technology",
  title: "A breakthrough AI model",
  description: "Details about the model",
  imageUrl: "https://example.com/image.jpg",
  url: "https://example.com/article",
  author: "tech desk",
  publishedAt: new Date().toISOString(),
  ctaLabel: "Read More",
  trendingScore: 500,
};

describe("ContentCard", () => {
  it("renders title, description and CTA", () => {
    renderWithProviders(
      <ContentCard item={item} section="feed" index={0} orderedIds={["news-1"]} />
    );

    expect(screen.getByText("A breakthrough AI model")).toBeInTheDocument();
    expect(screen.getByText("Details about the model")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read More" })).toHaveAttribute(
      "href",
      "https://example.com/article"
    );
  });

  it("toggles favorite state in the store when the heart button is clicked", () => {
    const { store } = renderWithProviders(
      <ContentCard item={item} section="feed" index={0} orderedIds={["news-1"]} />
    );

    const favoriteButton = screen.getByRole("button", { name: /add to favorites/i });
    fireEvent.click(favoriteButton);

    expect(store.getState().favorites.items["news-1"]).toEqual(item);
    expect(screen.getByRole("button", { name: /remove from favorites/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /remove from favorites/i }));
    expect(store.getState().favorites.items["news-1"]).toBeUndefined();
  });
});
