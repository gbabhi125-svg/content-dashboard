import { NextRequest } from "next/server";
import { generateMockPage } from "@/lib/mockData";
import type { ContentCategory, ContentSource } from "@/types/content";

// Server-Sent Events: a long-lived response that keeps writing chunks on an
// interval. This is the "real-time updates" bonus feature - a lighter-weight
// alternative to WebSockets that works fine over plain HTTP/fetch and plays
// well with serverless/edge hosting (no persistent socket to manage).
export const dynamic = "force-dynamic";

const SOURCES: ContentSource[] = ["news", "recommendation", "social"];
// Overridable for tests/demos - production just uses the 12s default.
const INTERVAL_MS = Number(process.env.LIVE_INTERVAL_MS) || 12_000;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",") as ContentCategory[])
    : undefined;

  const encoder = new TextEncoder();
  let tick = 0;
  let closed = false;

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) => {
        if (closed) return;
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      };

      send("ready", { ok: true });

      const timer = setInterval(() => {
        tick += 1;
        const source = SOURCES[tick % SOURCES.length];
        const [item] = generateMockPage(source, Date.now() + tick, 1, categories);
        if (item) send("item", item);
      }, INTERVAL_MS);

      const abort = () => {
        closed = true;
        clearInterval(timer);
        try {
          controller.close();
        } catch {
          // already closed
        }
      };

      req.signal.addEventListener("abort", abort);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
