import { NextRequest, NextResponse } from "next/server";
import { generateMockPage } from "@/lib/mockData";
import type { ContentCategory, ContentItem } from "@/types/content";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

interface NewsApiArticle {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  author: string | null;
  publishedAt: string;
  source: { name: string };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page") ?? "0");
  const search = searchParams.get("search") ?? "";
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",") as ContentCategory[])
    : undefined;

  const apiKey = process.env.NEWS_API_KEY;

  if (apiKey) {
    try {
      const category = categories?.[0] ?? "technology";
      const url = new URL("https://newsapi.org/v2/top-headlines");
      url.searchParams.set("category", category === "finance" ? "business" : category);
      url.searchParams.set("language", "en");
      url.searchParams.set("page", String(page + 1));
      url.searchParams.set("pageSize", String(PAGE_SIZE));
      if (search) url.searchParams.set("q", search);
      url.searchParams.set("apiKey", apiKey);

      const res = await fetch(url.toString(), { next: { revalidate: 300 } });
      if (!res.ok) throw new Error(`NewsAPI responded ${res.status}`);
      const data = await res.json();

      const items: ContentItem[] = (data.articles as NewsApiArticle[])
        .filter((a) => a.title && a.title !== "[Removed]")
        .map((a, i) => ({
          id: `news-${page}-${i}-${a.url}`,
          source: "news" as const,
          category: (categories?.[0] ?? "technology") as ContentCategory,
          title: a.title,
          description: a.description ?? "No description available.",
          imageUrl: a.urlToImage ?? `https://picsum.photos/seed/news-${page}-${i}/480/320`,
          url: a.url,
          author: a.author ?? a.source.name,
          publishedAt: a.publishedAt,
          ctaLabel: "Read More",
          trendingScore: Math.floor(Math.random() * 1000),
        }));

      return NextResponse.json({
        items,
        page,
        hasMore: items.length === PAGE_SIZE,
      });
    } catch {
      // fall through to mock
    }
  }

  const items = generateMockPage("news", page, PAGE_SIZE, categories, search);
  return NextResponse.json({ items, page, hasMore: page < 8 });
}
