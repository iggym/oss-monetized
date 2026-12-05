# SUBSTRATE specification

SUBSTRATE is a completely free, zero-build static OSS evaluation workbench designed for GitHub Pages. It has no paid tiers, payment integration, server, Worker, D1, Turnstile, or required database. Its frontend is vanilla HTML, CSS, and JavaScript; optional CDN libraries enhance animation and ZIP downloads.

## Appearance

Use a bright, soft green-and-slate visual system with rounded cards and controls. Light mode is the default; the header toggle switches between light and dark and persists the choice in localStorage. The standalone embed uses the browser system color preference when it loads.

## Modules

1. **Radar:** Audit public GitHub repositories and pasted package manifests, with direct GitHub REST calls and labeled local fallback data. Optional BYOK Gemini/Groq inference runs directly in the browser and falls back to a local verdict.
2. **Compare:** Compare up to five repositories and generate or export an `llms.txt` brief. Mark unmeasured signals honestly.
3. **Relay:** A local webhook packet simulator with browser-local, 24-hour, bounded storage. GitHub Pages cannot receive external webhooks or supply a live relay.
4. **Sandbox:** Configure and try browser-side API requests and generate a static script embed. White-labeling is available to everyone; destination CORS policies apply.
5. **Directory:** Search a curated catalog and suggest listings through GitHub Issues. No paid or sponsored listings.

Use localStorage only for small, browser-local preferences, simulated packets, and optional BYOK keys. Do not misrepresent it as secure key storage or a shared database. GitHub Pages serves the main branch from the repository root; the root page redirects to `public/`.
