import { demoArticleUrdu, demoTopicMapUrdu } from "./demo-data-ur";
import type { Article, ArticleIdea, Business, Language, TopicMap } from "./schemas";

/**
 * Sample output used when no ANTHROPIC_API_KEY is set, so the app can be
 * demoed (and graded) without spending money. The UI labels it "Demo mode".
 */
export const EXAMPLE_BUSINESS: Business = {
  name: "Meethi Bites Bakery",
  description:
    "A home-grown bakery in Karachi making custom birthday cakes, cupcakes and eggless desserts, with home delivery.",
  audience: "Families and offices in Karachi (DHA, Clifton, Gulshan)",
  language: "en",
};

export const EXAMPLE_KEYWORDS = [
  "birthday cake karachi",
  "custom cake order online",
  "eggless cake karachi",
  "cupcakes delivery karachi",
  "fondant cake price",
  "cake for office party",
  "best bakery in dha karachi",
  "how to choose a birthday cake",
  "eggless vs regular cake taste",
  "same day cake delivery",
].join("\n");

export function demoTopicMap(keywords: string[], language: Language = "en"): TopicMap {
  if (language === "ur") return demoTopicMapUrdu(keywords);
  const k = (i: number) => keywords[i % Math.max(keywords.length, 1)] ?? "custom cakes";
  return {
    topics: [
      {
        name: "Custom & birthday cakes",
        pillar: {
          title: `The Complete Guide to Ordering a ${titleCase(k(0))}`,
          primaryKeyword: k(0),
          keywords: [k(0), k(1), k(4)],
          intent: "commercial",
          funnelStage: "consideration",
        },
        supporting: [
          {
            title: `How to Choose the Perfect Birthday Cake (A Simple Checklist)`,
            primaryKeyword: k(7),
            keywords: [k(7)],
            intent: "informational",
            funnelStage: "awareness",
          },
          {
            title: `${titleCase(k(4))}: What Affects the Cost?`,
            primaryKeyword: k(4),
            keywords: [k(4)],
            intent: "commercial",
            funnelStage: "consideration",
          },
        ],
      },
      {
        name: "Eggless baking",
        pillar: {
          title: `${titleCase(k(2))}: Everything You Need to Know`,
          primaryKeyword: k(2),
          keywords: [k(2), k(8)],
          intent: "commercial",
          funnelStage: "consideration",
        },
        supporting: [
          {
            title: `Eggless vs Regular Cake: Can You Taste the Difference?`,
            primaryKeyword: k(8),
            keywords: [k(8)],
            intent: "informational",
            funnelStage: "awareness",
          },
        ],
      },
      {
        name: "Delivery & events",
        pillar: {
          title: `${titleCase(k(3))}: Fresh Treats at Your Door`,
          primaryKeyword: k(3),
          keywords: [k(3), k(9), k(5), k(6)],
          intent: "transactional",
          funnelStage: "decision",
        },
        supporting: [
          {
            title: `Planning a ${titleCase(k(5))}? Here's How Much to Order`,
            primaryKeyword: k(5),
            keywords: [k(5)],
            intent: "informational",
            funnelStage: "awareness",
          },
          {
            title: `Need a Cake Today? How ${titleCase(k(9))} Works`,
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
  const markdown = `Looking for **${kw}** but not sure where to start? You're not alone. Every week people search for ${kw} and end up comparing dozens of options, prices and promises. This guide explains what actually matters, the questions to ask before you pay, and how ${name} can help, in plain language and without the jargon.

## Why ${kw} matters more than you think

The right choice saves you time, money and stress. The wrong one means last-minute changes, disappointed guests or paying twice. Most problems come from three things: unclear expectations, rushed decisions and not checking the details before confirming.

When you understand what goes into a good result, you can ask better questions and spot the difference between a provider who cares and one who just wants a quick sale.

## What to look for in ${kw}

Before you decide, check these points:

- **Quality of ingredients and materials.** Ask what is used and why. A good provider explains this happily.
- **Clear pricing.** You should know the full cost up front, including delivery and any extras. [add your pricing details]
- **Real examples.** Look at photos of recent work, not stock images.
- **Reviews from real customers.** [add a real customer quote]
- **Timing.** Confirm how much notice is needed and what happens if plans change.

### A quick checklist before you order

1. Write down your date, budget and number of people.
2. Shortlist two or three options and compare them side by side.
3. Ask each one the same questions so the comparison is fair.
4. Confirm everything in writing (WhatsApp is fine).

## Common mistakes to avoid

Many people focus only on the lowest price. Cheap can work, but it often means cutting corners on freshness, design or delivery. Another common mistake is ordering too late: popular dates fill up quickly, especially around Eid, weddings and the end of the year.

Finally, don't assume everything is included. Toppers, special designs, dietary options and delivery charges are often extra. Asking early avoids surprises.

## How ${name} makes ${kw} easy

At ${name}, we keep things simple. ${business.description} We talk through what you need, suggest options that fit your budget and confirm every detail before we start.

- Friendly help over WhatsApp or phone: [add your contact number]
- Delivery to: [add your delivery areas]
- Typical notice needed: [add your lead time]

Because we are a small, local business, you deal directly with the people doing the work. That means fewer mix-ups and a result that matches what you pictured.

## Frequently asked questions

### How early should I place my order?

As early as you can. For most orders, [add your lead time] is ideal. For busy seasons, book earlier.

### Can I make changes after ordering?

Usually yes, as long as you let us know before work starts. Small changes are normally free.

### Do you offer options for special diets?

Ask us about your needs and we will tell you honestly what we can and cannot do.

## Ready to get started?

If you're searching for ${kw}, ${name} is happy to help. Send us a message with your date and idea, and we'll reply with options and a clear price. Contact us at [add your phone or WhatsApp] or visit [add your website or address]. Let's make your next occasion easy.`;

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
