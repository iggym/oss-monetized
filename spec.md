**SUBSTRATE** is a single-file, zero-build animated interactive web application unifying all five OSS intelligence, comparison, sandbox, and edge-utility tools into one freemium workbench on Cloudflare Pages, Workers, D1/KV, and BYOK Gemini/Groq inference.

---

### Part 1: App Specification

#### 1. Architecture & Stack Constraints

* **Frontend:** Single-file `public/index.html` (vanilla HTML5, CSS3, ES6+ JS). Zero build step, zero npm/React/Vue/Vite/Tailwind.
* **Animations & 3D (CDN Only):**
* **Three.js:** Interactive 3D wireframe node-graph hero & repo-dependency topology canvas.
* **GSAP + ScrollTrigger:** Module transitions, glassmorphic drawer choreography, kinetic metric counters.
* **Anime.js:** SVG bus-factor radar arcs, license-trap warning pulses, live packet-trace timelines.
* **Theatre.js (Core CDN):** Keyframed intro sequence & interactive playback scrubber for architecture diffs.


* **Visual System:** Void Black (`#000000`) canvas, International Orange (`#FF4F00`) primary accents, charcoal glass panels (`rgba(18,18,18,0.72)` + `backdrop-filter: blur(16px)`), `1px solid rgba(255,255,255,0.1)` hairlines, `Bebas Neue` display headers, `IBM Plex Mono` data/code telemetry.
* **Compute & Data:** Cloudflare Workers (`worker.js`) for GitHub API proxy, AI routing, webhook relay, and form ingestion; Cloudflare D1 (SQLite) for directory index & relay logs; Cloudflare KV for cached repo audits; Supabase Auth (optional Pro sync) + Cloudflare Turnstile (abuse protection).
* **AI Inference Chain:** Client-side BYOK API Key Vault (`localStorage`) + Worker fallback chain: **Google Gemini Free Tier** (primary) → **Groq Free Tier** (secondary) → **Cloudflare Workers AI** (tertiary).
* **Monetization & Analytics:** **Stripe Payment Links** with client-side URL param unlock (`?pro=unlocked`) persisted in `localStorage`; **Cloudflare Web Analytics** + **GoatCounter**.

#### 2. Unified 5-Module Workspace

1. **Stewardship & Bus-Factor Radar**
* *Input:* Single GitHub repo URL (Free) or full `package.json` / `Cargo.toml` paste (Pro).
* *Output:* Animated SVG Stewardship Score (0–100), maintainer Gini concentration, commit decay curve, issue velocity, and automated **License Trap Detector** (flags SSPL/BSL/ELv2 source-available vs. true permissive MIT/Apache-2.0/BSD).


2. **Under-the-Hood Architecture Comparator**
* *Input:* 2 competing GitHub repos (Free) or up to 5 repos + private repo token (Pro).
* *Output:* Side-by-side matrix comparing inferred state machines, dependency weight, 5-minute local-run friction score, and one-click export of an agent-ready `llms.txt` architectural brief (JSZip CDN for multi-file Pro bundle).


3. **Zero-Ops Edge Utility (Open-Core Webhook & Uptime Relay)**
* *Input:* Generate live Worker endpoint (`/relay/:id`) to capture, inspect, and replay HTTP webhooks/cron pings in real time.
* *Output:* Live packet-stream UI, 24h ephemeral logs (Free) vs. 30-day D1 persistence + Slack/Discord webhook alerts (Pro), plus a **"1-Click Export MIT Self-Host Bundle"** button downloading the exact Worker + HTML code.


4. **5-Minute Empirical Sandbox Builder**
* *Input:* Paste any OpenAPI/JSON endpoint spec + sample payload.
* *Output:* Live interactive API playground preview + copyable zero-dependency `<script>` embed tag routed through the Turnstile-protected Worker proxy. Branded badge (Free) vs. white-label + saved presets (Pro).


