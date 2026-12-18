import { NextRequest, NextResponse } from "next/server";
import { generateMockPage } from "@/lib/mockData";
import type { ContentCategory } from "@/types/content";

// No real Twitter/Instagram access for this project (paid API only), so this
// route is mock-only - the brief says that's fine for the social source.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page") ?? "0");
  const search = searchParams.get("search") ?? "";
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? (categoriesParam.split(",") as ContentCategory[])
    : undefined;

  await new Promise((resolve) => setTimeout(resolve, 150));

  const items = generateMockPage("social", page, PAGE_SIZE, categories, search);
  return NextResponse.json({ items, page, hasMore: page < 8 });
}
