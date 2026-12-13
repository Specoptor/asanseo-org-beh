# AsanSEO: 5-minute demo script

**Live link:** https://asanseo-org-beh.vercel.app/

## Before you present (5 minutes)

- [ ] Open the live link in a fresh browser window. If a previous session shows up, click **Start over** (top right).
- [ ] Zoom the browser to 125% so the back row can read it.
- [ ] Have the GitHub repository open in a second tab (README with the screenshots).
- [ ] Backup: the screenshots in the README show every step. If the Wi-Fi dies, present from them.
- [ ] Turn off notifications.

## Script

### 1. The problem (45 seconds)

> "Most of us in this class just built a site or an app. The hard part comes next: getting anyone to find it. A brand-new site gets almost no traffic from Google. SEO tools cost over a hundred dollars a month, they're full of jargon, and almost none of them help you write in Urdu. So most student projects just never get found."

### 2. The solution, live (2½ minutes)

1. **Step 1: project details.** Click **Try it with a sample startup** (or **Load example** in step 1).
   > "This is StudySprint, a study planner app built by two students in Lahore. The founders type what it does and the phrases their first users would search for, like 'study planner app'."
2. Click **Build my content plan**.
   > "AsanSEO groups those keywords into topics. Each topic has one big *pillar* guide and smaller supporting articles, labelled by what the searcher wants: to learn, to compare or to buy. That's the same strategy SEO agencies charge for."
3. Click **Write article** on the first pillar.
   > "One click writes the full article. Below it is an SEO score out of 100, from 10 checks, each explained in plain language, plus a preview of how it will look on Google."
4. Point at a highlighted `[add your pricing details]` placeholder.
   > "Notice the AI does **not** make up prices, reviews or phone numbers. It leaves highlighted placeholders, and the checklist reminds you to fill them in. That's on purpose: invented facts are the biggest risk with AI writing."
5. Click **Publish to website ↓**, choose WordPress, type any address, click **Copy & open WordPress**.
   > "Last step: it copies the article and opens your website's editor, so you just paste and publish. It never asks for your website password."
6. Scroll up to step 1, change **Article language** to **اردو (Urdu)**, then **Build my content plan** → **Write article**.
   > "And the same thing in Urdu, laid out right to left in a proper Nastaliq font. Notice the keywords stay in English, because that's how many people in Pakistan actually type them into Google."

### 3. How we built it with Claude Code (1 minute)

> "We built this with Claude Code, an AI coding agent. It wrote the Next.js app, the prompts and 28 automated tests, then tested the app itself in a real browser on desktop and phone sizes, found bugs like Urdu text rendering backwards, and fixed them. Our job was deciding what to build, reviewing it, and handling accounts like GitHub and Vercel."

Show the README section **How we used Claude Code** if there is time.

### 4. Limitations and next steps (30 seconds)

> "It doesn't have real search-volume data yet; that needs paid data providers. Publishing is copy-and-paste, not fully automatic. Next we'd add one-click WordPress publishing and Google Search Console, to show how many people actually found each article."

## Likely questions

| Question | Answer |
|---|---|
| Is the AI live right now? | The public demo runs in **demo mode** with sample output, so it's free and can't break on stage. With an API key it calls Claude for real; one article costs roughly 5 to 15 US cents. |
| How do you stop the AI making things up? | The prompt forbids invented facts and requires placeholders instead, and an SEO check flags any placeholder that hasn't been filled in. |
| Why is the output always valid? | We use Claude's **structured outputs**: the response must match a schema (title, meta description, slug, article), and it's validated again on our server. |
| Is it safe to put online? | The API key never reaches the browser. Inputs are size-limited, each visitor gets 20 AI requests per hour, and AI text is escaped before it's shown, so it can't inject code. |
| How is the SEO score calculated? | 10 rules (title and description length, keyword in title, intro and a subheading, structure, no extra H1, length, clean slug, placeholders filled). A pass counts 1, a warning ½. |
| What was hardest? | Urdu: mixing English keywords inside right-to-left Urdu text without the layout breaking. |
| What did Claude Code get wrong? | It can't create accounts or repositories on its own, and its first Urdu version forced right-to-left on English text; its own browser test caught that, and it fixed it. |
