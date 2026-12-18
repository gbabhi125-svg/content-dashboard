import { generateMockPage } from "./mockData";

describe("generateMockPage", () => {
  it("generates the requested page size when there is no search filter", () => {
    const items = generateMockPage("news", 0, 10);
    expect(items).toHaveLength(10);
    expect(items.every((item) => item.source === "news")).toBe(true);
  });

  it("only returns items within the requested categories", () => {
    const items = generateMockPage("recommendation", 0, 20, ["finance"]);
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.category === "finance")).toBe(true);
  });

  it("filters items by search term (case-insensitive)", () => {
    const allItems = generateMockPage("social", 1, 30);
    const term = allItems[0].title.split(" ")[0];
    const filtered = generateMockPage("social", 1, 30, undefined, term);
    expect(filtered.every((item) => item.title.toLowerCase().includes(term.toLowerCase()))).toBe(
      true
    );
  });

  it("is deterministic for the same page/source/search inputs", () => {
    const first = generateMockPage("news", 2, 5);
    const second = generateMockPage("news", 2, 5);
    expect(first).toEqual(second);
  });
});
