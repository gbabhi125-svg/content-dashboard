import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import preferencesReducer from "./slices/preferencesSlice";
import favoritesReducer from "./slices/favoritesSlice";
import feedOrderReducer from "./slices/feedOrderSlice";
import uiReducer from "./slices/uiSlice";
import authReducer from "./slices/authSlice";
import liveReducer from "./slices/liveSlice";
import { contentApi } from "./api/contentApi";

const rootReducer = combineReducers({
  preferences: preferencesReducer,
  favorites: favoritesReducer,
  feedOrder: feedOrderReducer,
  ui: uiReducer,
  auth: authReducer,
  live: liveReducer,
  [contentApi.reducerPath]: contentApi.reducer,
});

const persistConfig = {
  key: "content-dashboard",
  storage,
  // Only persist what should survive a reload; RTK Query cache, the live
  // SSE queue, and transient ui state (search text, active tab) are left out.
  whitelist: ["preferences", "favorites", "feedOrder", "auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export function makeStore() {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(contentApi.middleware),
  });
}

export const store = makeStore();
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
