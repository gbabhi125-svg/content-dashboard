import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ContentItem } from "@/types/content";

export interface LiveState {
  // items the SSE stream has pushed but the user hasn't chosen to see yet
  pending: ContentItem[];
  // items the user clicked "show" on - these get spliced into the feed
  visible: ContentItem[];
}

const initialState: LiveState = {
  pending: [],
  visible: [],
};

const liveSlice = createSlice({
  name: "live",
  initialState,
  reducers: {
    receiveLiveItem(state, action: PayloadAction<ContentItem>) {
      if (state.pending.some((i) => i.id === action.payload.id)) return;
      if (state.visible.some((i) => i.id === action.payload.id)) return;
      state.pending.unshift(action.payload);
    },
    revealPending(state) {
      state.visible = [...state.pending, ...state.visible];
      state.pending = [];
    },
  },
});

export const { receiveLiveItem, revealPending } = liveSlice.actions;
export default liveSlice.reducer;
