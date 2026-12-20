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
| `package.json` | complete | Has Next `^16.0.7` (16.4.6), React `^19.2.0`, `lucide-react`, Tailwind v4, TypeScript `^5.9.0`. Runs on port `5500`. `"build"` uses `next build --webpack`. Missing `lint` script / ESLint (needs user approval to add). |
| `next.config.ts` | complete | `reactStrictMode: true`, `turbopack: { root: process.cwd() }`; removed non-standard `agentRules: false`. |
| `tsconfig.json` | complete | Strict TypeScript with `@/* -> ./src/*`; `npx tsc --noEmit` passes. |
| `postcss.config.mjs` | complete | Uses `@tailwindcss/postcss` for Tailwind v4. |
| `.env.example` | complete | Defines `NEXT_PUBLIC_AUTH_API_URL` and `NEXT_PUBLIC_INCIDENT_API_URL` (no secrets). |
| Fonts (`src/app/layout.tsx`) | complete | Loads `Plus_Jakarta_Sans`, `Inter`, `IBM_Plex_Mono` via `next/font/google` with CSS variables (`--font-jakarta`, `--font-inter`, `--font-plex`). Note: requires network access on first build. |
| Tailwind / `src/app/globals.css` | complete | Tailwind v4 `@theme inline` defines `#172d46` (`navy`), `#f7f6f2` (`ivory`), `#477c78` (`teal`), `#d69b43` (`amber`), `#b94d49` (`alert`), `#e8ecef` (`mist`), font vars, radius/shadow tokens, focus ring, `surface` utility, reduced motion. |
| `src/components/ui/` | complete | `button.tsx`, `card.tsx`, `badge.tsx`, `forms.tsx` (`Field`, `TextInput`, `TextArea`, `SelectInput`, `Input`, `Select`, `Textarea`, `SearchInput`, `FilterSelect`), `tabs.tsx`, `modal.tsx`, `table.tsx` (`Table`, `THead`, `TBody`, `Tr`, `Th`, `Td`), `states.tsx`, `timeline.tsx`, `profile-menu.tsx`, `toast.tsx`, `page-heading.tsx`. |
| `src/components/shared/` | complete | Core shared primitives + Unified Response + Government Command + Recovery modules (`recovery-dashboard-view`, `recovery-damage-view`, `recovery-restoration-view`, `recovery-assistance-view`, `recovery-reports-view`) + Citizen/Public modules. |
| `src/components/layout/` | complete | `public-header.tsx` (`PublicHeader` / `PublicNav` with live session state), `public-footer.tsx` (structured multi-column footer), `public-shell.tsx`, `portal-shell.tsx` (wrapped in `AuthGuard`), `portal-sidebar.tsx`, `portal-header.tsx` (session expiry label, working logout, persistent SOS CTA across `/citizen/*`). |
| `src/config/navigation.ts` | complete | Defines `publicNav`, `citizenNav`, `responseNav` (all 8 groups), `commandNav`, `recoveryNav`, `citizenBottomNav`, `portalConfigs`, `workspaces`, `authRoutes`. |
| `src/lib/api.ts` | complete | Typed fetch wrapper matching real auth & incident endpoints (`Bearer` token, `ApiError`, `isUnauthorized`, auto-clear & event dispatch on authenticated `401`). |
| `src/lib/auth.ts` | complete | Legacy storage keys (`disaster_coord_token`, `disaster_coord_user`, `disaster_activity_log`), client-only `decodeJwtPayload`, `isTokenExpired`, `getValidToken`, `saveSession`, `clearSession`, `getSafeRedirectPath`. |
| `src/lib/utils.ts` | complete | `cn`, `formatDateTime`, `initials`. |
| `src/types/index.ts` | complete | Typed `User`, `JwtPayload`, `AuthSuccess`, `ProfileResponse`, `Incident`, `IncidentInput`, `IncidentUpdate`, `Severity`, `IncidentStatus`, etc. matching backend schemas. |
| `src/app/page.tsx` | complete | Phase E1 public home page with bespoke SVG/CSS civic map hero, emergency CTA, platform intro, sample-labelled situation & alert previews, 5-stage workflow, 4-workspace ecosystem, capabilities, preparedness resources, trust & transparency, and footer. |
| `src/app/not-found.tsx` | complete | Styled 404 page using `PublicShell`. |
| `/dev/components` | complete (temporary) | Temporary UI & design system preview page (`src/app/dev/components/`); remove in Phase J. |
| `/login` & `/register` | complete | Connected to real `POST /api/auth/login` and `POST /api/auth/signup` with validation, loading state, `?next=` redirect, and `?expired=1` banner. |
| Public sub-routes (`/about`, `/how-it-works`, `/resources`, `/disasters`, `/contact`) | complete | Phase E2 public subpages: mission/principles, interactive 5-stage stepper, emergency kit & helplines, 7-hazard data-driven guides, and validated contact form with honest "not connected yet" state. |
| Citizen routes (`/citizen/*`) | complete | All 7 citizen screens complete: `dashboard` (live summary), `sos` (live `POST /api/incidents` + Geolocation), `requests` (live user incidents), `alerts` (filterable sample advisories), `safe-places` (sector locator + sample shelters), `family-safety` (SMS check-in builder + local plan), `preparedness` (interactive 72h checklist). |
| Response routes (`/response/*`) | complete | All 10 Unified Response screens complete: `dashboard`, `incidents` (live CRUD), `tasks`, `map` (layer toggles + side list), `teams`, `medical` (hospital directory + capacity bars), `resources`, `organisations`, `deliveries`, and `reports` (live incident SitRep snapshot + sample briefings). |
| Command routes (`/command/*`) | complete | All 7 Government Command screens complete: `dashboard` (3-zone workspace), `incidents` (central preset filters + shared drawer), `map` (regional map + corridors), `resources` (reserve pools), `organisations` (liaison desks), `reports` (live SitRep + escalation tiers), and `activity` (chronological `Timeline` combining live API timestamps & session log). |
| Recovery routes (`/recovery/*`) | complete | All 5 Recovery screens complete: `dashboard` (warm restoration bars + milestone `Timeline`), `damage-assessment` (ward survey `DataTable` + `DetailPanel`), `restoration` (utility reconnection bars + `Timeline`), `assistance` (walk-in grant & document camp directory + clipboard checklist), and `reports` (live resolved-case share + community bulletins). |

