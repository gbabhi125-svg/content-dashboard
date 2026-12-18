import reducer, {
  toggleCategory,
  toggleDarkMode,
  setDarkMode,
  setCategories,
  PreferencesState,
} from "./preferencesSlice";
import type { ContentCategory } from "@/types/content";

describe("preferencesSlice", () => {
  const initialState: PreferencesState = {
    categories: ["technology", "entertainment"] as ContentCategory[],
    darkMode: false,
    socialHashtags: ["tech", "music"],
    language: "en",
  };

  it("adds a category that is not yet selected", () => {
    const state = reducer(
      { ...initialState, categories: [...initialState.categories] },
      toggleCategory("sports")
    );
    expect(state.categories).toContain("sports");
  });

  it("removes a category that is already selected", () => {
    const state = reducer(
      { ...initialState, categories: [...initialState.categories] },
      toggleCategory("technology")
    );
    expect(state.categories).not.toContain("technology");
  });

  it("toggles dark mode on and off", () => {
    const on = reducer(initialState, toggleDarkMode());
    expect(on.darkMode).toBe(true);
    const off = reducer(on, toggleDarkMode());
    expect(off.darkMode).toBe(false);
  });

  it("sets dark mode explicitly", () => {
    const state = reducer(initialState, setDarkMode(true));
    expect(state.darkMode).toBe(true);
  });

  it("replaces the full category list", () => {
    const state = reducer(initialState, setCategories(["finance"]));
    expect(state.categories).toEqual(["finance"]);
  });
});
