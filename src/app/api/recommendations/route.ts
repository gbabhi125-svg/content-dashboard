import { NextRequest, NextResponse } from "next/server";
import { generateMockPage } from "@/lib/mockData";
import type { ContentCategory, ContentItem } from "@/types/content";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page") ?? "0");
  const search = searchParams.get("search") ?? "";
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",") as ContentCategory[])
    : undefined;

  const apiKey = process.env.TMDB_API_KEY;

  if (apiKey) {
    try {
      const endpoint = search
        ? "https://api.themoviedb.org/3/search/movie"
        : "https://api.themoviedb.org/3/movie/popular";
      const url = new URL(endpoint);
      url.searchParams.set("api_key", apiKey);
      url.searchParams.set("page", String(page + 1));
      if (search) url.searchParams.set("query", search);

      const res = await fetch(url.toString(), { next: { revalidate: 300 } });
      if (!res.ok) throw new Error(`TMDB responded ${res.status}`);
      const data = await res.json();

      const items: ContentItem[] = (data.results as TmdbMovie[]).map((m) => ({
        id: `rec-${m.id}`,
        source: "recommendation" as const,
        category: (categories?.[0] ?? "entertainment") as ContentCategory,
        title: m.title,
        description: m.overview || "No synopsis available.",
        imageUrl: m.poster_path
          ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
          : `https://picsum.photos/seed/rec-${m.id}/480/320`,
        url: `https://www.themoviedb.org/movie/${m.id}`,
        author: m.release_date?.slice(0, 4),
        publishedAt: m.release_date ?? new Date().toISOString(),
        ctaLabel: "Play Now",
        trendingScore: Math.round((m.vote_average ?? 0) * 100),
      }));

      return NextResponse.json({
        items,
        page,
        hasMore: page < (data.total_pages ?? 1) - 1,
      });
    } catch {
      // fall through to mock
    }
  }

  const items = generateMockPage("recommendation", page, PAGE_SIZE, categories, search);
  return NextResponse.json({ items, page, hasMore: page < 8 });
}
