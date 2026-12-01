# Frontend Migration Progress

Single source of truth for migrating `frontend/` from vanilla HTML/CSS/JS to Next.js (App Router) + React + TypeScript + Tailwind CSS + `lucide-react`.

---

## 1. Verified Backend & Old Frontend API Contracts

All details below were read directly from `auth-service/`, `incident-service/`, `frontend/js/`, and `frontend/server.js`.

### Services & Base URLs
- **Auth Service**: Port `process.env.PORT || 3001` (`auth-service/server.js:18`), base path `/api/auth` (`auth-service/server.js:41`), health check `GET http://localhost:3001/health` (`auth-service/server.js:32-38`).
  - Old frontend URL: `http://localhost:3001/api/auth` (`frontend/js/config.js:9`).
- **Incident Service**: Port `process.env.PORT || 3002` (`incident-service/server.js:18`), base path `/api/incidents` (`incident-service/server.js:37`), health check `GET http://localhost:3002/health` (`incident-service/server.js:29-35`).
  - Old frontend URL: `http://localhost:3002/api/incidents` (`frontend/js/config.js:10`).
- **Frontend Port**: Old `frontend/server.js:15` serves on port `5500`. Current `frontend/package.json:6,8` runs `next dev -p 5500` and `next start -p 5500`.

### Auth Endpoints (`auth-service/routes/authRoutes.js`)
- **Register (`POST /api/auth/signup`)** (`authRoutes.js:33-90`, `frontend/js/api.js:76-81`):
  - Request body: `{ name: string, email: string, password: string }` (`password.length >= 6`).
  - Success (`201`): `{ success: true, message: "Account created successfully.", token: string, user: { id: string, name: string, email: string } }`.
  - Errors: `400` (`{ success: false, message }` for missing fields, password `< 6` chars, or duplicate email), `500`.
- **Login (`POST /api/auth/login`)** (`authRoutes.js:96-143`, `frontend/js/api.js:83-88`):
  - Request body: `{ email: string, password: string }`.
  - Success (`200`): `{ success: true, message: "Login successful.", token: string, user: { id: string, name: string, email: string } }`.
  - Errors: `400` (missing fields), `401` (`"Invalid email or password."`), `500`.
- **Current Profile (`GET /api/auth/me`)** (`authRoutes.js:149-174`):
  - Auth header: `Authorization: Bearer <token>` (`auth-service/middleware/authMiddleware.js:16-26`).
  - Success (`200`): `{ success: true, user: { id: string, name: string, email: string } }`.
  - Errors: `401` (missing/invalid/expired token), `404` (user not found), `500`.

### JWT & Session Storage
- **JWT Payload** (`authRoutes.js:21-27`): `{ userId: string, email: string, name: string, iat: number, exp: number }`.
- **JWT Expiry** (`authRoutes.js:25`, `auth-service/.env.example:7`): `process.env.JWT_EXPIRES_IN || "24h"`.
- **User Shape & Roles** (`auth-service/models/User.js:11-35`, `authRoutes.js:77-81,130-134,161-165`):
  - User object: `{ id, name, email }`.
  - **No `role` field** exists in the `User` Mongoose schema, JWT payload, or API responses.
- **Old Frontend `localStorage` Keys** (`frontend/js/config.js:12-13`, `frontend/js/app.js:13`, `frontend/js/api.js:11-29`):
  - Token key: `"disaster_coord_token"`
  - User key: `"disaster_coord_user"`
  - Activity log key (frontend-only): `"disaster_activity_log"`

### Incident Endpoints (`incident-service/routes/incidentRoutes.js`)
All routes require `Authorization: Bearer <token>` (`incidentRoutes.js:20`, `incident-service/middleware/authMiddleware.js:10-32`). Missing/invalid/expired tokens return `401` `{ success: false, message }`.

- **Incident Schema** (`incident-service/models/Incident.js:9-49`):
  - `_id`: string
  - `title`: string (required)
  - `description`: string (required)
  - `location`: string (required)
  - `severity`: `"low" | "medium" | "high" | "critical"` (default `"medium"`)
  - `status`: `"reported" | "in-progress" | "resolved" | "closed"` (default `"reported"`)
  - `reportedBy`: string (set from `req.user.userId`)
  - `reporterName`: string (set from `req.user.name || req.user.email`, default `"Unknown"`)
  - `createdAt`: ISO date string
  - `updatedAt`: ISO date string
- **List (`GET /api/incidents`)** (`incidentRoutes.js:26-42`, `frontend/js/api.js:92-94`):
  - Response (`200`): `{ success: true, count: number, incidents: Incident[] }` (sorted `createdAt` desc).
