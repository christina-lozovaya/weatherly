# Weatherly

A responsive weather dashboard built with React, JavaScript, and Vite. Current conditions and the 7-day forecast use live data from Open-Meteo; the hourly forecast still uses mock data while API integration is in progress.

## Live demo

[Open Weatherly](https://weatherly-iota-two.vercel.app/)

## Current features

- City search with autocomplete powered by the Open-Meteo Geocoding API.
- Live current weather card (temperature, condition, humidity, wind, precipitation) for the selected city, with a day/night-aware icon.
- Live 7-day forecast from Open-Meteo, with loading and error states.
- Hourly forecast (still mock data, planned next).
- Temperature unit, wind speed unit, and theme preferences saved in `localStorage`.
- Responsive dashboard layout with sidebar navigation.
- Home, Favorites, and Settings routes powered by React Router.
- Favorite city cards with client-side removal and an empty state.
- Accessible weather icons and visible keyboard focus states.

## Planned work

- Live hourly forecast.
- Retry action for failed requests.
- Switching to a favorite city from the Favorites list.
- Browser geolocation, requested only after an explicit user action.

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually [http://localhost:5173/](http://localhost:5173/).

## Available commands

| Command           | Description                                                      |
| ----------------- | ---------------------------------------------------------------- |
| `npm run dev`     | Starts the local development server with Hot Module Replacement. |
| `npm run lint`    | Runs Oxlint to check code quality.                               |
| `npm run build`   | Creates an optimized production build in `dist/`.                |
| `npm run preview` | Runs the production build locally for preview.                   |

## Project structure

- `src/components/` — reusable UI components, including `Sidebar`, `CurrentWeather`, `HourlyForecast`, `DailyForecast`, and `FavoriteCityList`.
- `src/data/` — mock weather and favorite-city data.
- `src/hooks/` — custom hooks: `useCitySearch`, `useWeather`, and `useLocalStorage`.
- `src/pages/` — route-level page components: `Home`, `Favorites`, and `Settings`.
- `src/services/` — HTTP requests to Open-Meteo (`geocoding.js`, `weather.js`).
- `src/utils/` — pure functions: unit conversion, weather-code mapping, wind direction, and API response mappers.
- `src/App.jsx` — application shell and route configuration.
- `src/App.module.css` — styles for the root responsive layout.
- `vercel.json` — Vercel configuration for React Router SPA routes.

## AI-assisted development

Weatherly is developed as a learning project with Codex and Claude Code acting as React mentors and code-review assistants.

The developer writes and understands the code step by step. AI is used to explain concepts, review decisions, and suggest small, scoped changes.

Project-specific AI instructions are documented in [AGENTS.md](./AGENTS.md) (shared source of truth) and [CLAUDE.md](./CLAUDE.md) (Claude Code specifics). Learning progress is tracked in [docs/LEARNING_LOG.md](./docs/LEARNING_LOG.md).
