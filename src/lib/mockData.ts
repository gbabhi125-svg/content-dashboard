import type { ContentCategory, ContentItem, ContentSource } from "@/types/content";

const CATEGORY_POOL: ContentCategory[] = [
  "technology",
  "sports",
  "finance",
  "entertainment",
  "health",
  "science",
];

const ADJECTIVES = [
  "Breakthrough",
  "Surprising",
  "In-Depth",
  "Record-Setting",
  "Exclusive",
  "Emerging",
  "Game-Changing",
  "Unexpected",
];

const NOUNS: Record<ContentCategory, string[]> = {
  technology: ["AI Model", "Chip Design", "Open-Source Tool", "Startup Launch", "Cloud Platform"],
  sports: ["Championship Run", "Transfer Deal", "Record Attempt", "Season Opener", "Rivalry Match"],
  finance: ["Market Rally", "Earnings Report", "Rate Decision", "IPO Debut", "Currency Shift"],
  entertainment: ["Film Premiere", "Album Drop", "Streaming Hit", "Award Show", "Franchise Reboot"],
  health: ["Clinical Trial", "Wellness Trend", "Nutrition Study", "Medical Device", "Public Health Alert"],
  science: ["Space Mission", "Research Paper", "Climate Finding", "Physics Experiment", "Archaeological Dig"],
};

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function buildItem(
  index: number,
  source: ContentSource,
  rand: () => number,
  categoryFilter?: ContentCategory[]
): ContentItem {
  const categories = categoryFilter && categoryFilter.length ? categoryFilter : CATEGORY_POOL;
  const category = pick(categories, rand);
  const noun = pick(NOUNS[category], rand);
  const adjective = pick(ADJECTIVES, rand);
  const id = `${source}-${category}-${index}-${Math.floor(rand() * 100000)}`;

  const ctaBySource: Record<ContentSource, string> = {
    news: "Read More",
    recommendation: "Play Now",
    social: "View Post",
  };

  return {
    id,
    source,
    category,
    title: `${adjective} ${noun}`,
    description: `A ${adjective.toLowerCase()} update on ${noun.toLowerCase()} in the ${category} space, curated for your feed.`,
    imageUrl: `https://picsum.photos/seed/${encodeURIComponent(id)}/480/320`,
    url: "#",
    author: source === "social" ? `@user_${Math.floor(rand() * 9999)}` : `${category} desk`,
    publishedAt: new Date(Date.now() - Math.floor(rand() * 1000 * 60 * 60 * 72)).toISOString(),
    ctaLabel: ctaBySource[source],
    trendingScore: Math.floor(rand() * 1000),
  };
}

export function generateMockPage(
  source: ContentSource,
  page: number,
  pageSize: number,
  categories?: ContentCategory[],
  search?: string
): ContentItem[] {
  const rand = seededRandom(page * 7919 + source.length * 13 + (search?.length ?? 0) * 31);
  const items: ContentItem[] = [];
  for (let i = 0; i < pageSize; i++) {
    const item = buildItem(page * pageSize + i, source, rand, categories);
    if (!search || item.title.toLowerCase().includes(search.toLowerCase())) {
      items.push(item);
    }
  }
  return items;
}
