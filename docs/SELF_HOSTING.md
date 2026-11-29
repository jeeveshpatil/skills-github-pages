# Run your own ShadowHunt Pro for free

Everything here runs on free tiers. Nobody needs to pay to play, and anyone can fork and host their own copy.

| Piece | Free option | Notes |
|---|---|---|
| Web app / PWA | **GitHub Pages** (this repo's `deploy-pages.yml`), Netlify, Vercel, Cloudflare Pages | Static files only |
| Backend (DB, auth, realtime) | **Supabase free tier** | Pauses after ~7 idle days, which `keepalive.yml` prevents |
| Android app | Built by GitHub Actions (`mobile.yml`) and downloaded from Releases | Free; Google Play costs a one-time $25 |
| Fully self-hosted backend | Supabase via Docker on any always-on machine (old laptop, Raspberry Pi 5, a free cloud VM) | `docker compose` setup: https://supabase.com/docs/guides/self-hosting/docker |

## Fork and deploy (about 15 minutes)
1. **Fork** this repository on GitHub.
2. Create a free project at https://supabase.com, open **SQL Editor**, and run every file in
   `supabase/migrations/` in filename order.
3. **Authentication → Sign In / Providers:** enable **Anonymous sign-ins**.
   **URL Configuration:** set the Site URL to `https://<you>.github.io/<repo>/`.
4. Edit `.env.production` in your fork: set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the publishable
   key, which is designed to be public) and `VITE_ANDROID_APK_URL` (replace the owner and repo names).
5. **Settings → Pages → Source: GitHub Actions.** Push to `main` and your site goes live.
6. **Actions tab:** enable workflows on the fork. `keepalive.yml` keeps your backend awake, and `mobile.yml`
   builds your own Android APK.

## If the backend gets paused
The app shows a "server is sleeping" screen. Open the Supabase dashboard, select the project and click
**Restore project** (free, takes about 2 minutes). Paused projects can be restored for 90 days.

## Moving to your own server later
Run Supabase with Docker, apply `supabase/migrations`, and point `.env.production` at your server's URL.
The app needs no code changes.
