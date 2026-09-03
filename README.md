# TaskFlow — React + Vite PWA

A mobile-first task management PWA (dashboard, task list, create-task form, and
task detail with accordions/activity/actions), styled after the provided reference
design (purple accent theme, status badges, stat rings, quick actions grid).

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build      # production build (outputs to dist/, includes service worker + manifest)
npm run preview    # preview the production build
```

## Structure

```
src/
  components/       screens & UI pieces (Dashboard, TaskList, CreateTask, TaskDetail, TopBar, BottomNav, TaskCard, ProgressRing)
  data/mockData.js  sample tasks + user + quick actions
  styles/app.css    design tokens & layout classes used across screens
  App.jsx           simple state-based screen router
public/
  favicon.ico / favicon.svg     browser tab icon
  icons/                        PWA icons (192, 512, maskable, apple-touch)
```

## PWA

Configured via `vite-plugin-pwa` (see `vite.config.js`) with `autoUpdate` service
worker registration, a web app manifest, and icon set. After `npm run build`,
`dist/` contains `sw.js`, `manifest.webmanifest`, and precached assets so the app
is installable and works offline.

## Notes

- Navigation between screens (`dashboard`, `list`, `create`, `detail`) is handled
  with local component state in `App.jsx` — swap in `react-router` if you need
  real routes/URLs.
- All task data is mocked in `src/data/mockData.js`; wire up your API there.
