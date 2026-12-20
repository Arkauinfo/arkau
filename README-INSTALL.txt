1. Copy app/, components/ and lib/ into your repo root. If your repo uses a src/ folder, copy them into src/ instead (all imports are relative, so either works).
   This REPLACES app/page.tsx (the old homepage). Git keeps the old one in history.
2. Set NEXT_PUBLIC_SIGNUP_ENDPOINT to your existing Google Apps Script URL (.env.local, and as a build variable in Cloudflare).
3. Photo: uses public/images/background-photo.jpg.
4. Edit lib/products.ts for real products/photos. Ethos copy is draft text in app/ethos/page.tsx.
5. No new npm packages needed.
