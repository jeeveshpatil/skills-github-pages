# Contributing to ShadowHunt Pro

Thanks for helping! ShadowHunt Pro is MIT-licensed and open to contributions.

## Get running locally (10 minutes)
1. `npm install`
2. Start a local backend: `npm run db:start` (needs Docker; uses the Supabase CLI and applies `supabase/migrations`).
3. Put the printed `API_URL` / `ANON_KEY` into `.env.local` as `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
4. `npm run dev` and open the printed URL. Open a second browser profile to play against yourself.

## Before opening a pull request
- `npm run lint && npm run typecheck && npm test && npm run build`
- If you touched SQL: `npm run test:db` (spins up a throwaway Postgres). Every game rule lives server-side in
  `supabase/migrations/*_game_engine.sql`: never trust the client for game state.
- Keep zone math in sync between `public.zone_*` (SQL) and `src/lib/geo.ts` (unit-tested).
- New migrations go in a **new** file (`supabase/migrations/<timestamp>_<name>.sql`); never edit applied ones.

## Ground rules
- Privacy first: never expose an opponent's exact coordinates to a client. Opponents see blurred server reveals only.
- Anti-cheat is heuristic. Don't describe it as foolproof.
- Be kind in issues and reviews.
