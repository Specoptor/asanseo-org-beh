import { demoArticleUrdu, demoTopicMapUrdu } from "./demo-data-ur";
import type { Article, ArticleIdea, Business, Language, TopicMap } from "./schemas";

/**
 * Sample output used when no ANTHROPIC_API_KEY is set, so the app can be
 * demoed (and graded) without spending money. The UI labels it "Demo mode".
 */
export const EXAMPLE_BUSINESS: Business = {
  name: "StudySprint",
  description:
    "A free web app that helps university students plan study sessions, track assignment deadlines and prepare for exams. Built by two students in Lahore.",
  audience: "University students in Pakistan, especially during exam season",
  language: "en",
};

export const EXAMPLE_KEYWORDS = [
  "study planner app",
  "free study planner for students",
  "how to make a study timetable",
  "assignment deadline tracker",
  "best study apps for students",
  "pomodoro timer online",
  "exam preparation tips",
  "study planner vs notion",
  "how to stop procrastinating",
  "group study app",
].join("\n");

/*
 * Topic names and title patterns are product-neutral, so a founder who tries
 * demo mode with their own keywords still gets a sensible-looking plan.
 */
export function demoTopicMap(keywords: string[], language: Language = "en"): TopicMap {
  if (language === "ur") return demoTopicMapUrdu(keywords);
  const k = (i: number) => keywords[i % Math.max(keywords.length, 1)] ?? "your product";
  const t = (i: number) => titleCase(k(i));
  return {
    topics: [
      {
        name: "Choosing the right tool",
        pillar: {
          title: `${t(0)}: The Complete Guide`,
          primaryKeyword: k(0),
          keywords: [k(0), k(1), k(4)],
          intent: "commercial",
          funnelStage: "consideration",
        },
        supporting: [
          {
            title: `${t(1)}: What to Look For Before You Sign Up`,
            primaryKeyword: k(1),
            keywords: [k(1)],
            intent: "commercial",
            funnelStage: "consideration",
          },
          {
            title: `${t(7)}: An Honest Comparison`,
            primaryKeyword: k(7),
            keywords: [k(7)],
            intent: "commercial",
            funnelStage: "consideration",
          },
        ],
      },
      {
        name: "How-to guides",
        pillar: {
          title: `${t(2)}: A Simple Step-by-Step Plan`,
          primaryKeyword: k(2),
          keywords: [k(2), k(5), k(8)],
          intent: "informational",
          funnelStage: "awareness",
        },
        supporting: [
          {
            title: `${t(8)}: Advice That Actually Works`,
            primaryKeyword: k(8),
            keywords: [k(8)],
            intent: "informational",
            funnelStage: "awareness",
          },
          {
            title: `${t(5)}: Common Questions, Answered`,
            primaryKeyword: k(5),
            keywords: [k(5)],
            intent: "informational",
            funnelStage: "awareness",
          },
        ],
      },
      {
        name: "Ready to try it",
        pillar: {
          title: `${t(3)}: Get Started in Five Minutes`,
          primaryKeyword: k(3),
          keywords: [k(3), k(6), k(9)],
          intent: "transactional",
          funnelStage: "decision",
        },
        supporting: [
          {
            title: `${t(6)}: Quick Tips for Busy People`,
            primaryKeyword: k(6),
            keywords: [k(6)],
            intent: "informational",
            funnelStage: "awareness",
          },
          {
            title: `${t(9)}: How to Get Started Today`,
            primaryKeyword: k(9),
            keywords: [k(9)],
            intent: "transactional",
            funnelStage: "decision",
          },
        ],
      },
    ],
  };
}

function titleCase(text: string): string {
  return text.replace(/\b\w/g, (c) => c.toUpperCase());
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60)
      .replace(/-+$/g, "") || "article"
  );
}

export function demoArticle(business: Business, idea: ArticleIdea): Article {
  if (business.language === "ur") return demoArticleUrdu(business, idea, slugify(idea.primaryKeyword));
  const kw = idea.primaryKeyword;
  const name = business.name;
  const markdown = `Looking for **${kw}** but not sure which option to trust? You're not alone. Every week people search for ${kw}, open ten tabs and end up more confused than when they started. This guide explains what actually matters, the questions to ask before you sign up, and how ${name} can help, in plain language and without the jargon.

## Why ${kw} matters more than you think

The right tool quietly saves you time every single day. The wrong one costs you weeks: you set it up, move your data in, then realise it doesn't fit how you work and start again. Most bad choices come from three things: picking whatever is most popular, rushing the decision, and not testing it on a real task first.

When you know what good looks like, you can ask better questions and spot the difference between a product built around your problem and one that just has a long feature list.

## What to look for in ${kw}

Before you decide, check these points:

- **It solves one problem well.** A focused tool you actually use beats a huge one you never open.
- **Clear pricing.** You should know what is free, what is paid and what happens when a trial ends. [add your pricing details]
- **Easy to start.** You should get value in your first session, without a long setup.
- **Real feedback from real users.** [add a real user quote]
- **Your data stays yours.** Check what is stored, and that you can export it or delete your account.

### A quick checklist before you sign up

1. Write down the one problem you want solved.
2. Shortlist two or three options and compare them side by side.
3. Try each one on the same real task for a few days.
4. Check how to export your data and how to cancel.

## Common mistakes to avoid

Many people choose the tool with the most features. More features usually means more setup and more to learn, and the extra buttons rarely get used. Another common mistake is switching tools every week: each switch costs time, and no system works if you never stick with it long enough.

Finally, don't ignore the small print. Free plans often have limits on projects, storage or users. Knowing them early avoids surprises.

## How ${name} makes ${kw} easy

${name} keeps things simple. ${business.description} You can start in a few minutes, and the basics are easy to learn on the first day.

- Try it here: [add your website link]
- What the free plan includes: [add your free plan details]
- Questions or feedback: [add your support email]

Because ${name} is built by a small team, you talk directly to the people who make it. Feedback goes straight into the next update.

## Frequently asked questions

### Is it free to try?

Yes, you can start without paying. [add your free plan details]

### Do I need to install anything?

Tell people exactly how they get started: [add how people get started, for example "it runs in your browser"].

### What if it doesn't fit my needs?

Tell us what's missing. We will answer honestly about what the product can and cannot do today.

## Ready to get started?

If you're searching for ${kw}, ${name} is a simple place to start. Try it at [add your website link] and tell us what you think at [add your support email]. Early users shape what we build next, and we read every message.`;

  return {
    title: idea.title,
    metaTitle: `${titleCase(kw)} | ${name}`.slice(0, 60),
    metaDescription:
      `Looking for ${kw}? Learn what to check, mistakes to avoid and how ${name} makes it easy. Simple tips and honest advice.`.slice(
        0,
        160,
      ),
    slug: slugify(kw),
    markdown,
  };
}
