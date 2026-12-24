# Daily Routine Dashboard

**Live demo:** [https://fahadjavaid114.github.io/DailyRoutine-Dashboard/](https://fahadjavaid114.github.io/DailyRoutine-Dashboard/)

A daily productivity dashboard created by **Fahad Javaid** as a Web Technologies semester exercise. The project includes both the original standalone HTML/JavaScript prototype and its later React + TypeScript iteration.

## Features

- Add, complete and remove tasks; ignore blank input.
- Toggle sample daily habits and view completion counts.
- Manage the completion of three sample routines.
- Explore React practice components for state, props, effects, context and refs.
- Responsive layout, keyboard-friendly controls and clear completion labels.

The data is illustrative and stays in memory during the session. Reloading resets it. No account, server, database, analytics, or persistent storage is used.

## Local run setup

Clone the repository (or download its ZIP and open the extracted folder):

```sh
git clone https://github.com/fahadjavaid114/DailyRoutine-Dashboard.git
cd DailyRoutine-Dashboard
```

Use Node.js 20.19+ or 22.12+ (a supported current LTS is recommended).

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run `npm run build` for a production bundle or `npm run lint` to check the source.

### Standalone prototype

Open `legacy/index.html` directly in a browser. The original vanilla HTML/CSS/JavaScript implementation has a separate set of example tasks, habits and routines; it does not use React or require npm.

## Tests

Run `npm test` to compile the application and exercise the built JavaScript using a simulated DOM, including task controls, habit and routine toggles, and safe task input in the static prototype. This suite does not verify real-browser rendering.

### Optional real-browser tests

With Python 3 and Playwright installed, first build and serve the React app:

```sh
npm run build
npm run preview -- --port 4173
```

In another terminal:

```sh
python -m pip install playwright
python -m playwright install chromium
python -m unittest discover -s tests -v
```

Set `CHROMIUM_PATH` to use an existing Chromium executable, or `DASHBOARD_URL` if using a different local preview URL. Tests cover task entry and completion, habits, routines, practice components, and safe text handling in the static prototype.

## Structure

- `src/App.tsx`: dashboard layout and sample routines
- `src/components/`: task, habit, routine, navigation and practice components
- `src/style.css`: responsive layout
- `legacy/index.html`: standalone earlier iteration
- `tests/`: browser smoke tests

## GitHub Pages deployment

The published static assets are on the separate `gh-pages` branch. To rebuild after source updates, use the locked dependencies and repository-specific base: `npm ci` then `npm run build -- --base=/DailyRoutine-Dashboard/`. Publish only the generated `dist/` files and `.nojekyll` to that branch.