- **Create (`POST /api/incidents`)** (`incidentRoutes.js:48-80`, `frontend/js/api.js:96-101`):
  - Body: `{ title: string, description: string, location: string, severity?: Severity }` (`title`, `description`, `location` required).
  - Response (`201`): `{ success: true, message: "Incident reported successfully.", incident: Incident }`.
- **Get One (`GET /api/incidents/:id`)** (`incidentRoutes.js:85-104`):
  - Response (`200`): `{ success: true, incident: Incident }` (`404` if not found).
- **Update (`PUT /api/incidents/:id`)** (`incidentRoutes.js:110-144`, `frontend/js/api.js:103-108`):
  - Body: partial `{ title?, description?, location?, severity?, status? }`.
  - Response (`200`): `{ success: true, message: "Incident updated successfully.", incident: Incident }` (`404` if not found).
- **Delete (`DELETE /api/incidents/:id`)** (`incidentRoutes.js:149-171`, `frontend/js/api.js:110-114`):
  - Response (`200`): `{ success: true, message: "Incident deleted successfully." }` (`404` if not found).

### `frontend/server.js` & Deployment Duty
- `frontend/server.js` (lines 1-62) is a **static file server only** on port `5500` using Node built-ins (`http`, `fs`, `path`). It performs no proxying, CORS headers, or auth logic.
- `render.yaml` (lines 41-49) currently runs `cd frontend && node server.js` on port `5500`.
- `docker/Dockerfile.frontend` (lines 6-15) serves `index.html`, `css/`, `js/` with `nginx:alpine` on port `80` (mapped to `5500:80` in `docker-compose.yml:43`).

### CORS Configuration (`auth-service/server.js:21-26`, `incident-service/server.js:20-25`)
- Both services configure `cors({ origin: process.env.FRONTEND_URL || "*", credentials: true })`.
- Local `.env` files in `auth-service/` and `incident-service/` do **not** define `FRONTEND_URL`, so locally `origin` defaults to `"*"`, which allows requests from both `http://localhost:3000` and `http://localhost:5500` (provided `fetch` uses `Authorization: Bearer` headers and does not send `credentials: "include"`).
- However, `auth-service/.env.example:8`, `incident-service/.env.example:8`, root `.env.example:12,18`, and `docker-compose.yml:22,35` set `FRONTEND_URL=http://localhost:5500`. Wherever that env var is set, `http://localhost:3000` **will be blocked by CORS** while `http://localhost:5500` is allowed.

---

## 2. Audit of Existing `frontend/` Files

