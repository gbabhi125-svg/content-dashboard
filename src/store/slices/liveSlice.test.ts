import reducer, { receiveLiveItem, revealPending } from "./liveSlice";
import type { ContentItem } from "@/types/content";

const sampleItem: ContentItem = {
  id: "news-live-1",
  source: "news",
  category: "technology",
  title: "Breaking update",
  description: "Description",
  imageUrl: "https://example.com/image.jpg",
  url: "#",
  author: "desk",
  publishedAt: new Date().toISOString(),
  ctaLabel: "Read More",
  trendingScore: 10,
};

describe("liveSlice", () => {
  it("queues a newly received item as pending", () => {
    const state = reducer({ pending: [], visible: [] }, receiveLiveItem(sampleItem));
    expect(state.pending).toHaveLength(1);
    expect(state.visible).toHaveLength(0);
  });

  it("does not queue the same item twice", () => {
    const once = reducer({ pending: [], visible: [] }, receiveLiveItem(sampleItem));
    const twice = reducer(once, receiveLiveItem(sampleItem));
    expect(twice.pending).toHaveLength(1);
  });

  it("moves pending items to visible and clears the queue", () => {
    const withPending = reducer({ pending: [], visible: [] }, receiveLiveItem(sampleItem));
    const revealed = reducer(withPending, revealPending());
    expect(revealed.pending).toHaveLength(0);
    expect(revealed.visible).toHaveLength(1);
    expect(revealed.visible[0].id).toBe(sampleItem.id);
  });
});
