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

## Drinks & menu
- `src/data/drinks.ts` — 19 drinks synced to the XOXO "RGKE-Dec2 menu v2" (13 cocktails + 6 mocktails), one per MBTI type plus 3 `isAlternate` serves (Godfather→ENTJ, Lychee Martini→ESFP, Peppermint Tea Cooler→INTP) shown as "You might also like" and in the menu browser but never as primary quiz matches (`getMatchedDrink` filters `isAlternate`).
- `src/data/drinksTranslations.ts` — Chinese copy keyed by MBTI; alternates use their own `translationKey` (`godfather`, `lychee-martini`, `peppermint-tea-cooler`).
- `src/lib/scoring.ts` — quiz scoring + cocktail/mocktail fallback mappings.
- Source menu data lives outside this repo: `../mirako-interactive-agent-xoxo-xoxo/.devin/skills/xoxo-menu-setup/menus/rgke-dec20.json` (+ `.result.json` with live theme/recipe ids).

## Flavour galaxy (3D taste map)
- Landing buttons: "Start the Tasting" (quiz flow), "Already know your taste" (`tastemap` step), "Direct to drinks Menu" (existing menu modal).
- `src/components/TasteMap3D.tsx` — wrapper: filter chips, drink popup (spider chart + order → ResultCard).
- `src/components/TasteMapScene.tsx` — `three` + `@react-three/fiber` + `drei` scene, loaded via `next/dynamic` `ssr:false`. Axes: x = sweet(+)/sour(−), y = ABV, z = refreshing(+)/complex(−); positions spread 1.9× + deterministic jitter, enlarged invisible hit spheres for clicking.
- `src/components/FlavourSpider.tsx` — SVG radar chart, 7 axes.
- `src/data/flavour.ts` — hand-scored 0–1 `FlavourProfile` per drink name (sour/sweet/bitter/fruity/herbal/refreshing/complex).
- Filters (AND-combined, non-matches dim to ~18% opacity): category (cocktails/mocktails), less-sweet (sweet ≤ sour), refreshing (refreshing > complex), spirits (gin/vodka/whisky/rum via ingredient word-boundary match — "ginger" does not match gin).

## Floor plans
- Indoor: `src/components/PonentinoFloorPlan.tsx`; Outdoor: `src/components/PonentinoOutdoorFloorPlan.tsx` (both hand-built SVG, shared CSS in `ponentino-floor-plan.css`).
- `src/lib/floorPlan.ts` maps a table id to its area; `InteractiveFloorPlan` takes an `area` prop.
