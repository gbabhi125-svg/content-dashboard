# Personalized Content Dashboard

G B Abhilash (PES1PG25CA064)

A dashboard that pulls together news, movie/entertainment recommendations and (mock) social
posts into one personalized feed. Built with Next.js, TypeScript and Redux Toolkit for the SDE
Intern frontend assignment.

Live demo: _add Vercel link here after deploying_
Demo video: _add Loom/YouTube link here_

## What it does

- Pick the categories you care about (tech, sports, finance, entertainment, health, science)
  from the Preferences panel — the feed, trending list and search all respect that choice,
  and it's remembered on reload.
- One combined feed of news + recommendations + social content, with infinite scroll.
- Favorite any card with the heart icon, see them all under Favorites.
- Drag cards around to reorder them — the order sticks around after a refresh.
- Trending tab ranks everything currently loaded by a trending score.
- Debounced search box in the header filters across all three sources.
- Dark mode toggle, persisted.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. It works right away with no setup — when there's no API key
configured it just serves generated placeholder content so the whole app is still fully
functional and demoable.

If you want to hook up real APIs, copy `.env.example` to `.env.local`:

```
NEWS_API_KEY=your_newsapi_org_key
TMDB_API_KEY=your_themoviedb_org_key
```

`NEWS_API_KEY` is for [newsapi.org](https://newsapi.org), `TMDB_API_KEY` is for
[themoviedb.org](https://www.themoviedb.org/documentation/api). Both are free to get. Restart
the dev server after adding them. Without a key, that source just falls back to the mock
generator — no crash, no broken UI.

The "social media" source is mock-only on purpose — Twitter/Instagram's real APIs aren't
something you can get free access to for a project like this, and the brief says that's fine.

Why a Next.js API route in front of each source instead of calling NewsAPI/TMDB straight from
the browser? Mostly to dodge CORS headaches and keep the API keys off the client. It also means
all three sources return the same shape, which makes the feed-merging logic a lot simpler.

## Scripts

- `npm run dev` – dev server
- `npm run build` / `npm start` – production build
- `npm run lint` – ESLint
- `npm run test` – Jest + React Testing Library
- `npm run test:coverage` – same, with coverage
- `npm run test:e2e` – Playwright (needs `npx playwright install chromium` once first)

## How it's put together

```
src/
  app/
    api/{news,recommendations,social}/route.ts   -> API proxy + mock fallback per source
    layout.tsx, page.tsx, globals.css
  components/
    layout/     Sidebar, Header, DashboardShell, dark-mode sync
    cards/      ContentCard - drag/drop target, favorite button, hover animation
    feed/       FeedSection / TrendingSection / FavoritesSection / shared ContentGrid
    settings/   PreferencesPanel (category picker)
    ui/         SearchBar, DarkModeToggle, Spinner, EmptyState
  store/        Redux slices (preferences, favorites, feedOrder, ui) + RTK Query api
  lib/          mock data generator, debounce hook, combined-feed hook
  providers/    wraps the app in Redux + Persist + DnD providers
e2e/            Playwright specs
```

State is split into a few slices: `preferences` (categories + dark mode), `favorites`,
`feedOrder` (manual drag positions per section) and `ui` (search text, active tab). Preferences,
favorites and feed order get persisted to localStorage through redux-persist; the RTK Query
cache and search text don't need to survive a reload so they're left out of the persisted
state.

## Testing

Unit/integration tests cover the Redux slices, the mock data generator, the API route handlers
(mock fallback path), and the main components (ContentCard, SearchBar, FavoritesSection,
EmptyState) — including the empty-feed and error states. Run with `npm run test`.

The Playwright specs in `e2e/` cover search filtering, drag-and-drop reordering (and that the
new order survives a reload), favoriting a card, dark mode, and changing category preferences.
Playwright's browser binary has to be downloaded once per machine before these will run
(`npx playwright install chromium`).

## What's not in here

Auth, real-time updates and i18n were all listed as optional bonus items in the brief and I
didn't get to them in the time I had — the state/data layer is structured so none of them would
need a rewrite to add later (auth in particular would mostly be new middleware + a user slice,
nothing in the existing feed/favorites code assumes there's no login).