| FILE / AREA | STATUS | NOTE |
|---|---|---|
| `package.json` | partial | Has Next `^16.0.7` (16.4.6), React `^19.2.0`, `lucide-react`, Tailwind v4, TypeScript `^5.9.0`. Runs on port `5500`. Missing `lint` script / ESLint. `npm run build` (`next build`) crashes in Turbopack on Windows; `next build --webpack` passes. |
| `next.config.ts` | partial | Has non-standard `agentRules: false` and `turbopack: { root: process.cwd() }`. |
| `tsconfig.json` | complete | Strict TypeScript with `@/* -> ./src/*`; `npx tsc --noEmit` passes. |
| `postcss.config.mjs` | complete | Uses `@tailwindcss/postcss` for Tailwind v4. |
| `.env.example` | complete | Defines `NEXT_PUBLIC_AUTH_API_URL` and `NEXT_PUBLIC_INCIDENT_API_URL` (no secrets). |
| Fonts (`src/app/layout.tsx`) | complete | Loads `Plus_Jakarta_Sans`, `Inter`, `IBM_Plex_Mono` via `next/font/google` with CSS variables (`--font-jakarta`, `--font-inter`, `--font-plex`). Note: requires network access at build time. |
| Tailwind / `src/app/globals.css` | complete | Tailwind v4 `@theme inline` defines `#172d46` (`navy`), `#f7f6f2` (`ivory`), `#477c78` (`teal`), `#d69b43` (`amber`), `#b94d49` (`alert`), `#e8ecef` (`mist`), font vars, focus ring, `surface` utility, reduced motion. |
| `src/components/ui/` | partial | Has `button.tsx`, `card.tsx`, `badge.tsx`, `forms.tsx` (`Field`, `TextInput`, `TextArea`, `SelectInput`, `SearchInput`, `FilterSelect`), `tabs.tsx`, `modal.tsx`, `table.tsx`, `states.tsx` (`EmptyState`, `LoadingState`, `ErrorState`), `timeline.tsx`, `profile-menu.tsx`, `toast.tsx`. `page-heading.tsx` (`Breadcrumbs`, `PageHeading`) lives in `ui/` instead of `shared/`. |
| `src/components/shared/` | partial | Only `logo.tsx` exists. Missing `PageHeader`, `PlannedFeature`, `SampleDataNotice`, `StatCard`, `SearchFilterBar`. |
| `src/components/layout/` | partial | `public-header.tsx`, `public-footer.tsx`, `public-shell.tsx` are complete (links currently 404). `portal-shell.tsx`, `portal-sidebar.tsx`, `portal-header.tsx` lack `theme/accent` prop, breadcrumbs, notifications placeholder, citizen mobile bottom-nav, and auth guard. |
| `src/config/navigation.ts` | complete | Defines `publicNav`, `citizenNav`, `responseNav` (all 8 groups), `commandNav`, `recoveryNav`, `workspaces`, `authRoutes`. |
| `src/lib/api.ts` | complete | Typed fetch wrapper matching real auth & incident endpoints (`Bearer` token, `ApiError`, `isUnauthorized`). |
| `src/lib/auth.ts` | partial | Uses exact legacy keys (`disaster_coord_token`, `disaster_coord_user`, `disaster_activity_log`). Missing JWT payload decode (for display/expiry) and `isTokenExpired()` check. |
| `src/lib/utils.ts` | complete | `cn`, `formatDateTime`, `initials`. |
| `src/types/index.ts` | complete | Typed `User`, `AuthSuccess`, `ProfileResponse`, `Incident`, `IncidentInput`, `IncidentUpdate`, `Severity`, `IncidentStatus`, etc. matching backend schemas. |
| `src/app/page.tsx` | partial | Foundation stub with hero headline, `"Foundation"` eyebrow, 5-step list, 3 cards. Full Phase E1 home page not built. |
| `src/app/not-found.tsx` | complete | Styled 404 page using `PublicShell`. |
| `/dev/components` | missing | Temporary UI primitive preview page needed in Phase B. |
| Public routes (`/about`, `/how-it-works`, `/resources`, `/disasters`, `/contact`, `/login`, `/register`) | missing | Not created yet (currently 404). |
| Citizen routes (`/citizen/*`) | missing | No layout or pages created yet (currently 404). |
| Response routes (`/response/*`) | missing | No layout or pages created yet (currently 404). |
| Command routes (`/command/*`) | missing | No layout or pages created yet (currently 404). |
| Recovery routes (`/recovery/*`) | missing | No layout or pages created yet (currently 404). |

---

## 3. Phase Checklist

- [x] **Phase A**: Audit and repair plan (completed)
- [ ] **Phase B**: Foundation repair and design system
- [ ] **Phase C**: Layout shells and navigation
- [ ] **Phase D**: Auth and API integration
- [ ] **Phase E**: Public website (E1: Home, E2: Subpages)
- [ ] **Phase F**: Citizen portal (F1, F2)
- [ ] **Phase G**: Unified Response operations (G1, G2, G3)
- [ ] **Phase H**: Government Command centre (H1, H2)
- [ ] **Phase I**: Recovery workspace
- [ ] **Phase J**: QA, cleanup, deployment

---

## 4. Known Issues

1. **Turbopack build panic on Windows**: `npm run build` (`next build`) panics in Turbopack while processing `src/app/globals.css` (`TurbopackInternalError: Failed to write app endpoint /page`, `node process exited before we could connect to it with exit code: 0`). `npx next build --webpack` succeeds cleanly.
2. **Offline font fetch**: `src/app/layout.tsx` uses `next/font/google`, which fails during builds in offline/sandboxed environments (`ENOTFOUND fonts.googleapis.com`). Builds succeed when online.
3. **No lint script**: `frontend/package.json` has no `lint` script and `eslint` / `eslint-config-next` are not installed.
4. **Non-standard config key**: `frontend/next.config.ts` has `agentRules: false`.
5. **Broken navigation links (expected at this stage)**: `PublicHeader`, `PublicFooter`, `PortalHeader` workspace switcher, and Home CTA buttons point to routes not yet created (`/login`, `/register`, `/about`, `/how-it-works`, `/resources`, `/disasters`, `/contact`, `/citizen/*`, `/response/*`, `/command/*`, `/recovery/*`).
6. **CORS port sensitivity**: Running Next.js on port `5500` aligns with `.env.example` (`FRONTEND_URL=http://localhost:5500`). If run on port `3000` in an environment where `FRONTEND_URL=http://localhost:5500` is set, backend CORS will block browser requests.
7. **Legacy files preserved**: `frontend/index.html`, `frontend/css/`, `frontend/js/`, and `frontend/server.js` remain intact until migration is verified.
8. **Root `package.json` + `.gitignore`**: Root directory has a minimal `package.json` (`dotenv`) and modified `.gitignore` (`.next/` added by previous agent).
