# Track 16 — B2B 48-Hour AI Workflow & MCP Integration Sprint Studio

Deploy-ready bilingual (`EN / 中文`) agency portfolio, interactive ROI & fixed-fee scope calculator, automated Playwright verification suite, and full outreach + SOW + 50/50 invoice kit.

## Contents

- `site/index.html` — Zero-dependency static responsive dark-mode portfolio + live ROI & Fixed-Fee Quote Generator with 1-click brief copy and full EN/CN language & currency (`$` / `¥`) toggle.
- `test/verify_site.mjs` — Headless Chrome verification script (`playwright-core`) validating zero console/page/network errors, all 4 sprint packages, interactive slider & add-on ROI calculations, EN/CN switching, 1-click copy feedback, and desktop/mobile zero horizontal overflow.
- `OUTREACH_AND_CONTRACT_KIT.md` — 5 channel-specific outreach templates (Upwork, Reddit, V2EX, X/Twitter, LinkedIn) + 1-page bilingual SOW + 50/50 milestone invoice template.

## Local Verification

```bash
node test/verify_site.mjs
```

## 30-Second Static Deployment

Deploy `site/` directly to any static host with zero build step:

- **Cloudflare Pages:** `wrangler pages deploy site --project-name sprintforge-ai`
- **Vercel:** `vercel deploy site --prod`
- **GitHub Pages:** Push `site/index.html` to `gh-pages` branch or `/docs`.
