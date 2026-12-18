# Personalized Content Dashboard

G B Abhilash (PES1PG25CA064)

A dashboard that pulls together news, movie/entertainment recommendations and (mock) social
posts into one personalized feed. Built with Next.js, TypeScript and Redux Toolkit for the SDE
Intern frontend assignment.

Live demo: _add Vercel link here after deploying_
Demo video: _add Loom/YouTube link here_

## What it does

- Sign in with a name and email (mock auth, no real backend) to get a personalized profile —
  edit your display name or sign out from the account menu in the header.
- Pick the categories you care about (tech, sports, finance, entertainment, health, science)
  from the Preferences panel — the feed, trending list and search all respect that choice,
  and it's remembered on reload.
- One combined feed of news + recommendations + social content, with infinite scroll.
- A live-updates banner pops in new posts every few seconds (simulated over Server-Sent
  Events) without disrupting whatever you're scrolled to — click it to merge them into the feed.
- Favorite any card with the heart icon, see them all under Favorites.
- Drag cards around to reorder them — the order sticks around after a refresh.
- Trending tab ranks everything currently loaded by a trending score.
- Debounced search box in the header filters across all three sources.
- Dark mode toggle, persisted.
- Switch the whole UI between English and Hindi from the language dropdown in the header.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000, sign in with any name/email (there's no real account behind
it), and you're in. It works right away with no setup — when there's no API key configured it
just serves generated placeholder content so the whole app is still fully functional and
demoable.

If you want to hook up real APIs, copy `.env.example` to `.env.local`:

```
NEWS_API_KEY=your_newsapi_org_key
GNEWS_API_KEY=your_gnews_io_key
TMDB_API_KEY=your_themoviedb_org_key
```

`NEWS_API_KEY` is for [newsapi.org](https://newsapi.org) and `TMDB_API_KEY` is for
[themoviedb.org](https://www.themoviedb.org/documentation/api) — both free to get. NewsAPI's
free tier only accepts requests from `localhost`, though, so it 426s once this is actually
deployed; `GNEWS_API_KEY` ([gnews.io](https://gnews.io)) is the fallback for a live build and
has no such restriction. Restart the dev server after adding them. Without a key, that source
just falls back to the mock generator — no crash, no broken UI.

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
    api/live/route.ts                            -> SSE stream for the real-time banner
    layout.tsx, page.tsx, globals.css
  components/
    auth/       LoginScreen, ProfileMenu (mock auth)
    layout/     Sidebar, Header, DashboardShell, dark-mode sync, I18nSync
    cards/      ContentCard, ContentDetailModal
    feed/       FeedSection / TrendingSection / FavoritesSection / shared ContentGrid / LiveBanner
    settings/   PreferencesPanel (category + language picker)
    ui/         SearchBar, DarkModeToggle, LanguageSwitcher, Spinner, EmptyState
  i18n/         react-i18next config + English/Hindi resource strings
  store/        Redux slices (auth, preferences, favorites, feedOrder, live, ui) + RTK Query api
  lib/          mock data generator, debounce hook, combined-feed hook
  providers/    wraps the app in Redux + Persist + DnD providers
e2e/            Playwright specs
```

State is split into a few slices: `auth` (signed-in profile), `preferences` (categories, dark
mode, language), `favorites`, `feedOrder` (manual drag positions per section), `live` (pending
vs. visible real-time items) and `ui` (search text, active tab). Auth, preferences, favorites
and feed order get persisted to localStorage through redux-persist; the RTK Query cache, live
items and search text don't need to survive a reload so they're left out of the persisted
state.

### The three bonus features

- **Auth** — `LoginScreen` gates the dashboard behind a simple name/email form (no password,
  no real backend, exactly as the brief allows for this). `authSlice` stores the profile and
  auto-assigns an avatar color; `ProfileMenu` handles editing the name and signing out.
- **Real-time updates** — `/api/live` is a Route Handler that streams Server-Sent Events,
  pushing a new mock item every 12s (configurable via `LIVE_INTERVAL_MS`, see `.env.example`).
  `LiveBanner` subscribes with the browser's native `EventSource`, queues incoming items in
  `liveSlice` as "pending" rather than yanking the feed out from under you, and merges them in
  on click.
- **i18n** — `react-i18next` with English and Hindi resource bundles in `src/i18n/resources.ts`.
  The active language lives in `preferences.language` (persisted), and `I18nSync` keeps
  `i18next`'s runtime language in step with it.

## Testing

Unit/integration tests cover the Redux slices (including `auth` and `live`), the mock data
generator, the API route handlers (mock fallback path), and the main components (ContentCard,
SearchBar, FavoritesSection, LoginScreen, EmptyState) — including the empty-feed and error
states. Run with `npm run test`.

The Playwright specs in `e2e/` cover signing in, search filtering, drag-and-drop reordering (and
that the new order survives a reload), favoriting a card, dark mode, changing category
preferences, signing out, and switching the UI language. Playwright's browser binary has to be
downloaded once per machine before these will run (`npx playwright install chromium`).

Real-time updates aren't something Jest/jsdom can meaningfully exercise (no real `EventSource`
support in that environment), so that feature is covered by the Playwright spec instead, which
checks the SSE connection itself rather than waiting out a full interval.
