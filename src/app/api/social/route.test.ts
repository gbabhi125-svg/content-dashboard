/**
 * @jest-environment node
 */
import { GET } from "./route";

describe("GET /api/social", () => {
  it("returns a mock social feed page with the requested shape", async () => {
    const req = new Request("http://localhost/api/social?page=0") as never;
    const res = await GET(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.page).toBe(0);
    expect(Array.isArray(body.items)).toBe(true);
    expect(body.items.length).toBeGreaterThan(0);
    expect(body.items.every((item: { source: string }) => item.source === "social")).toBe(true);
  });

  it("filters by category", async () => {
    const req = new Request("http://localhost/api/social?page=0&categories=finance") as never;
    const res = await GET(req);
    const body = await res.json();

    expect(body.items.every((item: { category: string }) => item.category === "finance")).toBe(
      true
    );
  });
});
