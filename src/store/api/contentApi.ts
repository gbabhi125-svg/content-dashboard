import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ContentCategory, ContentItem, ContentSource, PagedResult } from "@/types/content";

interface FetchArgs {
  source: ContentSource;
  page: number;
  categories?: ContentCategory[];
  search?: string;
}

const endpointBySource: Record<ContentSource, string> = {
  news: "/api/news",
  recommendation: "/api/recommendations",
  social: "/api/social",
};

export const contentApi = createApi({
  reducerPath: "contentApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  tagTypes: ["Content"],
  endpoints: (builder) => ({
    getContentPage: builder.query<PagedResult<ContentItem>, FetchArgs>({
      query: ({ source, page, categories, search }) => {
        const params = new URLSearchParams();
        params.set("page", String(page));
        if (categories?.length) params.set("categories", categories.join(","));
        if (search) params.set("search", search);
        return `${endpointBySource[source]}?${params.toString()}`;
      },
      // Combine paginated results per distinct (source, categories, search) key
      serializeQueryArgs: ({ queryArgs }) => {
        return `${queryArgs.source}-${(queryArgs.categories ?? []).join(",")}-${queryArgs.search ?? ""}`;
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 0) {
          return newItems;
        }
        return {
          ...newItems,
          items: [...currentCache.items, ...newItems.items],
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => currentArg?.page !== previousArg?.page,
      providesTags: ["Content"],
    }),
  }),
});

export const { useGetContentPageQuery } = contentApi;
