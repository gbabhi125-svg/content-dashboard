import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ContentItem } from "@/types/content";

export interface FavoritesState {
  items: Record<string, ContentItem>;
}

const initialState: FavoritesState = {
  items: {},
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<ContentItem>) {
      const item = action.payload;
      if (state.items[item.id]) {
        delete state.items[item.id];
      } else {
        state.items[item.id] = item;
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