5. **Verified Permissive-OSS Directory**
* *Input:* Filter by SaaS category replaced, language, and live commit-health rank.
* *Output:* Curated, Cron-refreshed catalog of strictly permissive OSS alternatives with 1-click 5-minute `docker`/`curl` local setup commands, plus a ~10-line Worker route for paid B2B sponsor slot submissions (`$299/mo` Stripe Payment Link).



#### 3. Freemium Gate Matrix

| Feature | Free Tier (Zero-Friction) | Pro Unlock (Stripe Payment Link + `localStorage`) |
| --- | --- | --- |
| **Bus-Factor Radar** | 1 public repo/scan | Batch `package.json` / `Cargo.toml` audits + JSON/MD export |
| **Arch Comparator** | 2 repos side-by-side | Up to 5 repos + `llms.txt` ZIP bundle |
| **Edge Relay** | 24h ephemeral log buffer | Persistent D1 logs + custom webhook alerts |
| **Sandbox Embed** | "Powered by SUBSTRATE" badge | White-label embed + custom CSS themes |
| **AI Inference** | Built-in free-tier demo quota | Unlimited client-side BYOK (Gemini/Groq) |

---

### Part 2: Arena-AI Agents Master Prompt

Copy and paste directly into the Arena-AI agents interface:

```markdown
# ROLE & OBJECTIVE
Act as a Principal Full-Stack Systems Architect and Creative Technologist. Build **SUBSTRATE**, a complete, production-ready, freemium animated interactive web application for empirical open-source software evaluation, comparison, edge relaying, and sandbox embedding.

# STRICT STACK & NEGATIVE CONSTRAINTS
- **Frontend:** Single-file `public/index.html` using ONLY vanilla HTML5, CSS3, and ES6+ JavaScript.
- **ZERO BUILD SYSTEMS:** Do NOT use React, Vue, Svelte, TypeScript, Tailwind CSS, Vite, Webpack, or npm packages for the frontend.
- **CDN Libraries Allowed:** GSAP (with ScrollTrigger), Three.js, Anime.js, Theatre.js core, JSZip (for ZIP exports), Google Fonts (`Bebas Neue`, `IBM Plex Mono`).
- **Backend/Edge:** Single `worker.js` (Cloudflare Workers) + `schema.sql` (Cloudflare D1) + `wrangler.toml`.
- **Forbidden Services:** Do NOT use Cloudflare R2, Lemon Squeezy, Resend, SendGrid, Postmark, or Formspree.
- **Monetization:** Client-side Stripe Payment Link unlock (`?pro=unlocked` URL param persisted in `localStorage` under `substrate_pro_v1`) with a built-in "Demo Pro Unlock" toggle for testing.
- **AI Inference Chain:** Implement a client-side BYOK API Key Vault (`localStorage`) + Worker failover chain: Google Gemini Free API (`gemini-2.5-flash`) -> Groq Free API (`llama-3.3-70b-versatile`) -> Cloudflare Workers AI (`@cf/meta/llama-3.1-8b-instruct`). Include deterministic client-side mock/fallback data so every module works instantaneously offline or without API keys.

# AESTHETIC & MOTION DESIGN
- **Theme:** Industrial hardware meets Swiss-editorial telemetry.
  - Background: `#000000` (Void Black)
  - Primary Accent: `#FF4F00` (International Orange)
  - Surface: Glassmorphic panels (`rgba(16,16,16,0.75)`, `backdrop-filter: blur(16px)`, `1px solid rgba(255,255,255,0.1)`)
  - Typography: `Bebas Neue` for display headers, `IBM Plex Mono` for all telemetry, tables, and code.
- **Animated Interactivity:**
  1. **Three.js Background Canvas:** Interactive, mouse-reactive 3D wireframe node-graph visualizing open-source dependency gravity in `#FF4F00` and `#333333`.
  2. **GSAP:** Staggered panel reveals, smooth tab switching across the 5 modules, animated numeric telemetry counters.
  3. **Anime.js:** Animated SVG radial bus-factor gauge, pulsing license-trap alert badges, live webhook packet-flow timeline.
  4. **Theatre.js:** Keyframed hero reveal sequence on initial load with a subtle scrubbable telemetry bar.

