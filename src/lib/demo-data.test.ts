import { describe, expect, it } from "vitest";
import { demoArticle, demoTopicMap, EXAMPLE_BUSINESS, EXAMPLE_KEYWORDS } from "./demo-data";
import { ArticleRequestSchema, ArticleSchema, TopicMapSchema, isUrduScript, parseKeywords } from "./schemas";
import { runSeoChecks } from "./seo-checks";

const URDU_BUSINESS = { ...EXAMPLE_BUSINESS, language: "ur" as const };
const keywords = parseKeywords(EXAMPLE_KEYWORDS);

describe("Urdu demo mode", () => {
  const map = demoTopicMap(keywords, "ur");

  it("returns a valid topic map whose names and titles start in Urdu script", () => {
    expect(TopicMapSchema.safeParse(map).success).toBe(true);
    const ideas = map.topics.flatMap((t) => [t.pillar, ...t.supporting]);
    for (const text of [...map.topics.map((t) => t.name), ...ideas.map((i) => i.title)]) {
      // First letter is Urdu, so dir="auto" lays the line out right to left.
      expect(isUrduScript(text.charAt(0))).toBe(true);
    }
    for (const idea of ideas) expect(idea.title).toContain(idea.primaryKeyword);
  });

  it("writes a valid Urdu article for every idea that scores at least 80", () => {
    for (const idea of map.topics.flatMap((t) => [t.pillar, ...t.supporting])) {
      expect(ArticleRequestSchema.safeParse({ business: URDU_BUSINESS, idea }).success).toBe(true);
      const article = demoArticle(URDU_BUSINESS, idea);
      expect(ArticleSchema.safeParse(article).success).toBe(true);
      expect(isUrduScript(article.markdown.charAt(0))).toBe(true);
      expect(article.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      const report = runSeoChecks(article, idea.primaryKeyword);
      const failed = report.checks.filter((c) => c.status === "fail").map((c) => c.id);
      expect(failed).toEqual([]);
      expect(report.score).toBeGreaterThanOrEqual(80);
    }
  });

  it("keeps English demo output for English businesses", () => {
    const en = demoTopicMap(keywords);
    expect(isUrduScript(en.topics[0].pillar.title)).toBe(false);
    expect(isUrduScript(demoArticle(EXAMPLE_BUSINESS, en.topics[0].pillar).markdown)).toBe(false);
  });
});
