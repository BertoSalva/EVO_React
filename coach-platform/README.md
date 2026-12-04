# EVO coaching marketplace (front-end)

React 18 + Vite single-page app for the EVO coaching marketplace. It talks to the EVO .NET API (`/api/v1`).

Features: public coach directory and profiles, coach self-registration and self-listing (profile, documents, references, bank details, payouts), client/institution accounts, referee form, admin screening (documents, references, approve/reject/suspend), reviews moderation and payouts, light and dark theme.

## Run locally

1. Start the API (Visual Studio, `https://localhost:7080`). The API's CORS policy allows `http://localhost:5173`.
2. In this folder:

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

Windows shortcut: `start-windows.bat`.

## Environment

All configuration is read in one place: [src/config/env.js](src/config/env.js).

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_URL` | API base URL, or `/api/v1` to use the local Vite proxy | `https://localhost:7080` |
| `VITE_API_PROXY_TARGET` | Upstream API URL for the local Vite proxy | unset |

Vite loads, in order of precedence: shell/CI variables, `.env.[mode].local`, `.env.local`, `.env.[mode]`, `.env`.

- `.env.development` is committed (local defaults, no secrets).
- `.env.local` is for personal overrides and is git-ignored. See `.env.example`.
- Local development proxies `/api/v1` requests to `VITE_API_PROXY_TARGET`, avoiding browser CORS restrictions.
- Only `VITE_*` values reach the browser, so never put secrets in these files.

### Netlify

Set `VITE_API_URL` under Site settings > Environment variables to the API's public HTTPS URL, then redeploy. The API's CORS policy must allow the Netlify site origin. A production build without `VITE_API_URL` logs an error and falls back to localhost.

## Structure

```
src/
  main.jsx            bootstrap only
  App.jsx             providers and routes
  config/             env.js (environment), routes.js (paths, homeFor)
  services/           all API access
    httpClient.js       fetch wrapper, ApiError, protected file download
    tokenStorage.js     JWT storage
    authService.js      login, register, me, password reset
    coachService.js     public directory + the signed-in coach's own profile
    adminService.js    screening, reviews, payouts
    clientService.js    client account
    referenceService.js referee form
  context/            AuthContext (user, login, logout)
  routes/             RequireRole route guard
  hooks/              useTheme, useShortlist, useCoachList
  constants/          sports, levels, provinces, document labels
  utils/              format.js, validation.js
  data/               static home-page content and sample coaches
  components/
    layout/             SiteHeader, SiteFooter, PageShell, BrandMark
    common/             Field, Notice, StatusBadge, Slider, ScrollUI
    auth/               AuthCard
  features/           feature-specific UI: home/, coach/, admin/
  pages/              one component per route (auth/, coach/, admin/ plus top-level pages)
  styles/             styles.css, app.css
  assets/             images
```

Rules of thumb:

- Pages and features never call `fetch`; they use a service from `src/services`.
- Imports use the `@/` alias for `src/` (configured in `vite.config.js` and `jsconfig.json`).
- Paths come from `ROUTES` in `src/config/routes.js`.

## API notes

- Base path `/api/v1`, camelCase JSON, JWT bearer token (stored under `evo-token` in `localStorage`).
- Roles: `Coach`, `Client`, `Admin`. Route guards redirect to the right dashboard.
- Password rule: 8+ characters with an uppercase letter, a lowercase letter and a digit.
- Documents: PDF, JPG or PNG up to 10 MB.
