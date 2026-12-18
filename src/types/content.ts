export type ContentCategory =
  | "technology"
  | "sports"
  | "finance"
  | "entertainment"
  | "health"
  | "science";

export type ContentSource = "news" | "recommendation" | "social";

export interface ContentItem {
  id: string;
  source: ContentSource;
  category: ContentCategory;
  title: string;
  description: string;
  imageUrl: string;
  url: string;
  author?: string;
  publishedAt: string;
  ctaLabel: string;
  trendingScore: number;
}

export interface PagedResult<T> {
  items: T[];
  page: number;
  hasMore: boolean;
}

export interface UserPreferences {
  categories: ContentCategory[];
  darkMode: boolean;
  recommendationTaste: string[];
  socialHashtags: string[];
}
