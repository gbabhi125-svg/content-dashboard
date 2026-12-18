import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ContentCategory } from "@/types/content";

export interface PreferencesState {
  categories: ContentCategory[];
  darkMode: boolean;
  socialHashtags: string[];
}

const initialState: PreferencesState = {
  categories: ["technology", "entertainment"],
  darkMode: false,
  socialHashtags: ["tech", "music"],
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleCategory(state, action: PayloadAction<ContentCategory>) {
      const category = action.payload;
      if (state.categories.includes(category)) {
        state.categories = state.categories.filter((c) => c !== category);
      } else {
        state.categories.push(category);
      }
    },
    setCategories(state, action: PayloadAction<ContentCategory[]>) {
      state.categories = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
    },
    setSocialHashtags(state, action: PayloadAction<string[]>) {
      state.socialHashtags = action.payload;
    },
  },
});

export const { toggleCategory, setCategories, toggleDarkMode, setDarkMode, setSocialHashtags } =
  preferencesSlice.actions;
export default preferencesSlice.reducer;
