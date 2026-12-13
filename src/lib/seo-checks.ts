import type { Article } from "./schemas";

export type CheckStatus = "pass" | "warn" | "fail";

export interface SeoCheck {
  id: string;
  label: string;
  status: CheckStatus;
  /** Plain-language explanation of the result and how to fix it. */
  detail: string;
}

export interface SeoReport {
  score: number;
  checks: SeoCheck[];
  wordCount: number;
}

const contains = (haystack: string, needle: string) =>
  needle.trim() !== "" && haystack.toLowerCase().includes(needle.trim().toLowerCase());

export function countWords(text: string): number {
  const words = text
    .replace(/[#>*_`\-\[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return words.length;
}

function headings(markdown: string, level: number): string[] {
  const prefix = "#".repeat(level) + " ";
  return markdown
    .split("\n")
    .filter((line) => line.startsWith(prefix))
    .map((line) => line.slice(prefix.length).trim());
}

function firstWords(markdown: string, n: number): string {
  const body = markdown
    .split("\n")
    .filter((line) => !line.startsWith("#"))
    .join(" ");
  return body.split(/\s+/).filter(Boolean).slice(0, n).join(" ");
}

/**
 * Rule-based SEO checks on a generated article.
 * Every check is explainable, so the user learns *why* it matters.
 */
export function runSeoChecks(article: Article, primaryKeyword: string): SeoReport {
  const checks: SeoCheck[] = [];
  const md = article.markdown;
  const wordCount = countWords(md);
  const h1s = headings(md, 1);
  const h2s = headings(md, 2);

  const titleLen = article.metaTitle.length;
  checks.push({
    id: "meta-title-length",
    label: "Meta title length",
    status: titleLen >= 30 && titleLen <= 60 ? "pass" : titleLen > 0 && titleLen <= 70 ? "warn" : "fail",
    detail: `${titleLen} characters. Aim for 30–60 so Google doesn't cut it off.`,
  });

  const descLen = article.metaDescription.length;
  checks.push({
    id: "meta-description-length",
    label: "Meta description length",
    status: descLen >= 120 && descLen <= 160 ? "pass" : descLen >= 70 && descLen <= 180 ? "warn" : "fail",
    detail: `${descLen} characters. Aim for 120–160: long enough to persuade, short enough to show in full.`,
  });

  checks.push({
    id: "keyword-in-title",
    label: "Keyword in meta title",
    status: contains(article.metaTitle, primaryKeyword) ? "pass" : "fail",
    detail: `Searchers scan titles for "${primaryKeyword}". Put it near the start.`,
  });

  checks.push({
    id: "keyword-in-intro",
    label: "Keyword in the first 100 words",
    status: contains(firstWords(md, 100), primaryKeyword) ? "pass" : "warn",
    detail: "Mentioning the keyword early tells Google (and readers) what the page is about.",
  });

  checks.push({
    id: "keyword-in-subheading",
    label: "Keyword in a subheading (H2)",
    status: h2s.some((h) => contains(h, primaryKeyword)) ? "pass" : "warn",
    detail: "At least one H2 should include the keyword or a close variation.",
  });

  checks.push({
    id: "structure",
    label: "Clear structure (3+ H2 sections)",
    status: h2s.length >= 3 ? "pass" : h2s.length >= 2 ? "warn" : "fail",
    detail: `${h2s.length} H2 section(s). Sections make the article skimmable for people and search engines.`,
  });

  checks.push({
    id: "single-h1",
    label: "No extra H1 in the body",
    status: h1s.length === 0 ? "pass" : "warn",
    detail:
      h1s.length === 0
        ? "Good: the title is your only H1. Most CMSs (WordPress, Shopify) add it for you."
        : `Found ${h1s.length} H1 heading(s) in the body. Change them to H2 so the page has one main title.`,
  });

  checks.push({
    id: "length",
    label: "Article length",
    status: wordCount >= 700 ? "pass" : wordCount >= 400 ? "warn" : "fail",
    detail: `${wordCount} words. 700+ words usually covers a topic well enough to rank.`,
  });

  const slugOk = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) && article.slug.length <= 60;
  checks.push({
    id: "slug",
    label: "Clean URL slug",
    status: slugOk ? "pass" : "warn",
    detail: `"/${article.slug}" — use short, lowercase words joined by hyphens.`,
  });

  const placeholders = md.match(/\[[^\]\n]{3,80}\](?!\()/g) ?? [];
  checks.push({
    id: "placeholders",
    label: "Your details filled in",
    status: placeholders.length === 0 ? "pass" : "warn",
    detail:
      placeholders.length === 0
        ? "No placeholders left."
        : `${placeholders.length} placeholder(s) like ${placeholders[0]} — replace them with your real details before publishing. AsanSEO never invents prices, reviews or statistics.`,
  });

  const points = checks.reduce((sum, c) => sum + (c.status === "pass" ? 1 : c.status === "warn" ? 0.5 : 0), 0);
  const score = Math.round((points / checks.length) * 100);
  return { score, checks, wordCount };
}
