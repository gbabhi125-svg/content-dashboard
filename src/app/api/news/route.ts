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

interface GNewsArticle {
  title: string;
  description: string | null;
  url: string;
  image: string | null;
  source: { name: string };
  publishedAt: string;
}

async function fetchFromNewsApi(
  apiKey: string,
  page: number,
  categories: ContentCategory[] | undefined,
  search: string
): Promise<ContentItem[] | null> {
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

  return (data.articles as NewsApiArticle[])
    .filter((a) => a.title && a.title !== "[Removed]")
    .map((a, i) => ({
      id: `news-${page}-${i}-${a.url}`,
      source: "news" as const,
      category: category as ContentCategory,
      title: a.title,
      description: a.description ?? "No description available.",
      imageUrl: a.urlToImage ?? `https://picsum.photos/seed/news-${page}-${i}/480/320`,
      url: a.url,
      author: a.author ?? a.source.name,
      publishedAt: a.publishedAt,
      ctaLabel: "Read More",
      trendingScore: Math.floor(Math.random() * 1000),
    }));
}

// NewsAPI's free tier only serves requests from localhost - it 426s anywhere
// else. GNews' free tier doesn't have that restriction, so it's the fallback
// once this is actually deployed.
async function fetchFromGNews(
  apiKey: string,
  page: number,
  categories: ContentCategory[] | undefined,
  search: string
): Promise<ContentItem[] | null> {
  const category = categories?.[0] ?? "technology";
  const endpoint = search ? "https://gnews.io/api/v4/search" : "https://gnews.io/api/v4/top-headlines";
  const url = new URL(endpoint);
  url.searchParams.set("lang", "en");
  url.searchParams.set("max", String(PAGE_SIZE));
  url.searchParams.set("page", String(page + 1));
  url.searchParams.set("apikey", apiKey);
  if (search) {
    url.searchParams.set("q", search);
  } else {
    url.searchParams.set("category", category === "finance" ? "business" : category);
  }

  const res = await fetch(url.toString(), { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`GNews responded ${res.status}`);
  const data = await res.json();

  return (data.articles as GNewsArticle[]).map((a, i) => ({
    id: `news-${page}-${i}-${a.url}`,
    source: "news" as const,
    category: category as ContentCategory,
    title: a.title,
    description: a.description ?? "No description available.",
    imageUrl: a.image ?? `https://picsum.photos/seed/news-${page}-${i}/480/320`,
    url: a.url,
    author: a.source.name,
    publishedAt: a.publishedAt,
    ctaLabel: "Read More",
    trendingScore: Math.floor(Math.random() * 1000),
  }));
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page") ?? "0");
  const search = searchParams.get("search") ?? "";
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",") as ContentCategory[])
    : undefined;

  const newsApiKey = process.env.NEWS_API_KEY;
  const gNewsKey = process.env.GNEWS_API_KEY;

  if (newsApiKey) {
    try {
      const items = await fetchFromNewsApi(newsApiKey, page, categories, search);
      if (items) {
        return NextResponse.json({ items, page, hasMore: items.length === PAGE_SIZE });
      }
    } catch {
      // try GNews next, then fall through to mock
    }
  }

  if (gNewsKey) {
    try {
      const items = await fetchFromGNews(gNewsKey, page, categories, search);
      if (items) {
        return NextResponse.json({ items, page, hasMore: items.length === PAGE_SIZE });
      }
    } catch {
      // fall through to mock
    }
  }

  const items = generateMockPage("news", page, PAGE_SIZE, categories, search);
  return NextResponse.json({ items, page, hasMore: page < 8 });
}
