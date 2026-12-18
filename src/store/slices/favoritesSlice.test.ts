import reducer, { toggleFavorite, removeFavorite } from "./favoritesSlice";
import type { ContentItem } from "@/types/content";

const sampleItem: ContentItem = {
  id: "news-1",
  source: "news",
  category: "technology",
  title: "Sample headline",
  description: "A description",
  imageUrl: "https://example.com/image.jpg",
  url: "https://example.com",
  author: "desk",
  publishedAt: new Date().toISOString(),
  ctaLabel: "Read More",
  trendingScore: 100,
};

describe("favoritesSlice", () => {
  it("adds an item on first toggle", () => {
    const state = reducer({ items: {} }, toggleFavorite(sampleItem));
    expect(state.items["news-1"]).toEqual(sampleItem);
  });

  it("removes an item on second toggle", () => {
    const withItem = reducer({ items: {} }, toggleFavorite(sampleItem));
    const withoutItem = reducer(withItem, toggleFavorite(sampleItem));
    expect(withoutItem.items["news-1"]).toBeUndefined();
  });

  it("removes a favorite by id", () => {
    const withItem = reducer({ items: {} }, toggleFavorite(sampleItem));
    const state = reducer(withItem, removeFavorite("news-1"));
    expect(state.items["news-1"]).toBeUndefined();
  });
});
