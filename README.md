# SUBSTRATE

A completely free, static, zero-build OSS evaluation workbench. All features are available without an account, payment, or unlock. No Worker, D1, Turnstile, database, or server is needed. SQLite is unnecessary: the small amount of browser-local state uses localStorage instead.

## Run locally

Open `public/index.html` directly in a browser, or serve `public/` with any static file server, for example `python3 -m http.server --directory public 8000`. No package installation or build step is required. The interactive fallback works offline; fonts, animations, and ZIP exports use optional CDNs. GitHub data and optional AI require a network connection.

## Deploy to GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, with `main` and `/ (root)` as the source. This repository is already configured that way. The root `index.html` redirects visitors to `public/`; `.nojekyll` publishes the files without a build. The app works at either a root domain or a repository subpath, and the sandbox embed points to the adjacent `embed.js`. For a fork, update the directory's “Suggest a project” link in `public/index.html` to point to your repository's issue tracker. GitHub Pages requires a public repository on the free plan.

## Appearance

The workbench opens in light mode by default. Use the **Dark mode / Light mode** button in the header to switch; your choice is saved in localStorage on this device. The standalone sandbox embed uses the host browser’s light/dark system preference when it loads.

## How it works and limitations

Select **What is SUBSTRATE?** on the Radar home view or the **?** in the header for an introduction, a map of the modules, and a quick-start guide. The BYOK Vault links to the official Gemini and Groq key pages.

- **Radar and Compare:** Public GitHub data is fetched directly from GitHub's REST API in your browser. Requests are rate limited by GitHub; when unavailable, demo data is explicitly marked. The bus factor uses the first 30 contributor records. Unmeasured architecture fields are labeled, not invented.
- **AI:** An optional Gemini or Groq key may be stored unencrypted in localStorage. On a live audit, your browser sends the key and repository signals directly to the provider, trying Gemini then Groq. Provider CORS policy, network access, quotas and pricing apply; you are responsible for any provider costs. Without a key or when providers fail, a deterministic local verdict is used. Any script running on the origin can read keys; never use sensitive or shared keys and clear the vault when appropriate.
- **Relay:** GitHub Pages cannot receive incoming webhooks or run a server. This module is a **local packet simulator**, not a public endpoint or real HTTP relay. Up to 30 simulated packets are kept in localStorage and filtered to 24 hours on load or use; use **Clear packets** to remove them immediately. No external webhook is sent or received.
- **Sandbox:** Requests run directly from the visitor's browser and require the destination to allow CORS. Never include secrets in a published embed. The generated snippet references the static `embed.js` alongside the hosted app, including on GitHub Pages subpaths. White-labeling is free.
- **Directory:** License metadata was checked against GitHub on 2026-12-05, but upstream licenses and component-specific terms can change. Some projects are open-core; review the upstream terms and commands before use. Health bars are illustrative. Suggestions link to GitHub Issues rather than a paid listing service.

This is a free prototype, not a security or legal certification. Local browser storage is not a secure vault or a shared database. No external endpoint, alerting, persistence SLA, or server-side entitlement is provided.

## Optional smoke tests

The app itself has no dependencies. For development-only DOM tests, install `jsdom@24` outside the repository, then run `NODE_PATH=/path/to/node_modules node tests/browser-smoke.cjs` and `NODE_PATH=/path/to/node_modules node tests/embed-smoke.cjs`. The tests mock the network and checks the free features, local relay persistence, GitHub Pages subpath, and provider fallback.
