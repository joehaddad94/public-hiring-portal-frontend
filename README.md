# SE Factory Hiring Portal

React single-page app that showcases SE Factory graduates and their projects across multiple bootcamps (FSW, FSD, UIX). Employers can browse students, view portfolio details, and open modals with links to resumes, GitHub/portfolio, and Calendly scheduling.

## Features
- Bootcamp switcher (`FSW`, `FSD`, `UIX`) synced to the URL query string via `BootcampSelect`.
- Dynamic theming: palette accents change with the selected bootcamp across headers, buttons, and cards.
- Graduate catalog: responsive grid of `HiringCard` entries with avatars, project types, descriptions, and action buttons.
- Detail modal (`HiringDialog`): quick access to project links, GitHub/portfolio, resume PDF, and Calendly booking.
- Filter panel scaffold: UI for future filters (project type, technologies, favorites) with consistent styling.
- Device-aware layout: typography and spacing adapt to viewport via MUI `useMediaQuery`.

## Tech Stack
- React (CRA baseline)
- React Router for routing/query params
- MUI (Material UI) components + Emotion styling
- SCSS modules for component styles
- Static data under `src/lib/utils/constants` (`studentsData.json`, `portal-data.js`)

## Getting Started
```bash
npm install
npm start      # http://localhost:3000
npm run build  # production build to /build
```

## Project Structure
- `src/App.js` – App shell and routing
- `src/lib/ui/base` – Core UI components (Navbar, MainContainer, BootcampSelect, HiringCard, dialogs, buttons)
- `src/lib/utils/constants` – Bootcamp metadata and student seed data
- `src/lib/styles` – Global styles and color tokens

## Deployment
The production build is output to `build/`. Serve the static assets with any web server (e.g., `npx serve build` or a CDN/static host). No server-side dependencies are required.
