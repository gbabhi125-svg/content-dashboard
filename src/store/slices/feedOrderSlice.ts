import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FeedOrderState {
  // section key -> list of content ids in the order the user dragged them.
  // anything not in the list keeps its normal fetched order, tacked on at the end
  order: Record<string, string[]>;
}

const initialState: FeedOrderState = {
  order: {},
};

const feedOrderSlice = createSlice({
  name: "feedOrder",
  initialState,
  reducers: {
    reorder(
      state,
      action: PayloadAction<{ section: string; fromId: string; toId: string; fullOrder: string[] }>
    ) {
      state.order[action.payload.section] = action.payload.fullOrder;
    },
  },
});

export const { reorder } = feedOrderSlice.actions;
export default feedOrderSlice.reducer;
