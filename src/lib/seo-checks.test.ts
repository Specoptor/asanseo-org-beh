import { describe, expect, it } from "vitest";
import { demoArticle, demoTopicMap, EXAMPLE_BUSINESS } from "./demo-data";
import { escapeHtml, renderMarkdown } from "./markdown";
import { ArticleRequestSchema, isUrduScript, parseKeywords, type Article } from "./schemas";
import { countWords, runSeoChecks } from "./seo-checks";

const base: Article = {
  title: "Birthday Cake Karachi Guide",
  metaTitle: "Birthday Cake Karachi: How to Order the Perfect Cake",
  metaDescription:
    "Planning a party? Learn how to order a birthday cake in Karachi: flavours, sizes, prices and delivery tips from a local home bakery.",
  slug: "birthday-cake-karachi",
  markdown: [
    "Ordering a birthday cake karachi families love is easier than you think.",
    "## Why a birthday cake karachi bakery matters",
    "word ".repeat(300),
    "## Choosing flavours",
    "word ".repeat(300),
    "## Delivery",
    "word ".repeat(200),
  ].join("\n\n"),
};

const status = (article: Article, id: string, keyword = "birthday cake karachi") =>
  runSeoChecks(article, keyword).checks.find((c) => c.id === id)?.status;

describe("runSeoChecks", () => {
  it("passes a well-formed article", () => {
    const report = runSeoChecks(base, "birthday cake karachi");
    expect(report.checks.every((c) => c.status === "pass")).toBe(true);
    expect(report.score).toBe(100);
  });

  it("fails when the keyword is missing from the meta title", () => {
    expect(status({ ...base, metaTitle: "The Best Cakes in Town for Every Party" }, "keyword-in-title")).toBe("fail");
  });

  it("matches the keyword case-insensitively", () => {
    expect(status(base, "keyword-in-title", "BIRTHDAY Cake Karachi")).toBe("pass");
  });

  it("flags meta descriptions that are too short", () => {
    expect(status({ ...base, metaDescription: "Cakes." }, "meta-description-length")).toBe("fail");
  });

  it("warns about an H1 inside the body", () => {
    expect(status({ ...base, markdown: `# Extra title\n\n${base.markdown}` }, "single-h1")).toBe("warn");
  });

  it("fails short articles", () => {
    expect(status({ ...base, markdown: "## A\n\nshort" }, "length")).toBe("fail");
  });

  it("warns about unfilled placeholders but ignores links", () => {
    expect(status({ ...base, markdown: `${base.markdown}\n\n[add your phone number]` }, "placeholders")).toBe("warn");
    expect(status({ ...base, markdown: `${base.markdown}\n\n[our site](https://example.com)` }, "placeholders")).toBe(
      "pass",
    );
  });

  it("rejects messy slugs", () => {
    expect(status({ ...base, slug: "Birthday Cake!!" }, "slug")).toBe("warn");
  });

  it("counts Urdu words", () => {
    expect(countWords("کراچی میں بہترین کیک")).toBe(4);
  });
});

describe("parseKeywords", () => {
  it("splits on newlines and commas, trims and de-duplicates", () => {
    expect(parseKeywords(" cake karachi \nCake Karachi, cupcakes;;  eggless   cake \n\n")).toEqual([
      "cake karachi",
      "cupcakes",
      "eggless cake",
    ]);
  });

  it("caps the number of keywords", () => {
    const many = Array.from({ length: 200 }, (_, i) => `kw ${i}`).join("\n");
    expect(parseKeywords(many)).toHaveLength(60);
  });
});

describe("isUrduScript", () => {
  it("detects Urdu text and ignores English", () => {
    expect(isUrduScript("کراچی میں کیک")).toBe(true);
    expect(isUrduScript("Birthday cake Karachi")).toBe(false);
  });
});

describe("renderMarkdown", () => {
  it("escapes HTML so model output cannot inject markup", () => {
    const html = renderMarkdown('<script>alert("x")</script>\n\n<img src=x onerror=alert(1)>');
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;script&gt;");
  });

  it("only links http(s) URLs", () => {
    expect(renderMarkdown("[click](javascript:alert(1))")).not.toContain("<a ");
    expect(renderMarkdown("[site](https://example.com)")).toContain('<a href="https://example.com"');
  });

  it("renders headings, lists and emphasis", () => {
    const html = renderMarkdown("## Title\n\n- **one**\n- *two*\n\n1. first");
    expect(html).toContain("<h2>Title</h2>");
    expect(html).toContain("<ul>\n<li><strong>one</strong></li>\n<li><em>two</em></li>\n</ul>");
    expect(html).toContain("<ol>\n<li>first</li>\n</ol>");
  });

  it("downgrades H1 in the body to H2", () => {
    expect(renderMarkdown("# Big")).toBe("<h2>Big</h2>");
  });

  it("escapes quotes", () => {
    expect(escapeHtml(`"'&`)).toBe("&quot;&#39;&amp;");
  });
});

describe("demo data", () => {
  it("produces an article that passes the article request schema round-trip and scores well", () => {
    const map = demoTopicMap(parseKeywords("a b\nc d\ne f\ng h"));
    const idea = map.topics[0].pillar;
    expect(ArticleRequestSchema.safeParse({ business: EXAMPLE_BUSINESS, idea }).success).toBe(true);
    const report = runSeoChecks(demoArticle(EXAMPLE_BUSINESS, idea), idea.primaryKeyword);
    expect(report.score).toBeGreaterThanOrEqual(70);
  });
});
