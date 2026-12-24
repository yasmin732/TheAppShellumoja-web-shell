# Umoja Community Platform — Frontend Shell Assignment

This is a ready-to-copy frontend source package for the assignment. It includes the shell, feature-flagged navigation, community list/search, community details, 404 page, routes, and styling.

## Important: merge safely

Your project may already contain some of these files. Do not delete your whole `apps/web/src` folder.

1. Make a backup of your current `apps/web/src` folder.
2. Copy the `apps/web/src` folder in this package into your existing project, merging folders.
3. When Windows asks whether to replace a file with the same name, replace only the matching assignment files listed below. Keep unrelated files such as `main.tsx`, `vite-env.d.ts`, and existing assets.
4. Check that your `main.tsx` imports `App` from `./App` (or the correct relative path) and renders it.

## Files included

```text
apps/web/src/
├── App.tsx
├── index.css
├── core/
│   ├── modules.tsx
│   ├── layout/AppShell.tsx
│   ├── components/CommunityCard.tsx
│   └── pages/
│       ├── CommunitiesPage.tsx
│       ├── CommunityPage.tsx
│       └── NotFoundPage.tsx
└── modules/.gitkeep
```

## Dependency

Run from `apps/web`:

```bash
npm install react-router-dom
```

Do not install React or TypeScript again if they are already in your project's `package.json`.

## API expected by the pages

- `GET /api/communities` — returns an array of communities, or `{ "items": [...] }`.
- `GET /api/communities/:id` — returns one community object (or `{ "community": {...} }`).

A community should include `name` and either `id` or `_id`; `slug` and `description` are optional.

If the API is hosted on a different origin, configure the Vite proxy in your existing `vite.config.ts`. Do not change the API URL unless your backend setup requires it.

## Run and test

From `apps/web`:

```bash
npm run dev
```

Test `/communities`, search, a community detail URL `/communities/:id`, and an unknown URL. The API must be running for real community data to appear.

This package provides the assignment implementation, but it cannot guarantee a successful build against your local project until merged and tested with your actual dependencies and backend.
