# SUBSTRATE

A zero-build OSS evaluation workbench. Open `public/index.html` directly for a local demo, or deploy the included Worker and static assets together. No frontend package installation is required. CDN-hosted libraries and fonts are optional enhancements; ZIP downloads require JSZip to be reachable.

## Deploy

1. Install and authenticate Wrangler using Cloudflare's documentation. Create a D1 database named `substrate` with `wrangler d1 create substrate`.
2. Uncomment the `[[d1_databases]]` binding in `wrangler.toml` and replace its database ID with the ID returned by Cloudflare. Apply the schema with `wrangler d1 execute substrate --remote --file=schema.sql` (use `--local` for local development).
3. Create a Turnstile widget. Set `TURNSTILE_SITE_KEY` as a Worker variable and `TURNSTILE_SECRET` as a Worker secret (`wrangler secret put TURNSTILE_SECRET`). Both are required for sponsor submissions. If configured, complete the challenge in the BYOK Vault before an AI audit; a token is single-use. Without the secret, the AI route is not Turnstile protected: configure abuse controls and rate limits before exposing it publicly.
4. Set `STRIPE_PAYMENT_LINK` as a Worker variable to your own Stripe Payment Link. Configure its success redirect to your deployed origin with `?pro=unlocked`. Do not use a URL supplied by a third party without checking it.
5. Run `wrangler deploy`. Wrangler serves `public/` through the Worker assets binding, so the API, embed script and UI share an origin. For local development use `wrangler dev`; add `--local` when applying the schema. A separately hosted Pages site requires an equivalent same-origin API routing arrangement.

## Important operational boundaries

- Pro unlock is **client-side only**, including the URL parameter and demo toggle. It is trivially forgeable and does not verify payment. It is not suitable for authorizing paid services, quotas, or protecting private data.
- The relay URL is a bearer secret: anyone who has it can read or write its events. Treat it like a password. Avoid sensitive payloads; authorization and cookie headers are stripped. Stored events are queryable for 24 hours and expired events are deleted on the next write (not via a scheduled job). No delivery, rate limiting, persistence SLA, replay or alerting is provided.
- The live GitHub signals are bounded to the first 30 recent commits and contributors, and may be unavailable due to GitHub rate limits. Bus factor is estimated from that contributor sample. Demo values are explicitly marked. Architectural fields that cannot be measured are marked as such; they are not AI-generated facts.
- BYOK keys are stored unencrypted in localStorage and sent to the same-origin Worker and then to the relevant provider. This storage is accessible to scripts running on the origin. Do not use sensitive credentials or embed secrets. Without a provider, inference falls back to a local verdict.
- The sandbox sends requests directly from the visitor's browser, not through an unrestricted server proxy. The endpoint must permit CORS. A deployed Worker is needed to serve `embed.js` to external sites.
- Directory license metadata was checked against GitHub on 2026-12-05, but upstream licenses and component-specific terms can change. Some projects are open-core: review the upstream license, deployment instructions and scripts before using them. Health bars are illustrative. Sponsorship is an enquiry, not a payment flow.
- This is a functional prototype, not a production security or legal certification. Configure Cloudflare rate limits, monitoring, a data-retention policy, access controls and verified server-side entitlements before a production launch. Turnstile cannot protect arbitrary incoming third-party webhooks.
