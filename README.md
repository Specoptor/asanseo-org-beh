# AsanSEO

**SEO made *asan* (easy) for small businesses.** Paste the keywords your customers search for, and AsanSEO turns them into a content plan and ready-to-post blog articles, in **English or Urdu**, with a built-in SEO checklist that explains every result in plain language.

> University project built with [Claude Code](https://claude.com/claude-code). Inspired by commercial AI content tools such as Cruise Control SEO, Ahrefs and Semrush. All code in this repository is original.

## The problem

Small businesses in Pakistan (bakeries, salons, tutors, clinics, online shops) know they need to show up on Google, but:

- SEO tools cost **$100+ per month** and are built for marketing agencies.
- Reports are full of jargon ("SERP", "search intent", "SEO meta tags") with no guidance on what to do next.
- Almost nothing helps them write content in **Urdu**, the language many of their customers search in.

## The solution

AsanSEO walks a business owner through three steps:

1. **Tell us about your business.** Name, what you do, who your customers are, and a list of keywords.
2. **Get a content plan.** The AI groups the keywords into topics. Each topic has one *pillar* guide plus shorter *supporting* articles, tagged with search intent (learn / compare / buy) and funnel stage.
3. **Write an article.** One click produces an 800–1,100 word article with a meta title, meta description and URL slug. AsanSEO then:
   - scores it out of 100 with **10 explainable SEO checks** (title and description length, keyword placement, structure, length, slug, unfilled placeholders),
   - shows a **Google search preview**,
   - lets you **copy or download it as Markdown**.
4. **Publish it to your website.** Pick WordPress, Shopify or another platform and enter your site address. AsanSEO copies the article as formatted HTML and opens your site's "new post" editor in a new tab (on WordPress the title is already filled in). Paste, fill in the placeholders, publish. The SEO title, description and slug each have a copy button for your SEO fields. AsanSEO never asks for your website password and never connects to your site.

**No made-up facts:** the AI is instructed never to invent prices, reviews, phone numbers or statistics. Instead it leaves highlighted placeholders like `[add your delivery areas]`, and the SEO checklist reminds you to fill them in.

**Demo mode:** with no API key configured, the app serves realistic sample output. You can present and test it at zero cost.

## Screenshots

| 1. Business & keywords | 2. Content plan | 3. Article + SEO score |
|---|---|---|
| ![Step 1](docs/step-1.png) | ![Step 2](docs/step-2.png) | ![Step 3](docs/step-3.png) |

_Screenshots taken in demo mode._

## Tech stack

| Part | Technology |
|---|---|
| Web app | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript, Tailwind CSS 4 |
| AI | [Claude API](https://platform.claude.com) via the official `@anthropic-ai/sdk`, with **structured outputs** (Zod schemas) so responses are always valid JSON |
| Urdu support | Noto Nastaliq Urdu font, automatic right-to-left layout |
| Tests | Vitest (18 unit tests: SEO checks, keyword parsing, safe Markdown rendering) |
| Hosting | Vercel (free tier) |

### How it works

```
Browser (React)  ──POST /api/topic-map──▶  Next.js route  ──▶  Claude (structured JSON: topics → articles)
                 ──POST /api/article────▶  Next.js route  ──▶  Claude (structured JSON: article + meta)
                 ◀── article ── SEO checks run in the browser (src/lib/seo-checks.ts)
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
    demo-data.ts             sample output for demo mode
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

_Fill this in with your own experience for the presentation. Ideas:_

- Researching the problem and comparing existing SEO tools.
- Planning the scope (what to build in one week, what to leave out).
- Generating the Next.js project, API routes, prompts, UI components and tests.
- Debugging: lint errors, right-to-left layout for Urdu, the React hydration pattern for saved sessions.
- Testing the app end to end in a headless browser (desktop and mobile).

## Limitations and future work

- No real search volume or ranking data. That needs paid data providers (Google Ads Keyword Planner, DataForSEO).
- Publishing is copy-and-paste into your site's editor. Next step: fully automatic publishing to WordPress (Application Passwords) and Shopify (Admin API), which needs secure storage of site credentials.
- No accounts or saved history. The last session is kept in the browser only.
- Google Search Console integration to show clicks and impressions per article.
- More languages (Punjabi, Sindhi, Roman Urdu).

## License

For educational use as part of a university project.
