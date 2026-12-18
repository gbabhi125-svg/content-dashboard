/**
 * @jest-environment node
 */
import { GET } from "./route";

describe("GET /api/news (no NEWS_API_KEY configured)", () => {
  const originalKey = process.env.NEWS_API_KEY;

  beforeAll(() => {
    delete process.env.NEWS_API_KEY;
  });

  afterAll(() => {
    if (originalKey) process.env.NEWS_API_KEY = originalKey;
  });

  it("falls back to mock data and returns a valid paged result", async () => {
    const req = new Request("http://localhost/api/news?page=0") as never;
    const res = await GET(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.items.every((item: { source: string }) => item.source === "news")).toBe(true);
    expect(typeof body.hasMore).toBe("boolean");
  });

  it("supports search filtering", async () => {
    const req = new Request("http://localhost/api/news?page=0") as never;
    const first = await (await GET(req)).json();
    const term = first.items[0].title.split(" ")[0];

    const filteredReq = new Request(
      `http://localhost/api/news?page=0&search=${encodeURIComponent(term)}`
    ) as never;
    const filtered = await (await GET(filteredReq)).json();

    expect(
      filtered.items.every((item: { title: string }) =>
        item.title.toLowerCase().includes(term.toLowerCase())
      )
    ).toBe(true);
  });
});
