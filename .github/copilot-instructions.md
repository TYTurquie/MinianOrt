# Copilot Instructions for MinianOrt

## Quick Architecture
- Monorepo with two workspaces: `backend/` and `frontend/`.
- Backend: Express + JSON file persistence + JWT authentication + file uploads + Hebcal API caching.
- Frontend: React 18 + Vite + client-side auth context + Axios API wrapper + PWA assets.

## Backend Structure
- Entry point: `backend/src/server.js`
- Route registration: `backend/src/routes/index.js`
- Controllers contain business logic in `backend/src/controllers/`
- Data persistence lives in `backend/src/data/store.js`
- Auth middleware: `backend/src/middleware/auth.js`
- Upload handling: `backend/src/middleware/upload.js`

## Backend API Patterns
- All APIs are mounted under `/api`
- Main route groups:
  - `/api/auth`
  - `/api/banners`
  - `/api/news`
  - `/api/videos`
  - `/api/hebcal`
  - `/api/uploads`
- Public endpoints read active content.
- Admin endpoints require JWT via `Authorization: Bearer <token>`.
- Uploads are served statically from `/uploads`.
- Hebcal data is cached using the `HebcalConfig` model and refreshed via `backend/src/services/hebcalService.js`.

## Frontend Structure
- Entry point: `frontend/src/main.jsx`
- App shell: `frontend/src/App.jsx`
- Pages under `frontend/src/pages/`, admin UI under `frontend/src/pages/admin/`
- Reusable components in `frontend/src/components/`
- API client in `frontend/src/services/api.js`
- Auth state in `frontend/src/context/AuthContext.jsx`
- Custom hooks in `frontend/src/hooks/`
- Environment config: `VITE_API_URL` controls backend base URL.
- PWA support is in `frontend/public/manifest.json`, `frontend/public/sw.js`, and `frontend/vite.config.js`.

## Developer Workflow
- Install dependencies from root: `npm install`
- Run full stack locally: `npm run dev`
- Backend only: `cd backend && npm run dev`
- Frontend only: `cd frontend && npm run dev`
- Backend production start: `npm run start` from root or `cd backend && npm start`
- Build frontend: `cd frontend && npm run build`

## Project-Specific Conventions
- Keep API route logic in routers + controllers, not in `server.js`.
- Use the Sequelize model methods directly in controllers.
- `backend/src/config/env.js` and `.env.example` drive runtime config.
- Auth token is stored in `localStorage` and automatically attached by Axios interceptor in `frontend/src/services/api.js`.
- Static upload files are exposed via `/uploads` and uploaded through `backend/src/routes/upload.js`.

## Important Notes for AI Agents
- There are no automated test scripts in this repo; focus on existing runtime behavior.
- Avoid changing route paths without updating both backend route registration and frontend API calls.
- Changes to DB schema need matching migration and seeder updates, since backend is Sequelize/SQL based.
- Prefer small, incremental edits to controllers and services to preserve the current request flow.

## Files to Inspect First
- `backend/src/server.js`
- `backend/src/routes/index.js`
- `backend/src/controllers/hebcalController.js`
- `backend/src/services/hebcalService.js`
- `frontend/src/services/api.js`
- `frontend/src/context/AuthContext.jsx`
- `frontend/vite.config.js`
