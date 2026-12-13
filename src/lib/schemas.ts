import { z } from "zod";

/** Limits that keep requests small (and the API bill tiny). */
export const LIMITS = {
  maxKeywords: 60,
  maxKeywordLength: 80,
  maxTextField: 400,
  maxTopics: 5,
  maxSupportingPerTopic: 4,
} as const;

export const LanguageSchema = z.enum(["en", "ur"]);
export type Language = z.infer<typeof LanguageSchema>;

/** What the user tells us about their business (step 1 form). */
export const BusinessSchema = z.object({
  name: z.string().trim().min(1, "Business name is required").max(LIMITS.maxTextField),
  description: z
    .string()
    .trim()
    .min(10, "Describe your business in at least a sentence")
    .max(LIMITS.maxTextField),
  audience: z.string().trim().max(LIMITS.maxTextField).default(""),
  language: LanguageSchema.default("en"),
});
export type Business = z.infer<typeof BusinessSchema>;

export const IntentSchema = z.enum(["informational", "commercial", "transactional", "navigational"]);
export const FunnelStageSchema = z.enum(["awareness", "consideration", "decision"]);

/** One article idea inside the topic map. */
export const ArticleIdeaSchema = z.object({
  title: z.string(),
  primaryKeyword: z.string(),
  keywords: z.array(z.string()),
  intent: IntentSchema,
  funnelStage: FunnelStageSchema,
});
export type ArticleIdea = z.infer<typeof ArticleIdeaSchema>;

/** Claude's output for step 2: keywords grouped into topics. */
export const TopicMapSchema = z.object({
  topics: z.array(
    z.object({
      name: z.string(),
      pillar: ArticleIdeaSchema,
      supporting: z.array(ArticleIdeaSchema),
    }),
  ),
});
export type TopicMap = z.infer<typeof TopicMapSchema>;

/** Claude's output for step 3: one finished article. */
export const ArticleSchema = z.object({
  title: z.string(),
  metaTitle: z.string(),
  metaDescription: z.string(),
  slug: z.string(),
  markdown: z.string(),
});
export type Article = z.infer<typeof ArticleSchema>;

/** Request bodies accepted by the API routes. */
export const TopicMapRequestSchema = z.object({
  business: BusinessSchema,
  keywords: z.string().max(LIMITS.maxKeywords * (LIMITS.maxKeywordLength + 2)),
});

export const ArticleRequestSchema = z.object({
  business: BusinessSchema,
  idea: z.object({
    title: z.string().trim().min(1).max(200),
    primaryKeyword: z.string().trim().min(1).max(LIMITS.maxKeywordLength),
    keywords: z.array(z.string().trim().max(LIMITS.maxKeywordLength)).max(20),
    intent: IntentSchema,
    funnelStage: FunnelStageSchema,
  }),
});

/** Split pasted text into a clean, de-duplicated keyword list. */
export function parseKeywords(raw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of raw.split(/[\n,;]+/)) {
    const keyword = part.trim().replace(/\s+/g, " ").slice(0, LIMITS.maxKeywordLength);
    const key = keyword.toLowerCase();
    if (keyword && !seen.has(key)) {
      seen.add(key);
      result.push(keyword);
    }
    if (result.length >= LIMITS.maxKeywords) break;
  }
  return result;
}

/** True when the text is written in Arabic/Urdu script (so it needs RTL layout and the Urdu font). */
export function isUrduScript(text: string): boolean {
  return /[؀-ۿ]/.test(text);
}