---

## 3. Phase Checklist

- [x] **Phase A**: Audit and repair plan (completed)
- [x] **Phase B**: Foundation repair and design system (completed)
- [x] **Phase C**: Layout shells and navigation (completed)
- [x] **Phase D**: Auth and API integration (completed)
- [x] **Phase E**: Public website (E1: Home & E2: Subpages completed)
- [x] **Phase F**: Citizen portal (F1 & F2 completed)
- [x] **Phase G**: Unified Response operations (G1, G2 & G3 completed)
- [x] **Phase H**: Government Command centre (H1 & H2 completed)
- [x] **Phase I**: Recovery workspace (completed)
- [ ] **Phase J**: QA, cleanup, deployment

---

## 4. Known Issues

1. **Offline font fetch on clean cache**: `src/app/layout.tsx` uses `next/font/google`, which requires network access to `fonts.googleapis.com` when `.next` font cache is not warm.
2. **No lint script**: `frontend/package.json` has no `lint` script and `eslint` / `eslint-config-next` are not installed (awaiting dependency approval if desired).
3. **Final QA & cleanup pending Phase J**: All 5 portals/areas (Public, Citizen, Unified Response, Government Command, Recovery) are complete; Phase J will remove `/dev/components`, perform full QA/a11y audit, and propose deployment options.
4. **Temporary preview route**: `/dev/components` exists for Phase B verification and should be deleted in Phase J.
5. **CORS port sensitivity**: Running Next.js on port `5500` aligns with `.env.example` (`FRONTEND_URL=http://localhost:5500`). If run on port `3000` in an environment where `FRONTEND_URL=http://localhost:5500` is set, backend CORS will block browser requests.
6. **Legacy files preserved**: `frontend/index.html`, `frontend/css/`, `frontend/js/`, and `frontend/server.js` remain intact until migration is verified.
7. **Root `package.json` + `.gitignore`**: Root directory has a minimal `package.json` (`dotenv`) and modified `.gitignore` (`.next/` added by previous agent).
