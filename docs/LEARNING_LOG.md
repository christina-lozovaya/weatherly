# Learning Log

Progress tracker for the mentored learning workflow. Claude reads this at the start of a session and updates it when a milestone is completed.

## Developer profile

- React: beginner. JavaScript: fairly good, occasional advice needed.
- Wants detailed explanations (in Ukrainian) with links to react.dev.
- Own pace, no deadline. Tests are planned after the main app is done.

## Completed (with Codex, before Claude)

- Vite + React setup, React Router, CSS Modules (BEM)
- Static dashboard from mock data, sidebar, pages (Home / Favorites / Settings)
- Favorites list persisted in localStorage
- Temperature / wind unit and theme settings persisted in localStorage
- City search via Open-Meteo Geocoding (`useCitySearch`, `services/geocoding.js`)

## Roadmap

| # | Milestone | Status |
|---|-----------|--------|
| 0 | Understand the existing code: components & JSX → props → `useState` → events & controlled inputs → `useEffect` & fetch → custom hooks → routing | not started |
| 1 | Weather service + `useWeather` hook (replace mocks), loading / error / retry states | not started |
| 2 | Selected city as state, weather reloads on change, debounced search | not started |
| 3 | Geolocation on user click, denied/unsupported handling, BigDataCloud notice | not started |
| 4 | Favorites ↔ Home (add, remove, switch city) | not started |
| 5 | Weather-code icons with Lucide React | not started |
| 6 | Light/dark theme polish, responsive layout, accessibility (WCAG 2.2 AA) | not started |
| 7 | Refactor, error handling, Vercel deploy check | not started |
| 8 | Tests (Vitest + React Testing Library) | postponed |

## Notes / difficult topics

_(Claude adds topics the developer found hard, to revisit later.)_
