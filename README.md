# Angular Dashboard

A Bootstrap-styled dashboard built with Angular 14 and PNPM. The app includes Sign In and Dashboard pages, API-backed authentication, and chart/ table visualizations.

## Features

- Angular 14 application structure
- Authentication flow with API login and token storage
- Protected dashboard route with auth guard
- Bootstrap 4 styling
- Plotly JS visualization for charts
- Responsive layout with cards and table list

## Getting started

### Prerequisites

- Node.js 18+ installed
- PNPM installed globally

### Install dependencies

```bash
pnpm install
```

### Run the app

```bash
pnpm start
```

The development server will start on `http://localhost:4200/` by default. If 4200 is occupied, Angular CLI will prompt to use another port.

## Build

```bash
pnpm build
```

The compiled output is generated under `dist/`.

## Project structure

- `src/app/core` — shared services, auth guard, interceptors
- `src/app/features/auth` — sign-in feature module and pages
- `src/app/features/dashboard` — dashboard feature module, chart rendering, and user list
- `src/environments` — dev and prod API configuration

## Notes

- Bootstrap 4 is used for styling and layout
- `bootstrap-icons` is included for UI icons
- Dashboard chart visualizations use `plotly.js-dist-min`

## Troubleshooting

If the app fails to start, first verify dependencies and install again:

```bash
pnpm install
```

Then run:

```bash
pnpm start
```

If a port conflict occurs, choose a different port when prompted.
