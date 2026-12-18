import { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import preferencesReducer from "@/store/slices/preferencesSlice";
import favoritesReducer from "@/store/slices/favoritesSlice";
import feedOrderReducer from "@/store/slices/feedOrderSlice";
import uiReducer from "@/store/slices/uiSlice";
import authReducer from "@/store/slices/authSlice";
import liveReducer from "@/store/slices/liveSlice";
import { contentApi } from "@/store/api/contentApi";
import type { RootState } from "@/store";

const rootReducer = combineReducers({
  preferences: preferencesReducer,
  favorites: favoritesReducer,
  feedOrder: feedOrderReducer,
  ui: uiReducer,
  auth: authReducer,
  live: liveReducer,
  [contentApi.reducerPath]: contentApi.reducer,
});

export function createTestStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    preloadedState: preloadedState as any,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(contentApi.middleware),
  });
}

export function renderWithProviders(
  ui: ReactElement,
  { preloadedState }: { preloadedState?: Partial<RootState> } = {}
) {
  const store = createTestStore(preloadedState);

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <Provider store={store}>
        <DndProvider backend={HTML5Backend}>{children}</DndProvider>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper }) };
}
