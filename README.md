# AsanSEO

**SEO made *asan* (easy) for first-time founders.** You shipped your site or app; now people need to find it. Paste the keywords your first users would search for, and AsanSEO turns them into a content plan and ready-to-post blog articles, in **English or Urdu**, with a built-in SEO checklist that explains every result in plain language.

**Live demo:** https://asanseo-org-beh.vercel.app/ (runs in demo mode: click **Load example**, then follow the steps)

> University project built with [Claude Code](https://claude.com/claude-code). Inspired by commercial AI content tools such as Cruise Control SEO, Ahrefs and Semrush. All code in this repository is original.

**Presenting this project?** See the [5-minute demo script](docs/DEMO-SCRIPT.md).

## The problem

Students and first-time founders can now build and launch a site or app in a weekend, often with AI coding tools like Claude Code. Then nobody finds it:

- A brand-new site with no content gets almost no traffic from Google.
- SEO tools cost **$100+ per month** and are built for marketing agencies, not a student with a side project.
- Reports are full of jargon ("SERP", "search intent", "SEO meta tags") with no guidance on what to write next.
- Almost nothing helps them write content in **Urdu**, the language many of their users in Pakistan search in.

## The solution

AsanSEO walks a founder through four steps:

1. **Tell us about your project.** Name, what it does, who it's for, and a list of keywords.
2. **Get a content plan.** The AI groups the keywords into topics. Each topic has one *pillar* guide plus shorter *supporting* articles, tagged with search intent (learn / compare / buy) and funnel stage.
3. **Write an article.** One click produces an 800–1,100 word article with a meta title, meta description and URL slug. AsanSEO then:
   - scores it out of 100 with **10 explainable SEO checks** (title and description length, keyword placement, structure, length, slug, unfilled placeholders),
   - shows a **Google search preview**,
   - lets you **copy or download it as Markdown**.
4. **Publish it to your website.** Pick WordPress, Shopify or another platform and enter your site address. AsanSEO copies the article as formatted HTML and opens your site's "new post" editor in a new tab (on WordPress the title is already filled in). Paste, fill in the placeholders, publish. The SEO title, description and slug each have a copy button for your SEO fields. AsanSEO never asks for your website password and never connects to your site.

**No made-up facts:** the AI is instructed never to invent prices, reviews, phone numbers or statistics. Instead it leaves highlighted placeholders like `[add your pricing details]`, and the SEO checklist reminds you to fill them in.

**Demo mode:** with no API key configured, the app serves realistic sample output in **English and Urdu**. You can present and test it at zero cost, and it can't fail on stage because of the network or an API outage.

## Screenshots

![AsanSEO home: a search for "study planner app for students" where a new startup's article climbs to the #1 result](docs/hero.png)

| 1. Project & keywords | 2. Content plan | 3. Article + SEO score |
|---|---|---|
| ![Step 1](docs/step-1.png) | ![Step 2](docs/step-2.png) | ![Step 3](docs/step-3.png) |

| 4. Publish to your website | Urdu output (right to left) |
|---|---|
| ![Step 4](docs/step-4.png) | ![Urdu](docs/urdu.png) |

_Screenshots taken in demo mode._

## Design

The look is built for its audience: students and first-time founders on launch day. Bright, playful and confident, like a launch party.

- **Colours:** electric violet, hot pink, sunny yellow and mint, outlined in deep ink. Bold "pop" cards with thick outlines and hard offset shadows, checked for readable contrast (dark text on pink and yellow).
- **Home page:** a violet launch block with floating stickers (a rocket, a "#1" star burst, a "10 SEO checks" badge, sparkles), two crossing strips of tape with example searches scrolling in opposite directions, a features showcase where each feature has a small preview, and a four-step "how it works".
- **Pictures:** every illustration is original and drawn in code (SVG), so there are no stock photos and nothing to license.
- **Type:** Bricolage Grotesque for headings, Instrument Sans for text, Caveat for the handwritten note, and Noto Nastaliq for Urdu.
- **Motion with a purpose:** the home page acts out the promise (a search is typed and a brand-new site climbs from #4 to #1). Loading scenes show what's happening, and the SEO score counts up with confetti for a high score. Everyone who turns on "reduce motion" on their device gets the finished state with no animation.

## Tech stack

| Part | Technology |
|---|---|
| Web app | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript, Tailwind CSS 4 |
| AI | [Claude API](https://platform.claude.com) via the official `@anthropic-ai/sdk`, with **structured outputs** (Zod schemas) so responses are always valid JSON |
| Urdu support | Noto Nastaliq Urdu font, automatic right-to-left layout |
| Tests | Vitest (28 unit tests: SEO checks, keyword parsing, safe HTML rendering, publishing links, English and Urdu demo output) plus end-to-end browser tests with Playwright |
| Hosting | Vercel (free tier) |

### How it works

```mermaid
flowchart LR
  U[Founder] -->|keywords| B[Browser: React UI]
  B -->|POST /api/topic-map| T[Next.js API route]
  B -->|POST /api/article| A[Next.js API route]
  T -->|validated prompt| C[(Claude API: structured JSON)]
  A -->|validated prompt| C
  T -. no API key .-> D[Demo data: English / Urdu]
  A -. no API key .-> D
  B --> S[SEO checks + score, in the browser]
  B -->|copy HTML + open editor| W[Your WordPress / Shopify site]
```

- The API key stays on the server. The browser never sees it.
- Inputs are validated with Zod and capped (60 keywords, 400-character fields).
- A simple per-visitor rate limit (20 AI requests per hour) protects the API bill.
- AI output is HTML-escaped before rendering, so it can never inject scripts.

### Project structure

```
src/
  app/
    page.tsx                 home page
    api/topic-map/route.ts   keywords → content plan
    api/article/route.ts     article idea → full article
  components/                the three steps of the UI
  lib/
    llm.ts                   all Claude calls and prompts
    schemas.ts               Zod schemas shared by the API and the UI
    seo-checks.ts            the 10 SEO rules and the score
    markdown.ts              small, safe Markdown renderer
    publish.ts               "publish to your website" links and HTML
    demo-data.ts             sample output for demo mode (English)
    demo-data-ur.ts          sample output for demo mode (Urdu)
    rate-limit.ts            per-visitor request limit
```

## Run it locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional: add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Other commands:

```bash
npm test            # unit tests
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build
```

## Deploy (free) on Vercel

1. Push this repository to your GitHub account.
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import the repository. Keep the default settings.
3. Optional, for real AI output: in **Project → Settings → Environment Variables**, add `ANTHROPIC_API_KEY`, then redeploy.
   - Create the key at [console.anthropic.com](https://console.anthropic.com) and **set a monthly spend limit** there (for example $5).
   - Each article costs roughly US$0.05–0.15 with the default model (Claude Opus 5.5). For a cheaper option, set `ANTHROPIC_MODEL=claude-haiku-5-5`.
4. Without a key, the deployed site runs in demo mode.

## How we used Claude Code

Claude Code (Anthropic's AI coding agent, running in the terminal) did most of the engineering. Our job was to decide **what** to build, review its work and make the calls it couldn't make for us.

| Stage | What Claude Code did | What we did |
|---|---|---|
| Research | Studied how commercial AI content tools work (topic maps, search intent, funnel stages, SEO checks) and proposed a scope that fits one week | Chose the problem (first-time founders, Urdu) and approved the scope |
| Build | Created the Next.js project, API routes, Claude prompts with structured outputs, the UI, the SEO rules and the Urdu layout | Reviewed screens and asked for changes, e.g. the "publish to website" button |
| Testing | Wrote 28 unit tests, then drove the app in a headless browser on desktop and phone sizes, locally and on the live site, and read the screenshots | Checked the results and the demo flow |
| Debugging | Found and fixed real bugs (below) | Reported what looked wrong |
| Shipping | Committed the code, pushed it to GitHub and checked the Vercel build and runtime logs | Created the GitHub repository and the Vercel project (Claude Code's access didn't allow creating them) |

Bugs Claude Code found and fixed along the way:

- **Urdu layout garbled English text.** Picking Urdu forced right-to-left on English sentences ("?Fondant"). Fixed by choosing direction and font from the actual script of the text.
- **React lint error** (`set-state-in-effect`) when restoring the saved session. Rewritten with `useSyncExternalStore`.
- **Page scrolled sideways** after adding the publish panel: single-line truncated text inside CSS grid widened the whole layout. Fixed with `min-width: 0`.
- **Dependency conflict** installing the test runner (needed a newer `@types/node`).

What we learned: Claude Code is fast at building and very good at checking its own work when it can run tests and a real browser. It still needs a human for product decisions, accounts and permissions, and for judging whether the result actually solves the problem.

## Project checklist

| Requirement | Evidence |
|---|---|
| Built with Claude Code | See [How we used Claude Code](#how-we-used-claude-code) and the commit history |
| Solves a real problem | Affordable, jargon-free SEO content in English **and Urdu** for first-time founders ([The problem](#the-problem)) |
| Code on GitHub | This repository |
| Deployed and usable | https://asanseo-org-beh.vercel.app/ (Vercel, redeploys on every push to `main`) |
| Tested | `npm test` (28 unit tests), lint, type-check and production build all pass; full flow checked in a real browser on desktop and mobile |
| Safe and responsible | API key server-side only, input limits, rate limit, escaped AI output, no invented facts (placeholders instead), never asks for website passwords |

## Limitations and future work

- No real search volume or ranking data. That needs paid data providers (Google Ads Keyword Planner, DataForSEO).
- Publishing is copy-and-paste into your site's editor. Next step: fully automatic publishing to WordPress (Application Passwords) and Shopify (Admin API), which needs secure storage of site credentials.
- No accounts or saved history. The last session is kept in the browser only.
- Google Search Console integration to show clicks and impressions per article.
- More languages (Punjabi, Sindhi, Roman Urdu).

## License

For educational use as part of a university project.
