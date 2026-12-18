import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type DashboardSection = "feed" | "trending" | "favorites";

export interface UiState {
  searchQuery: string;
  activeSection: DashboardSection;
  sidebarOpen: boolean;
}

const initialState: UiState = {
  searchQuery: "",
  activeSection: "feed",
  sidebarOpen: true,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setActiveSection(state, action: PayloadAction<DashboardSection>) {
      state.activeSection = action.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
  },
});

export const { setSearchQuery, setActiveSection, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;
