# Ponentino MBTI Drink Matcher

Next.js 14 (app router) + Tailwind. Deployed on Vercel.

## Commands
- `npm run dev` — dev server (falls back to in-memory orders if `DATABASE_URL` is unset)
- `npx tsc --noEmit` — typecheck
- `npx next lint` — lint (two pre-existing `aria-selected` warnings on the floor plan table buttons are expected)
- `npm run build` — production build

## Orders
- Persisted in Postgres via `postgres` (postgres.js); connection in `src/lib/db.ts`, shared types in `src/lib/orders.ts`.
- Schema is auto-created on first request (`orders` table). Completed orders are kept with `status = 'completed'`.
- `/api/orders`: GET pending, POST create, PATCH `?id=` complete, DELETE `?id=` hard delete.
- Dashboard at `/order` polls every 3s; no WebSocket (Vercel serverless).
- Local DB for testing: `docker run -d --rm --name pg -e POSTGRES_PASSWORD=test -e POSTGRES_DB=ponentino -p 55432:5432 postgres:16-alpine`
  then `DATABASE_URL=postgres://postgres:test@localhost:55432/ponentino npm run dev`.

## Floor plans
- Indoor: `src/components/PonentinoFloorPlan.tsx`; Outdoor: `src/components/PonentinoOutdoorFloorPlan.tsx` (both hand-built SVG, shared CSS in `ponentino-floor-plan.css`).
- `src/lib/floorPlan.ts` maps a table id to its area; `InteractiveFloorPlan` takes an `area` prop.
