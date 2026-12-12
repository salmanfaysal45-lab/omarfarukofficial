# Omar Faruk Bhuiya — DXN Ambassador Portfolio

One-page premium portfolio + admin panel, built exactly from the supplied
`omar_faruk_bhuiya_dxn_ambassador_digital_ecosystem.tsx` source (React + Vite + Tailwind CSS v4 + Firebase).

## Run locally
```bash
npm install
npm run dev
```

## Build / deploy (Netlify)
```bash
npm run build   # outputs dist/
```
`netlify.toml` is included: build command `npm run build`, publish `dist`, SPA redirect.
Connect the GitHub repo in Netlify (Add new site -> Import from Git) and every push auto-deploys.

## Admin panel & database (Firebase)
Admin route: open the site, click **Admin** (footer/nav) -> `/admin/login`.

Without Firebase config, admin edits, messages and meetings persist in the
browser's localStorage (single-browser only). For real database persistence
visible to all visitors:

1. Firebase Console (console.firebase.google.com) -> create/select a project.
2. Add a **Web app**, copy its config object.
3. Enable **Firestore Database** and **Authentication** (Anonymous + Email/Password).
   Create the admin user under Authentication -> Users (email + password) — that
   email/password is what the admin login accepts.
4. In Netlify: Site settings -> Environment variables -> add
   `VITE_FIREBASE_CONFIG` = the config as one-line JSON (see `.env.example`),
   optionally `VITE_APP_ID`. Redeploy.
5. Firestore rules must allow the app paths `artifacts/{appId}/public/data/**`
   for signed-in (anonymous) users to read, and writes for the admin/messages/meetings.
   Tighten rules before going public with real data.

Once the env var is set, admin changes save to Firestore and load for every visitor.
