# Heroes App

A superhero catalog built with React 19 and TypeScript. Browse heroes and villains, open a detailed profile for each one, search with filters, and keep a list of favorites that survives page reloads.

**Live demo:** https://heroes-app-up.vercel.app/
**API:** [heroes-app-backed](https://github.com/Jhazeel-mmh/heroes-app-backed) (NestJS)

## Features

- **Home** with summary stats (heroes, villains, strongest, smartest) and a paginated grid with tabs for all, favorites, heroes and villains.
- **Hero page** at `/heroes/:slug` with powers, team, universe and a stat breakdown (strength, intelligence, speed, durability).
- **Search** by name and minimum strength. The filters live in the URL, so a search can be shared or bookmarked. This page is lazy-loaded.
- **Favorites** stored in `localStorage` through a React Context. Saved data is checked with a Zod schema before it is used.
- **Admin** layout scaffolded under `/admin`.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Radix), lucide-react |
| Routing | React Router 7 (hash router, nested layouts, lazy routes) |
| Server state | TanStack Query, Axios |
| Validation | Zod |
| Testing | Vitest, Testing Library, jsdom, axios-mock-adapter, snapshot tests |
| Tooling | Vite, ESLint (with the TanStack Query plugin) |

## Project structure

```
src/
├── heroes/
│   ├── actions/      # API calls (get hero, paginated list, summary, search)
│   ├── api/          # Axios instance
│   ├── componets/    # HeroGrid, HeroGridCard, HeroStats...
│   ├── context/      # FavoriteHeroContext (localStorage + Zod)
│   ├── hooks/        # usePaginatedHero, useHeroSummary (TanStack Query)
│   ├── layouts/
│   └── pages/        # home, hero, search
├── admin/            # admin layout and page
├── components/       # custom + shadcn/ui components
└── router/           # app.router.tsx
```

Most actions, hooks, pages and the router have a test file next to them.

## Getting started

You need the [backend](https://github.com/Jhazeel-mmh/heroes-app-backed) running, or any deployment of it.

```bash
git clone https://github.com/Jhazeel-mmh/heroes-app.git
cd heroes-app
cp .env.template .env      # set VITE_API_URL, e.g. http://localhost:3000/api
npm install
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm test` | Run the tests in watch mode |
| `npm run test:ui` | Open the Vitest UI |
| `npm run coverage` | Run the tests once with a coverage report |
| `npm run lint` | Lint the project |