# REQUIRED MODULES (ALL 5 IN ONE UNIFIED SPA)
Build a persistent left/top command rail switching seamlessly between these 5 interactive views:

1. **RADAR (Stewardship & Bus-Factor Auditor)**
   - Input for GitHub `owner/repo` URL + Pro-gated tab for pasting raw `package.json`.
   - Fetches live GitHub REST API metadata (stars, license, recent commits, contributor distribution, open issues) via `worker.js` (with instant client-side fallback for rate limits).
   - Renders animated SVG Bus-Factor Gauge, License Trap badge (`PERMISSIVE` vs `SOURCE-AVAILABLE TRAP` vs `PROPRIETARY`), Commit Decay sparkline, and AI-synthesized Stewardship Verdict.

2. **COMPARE (Under-the-Hood Architecture Comparator)**
   - Input 2 GitHub repos (Free) or up to 5 repos (Pro-gated).
   - Displays a scannable side-by-side matrix: License Model, State Machine Complexity, Dependency Weight, 5-Min Local Run Score, and AI Agent Readability.
   - One-click **"Generate `llms.txt` Brief"** button with live preview modal, copy button, and JSZip Pro export.

3. **RELAY (Open-Core Zero-Ops Edge Utility)**
   - Interactive live Webhook Debugger & HTTP Relay workbench.
   - Generates a unique endpoint URL (`/api/relay/:id`), includes a "Fire Test Webhook" simulator button, displays real-time animated packet inspection (headers, JSON body, latency ms).
   - Includes a prominent **"Export MIT Self-Host Bundle (.zip)"** button that packages the standalone Worker + HTML relay code using JSZip.

4. **SANDBOX (5-Minute Empirical Playground Builder)**
   - Interactive form to configure an endpoint URL, HTTP method, headers, and JSON body.
   - Live split-screen: left side configures the sandbox; right side renders the live interactive playground + generates a zero-dependency `<script>` embed snippet (with "Powered by SUBSTRATE" badge on Free, white-label toggle on Pro).

5. **DIRECTORY (Verified Permissive-OSS Catalog)**
   - Pre-populated with 12 high-signal permissive-licensed (MIT/Apache-2.0/BSD) alternatives to expensive SaaS tools (e.g., PostHog, Plausible, PocketBase, Coolify, n8n/Windmill equivalents—strictly verifying permissive vs source-available badges).
   - Instant search, category filter pills, live health score bars, 1-click copyable 5-minute `docker`/`curl` run commands, and a "Submit / Sponsor Listing ($299/mo)" drawer wired to a 10-line Worker API route.

# GLOBAL HEADER & DRAWERS
- Top bar: Brand mark `SUBSTRATE // OSS`, live AI provider status pill (`GEMINI` / `GROQ` / `EDGE` / `LOCAL`), **BYOK Vault** modal button (store Gemini & Groq keys in `localStorage`), and **PRO UNLOCK** modal button (Stripe Payment Link + `?pro=unlocked` listener).

# DELIVERABLES
Output complete, copy-paste-ready code for all 4 files with zero placeholders or `// TODO` stubs:
1. `public/index.html` (complete single-file app with embedded CSS, JS, Three.js, GSAP, Anime.js, Theatre.js, and JSZip)
2. `worker.js` (Cloudflare Worker handling `/api/github`, `/api/ai` failover chain, `/api/relay/:id` D1/KV storage, `/api/submit`, and CORS + Turnstile verification)
3. `schema.sql` (Cloudflare D1 tables for `relay_events`, `directory_repos`, and `sponsor_leads`)
4. `wrangler.toml` (ready for `wrangler deploy` and Cloudflare Pages deployment)

# VERIFICATION CHECKLIST (RUN BEFORE FINALIZING)
- Verify `public/index.html` opens directly in any browser with zero console errors and zero build steps.
- Verify all 5 modules are fully interactive even without entering API keys (graceful fallback data).
- Verify `?pro=unlocked` unlocks Pro gates and persists across reloads.
- Verify responsive layout works cleanly on desktop, iPad, and mobile viewports.

```
