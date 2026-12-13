import { describe, expect, it } from "vitest";
import { articleHtml, editorUrl, findPlaceholders, normalizeSiteUrl } from "./publish";
import type { Article } from "./schemas";

const article: Article = {
  title: "Best Birthday Cakes in Karachi",
  metaTitle: "Best Birthday Cakes in Karachi | Meethi Bites",
  metaDescription: "x".repeat(130),
  slug: "best-birthday-cakes-karachi",
  markdown: "## Why us\nCall [add your phone number] today. <script>alert(1)</script>\n\n- **Fresh** daily",
};

describe("normalizeSiteUrl", () => {
  it("adds https and strips trailing slashes, query and hash", () => {
    expect(normalizeSiteUrl("mybakery.pk")).toBe("https://mybakery.pk");
    expect(normalizeSiteUrl("  https://site.com/blog/?x=1#top ")).toBe("https://site.com/blog");
    expect(normalizeSiteUrl("http://site.com/")).toBe("http://site.com");
  });

  it("rejects non-web schemes, credentials and junk", () => {
    expect(normalizeSiteUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeSiteUrl("ftp://site.com")).toBeNull();
    expect(normalizeSiteUrl("https://user:pass@site.com")).toBeNull();
    expect(normalizeSiteUrl("not a site")).toBeNull();
    expect(normalizeSiteUrl("")).toBeNull();
  });
});

describe("editorUrl", () => {
  it("opens the WordPress new-post screen with the title filled in", () => {
    expect(editorUrl("wordpress", "https://site.com/blog", "Cakes & More")).toBe(
      "https://site.com/blog/wp-admin/post-new.php?post_title=Cakes%20%26%20More",
    );
  });

  it("opens the Shopify new blog post screen on the store host", () => {
    expect(editorUrl("shopify", "https://mystore.myshopify.com/blogs/news", "T")).toBe(
      "https://mystore.myshopify.com/admin/articles/new",
    );
  });

  it("has no editor link for other platforms", () => {
    expect(editorUrl("other", "https://site.com", "T")).toBeNull();
  });
});

describe("articleHtml", () => {
  it("is escaped, has no H1 and no preview highlight marks", () => {
    const html = articleHtml(article);
    expect(html).toContain("<h2>Why us</h2>");
    expect(html).toContain("<strong>Fresh</strong>");
    expect(html).toContain("[add your phone number]");
    expect(html).not.toContain("<mark");
    expect(html).not.toContain("<h1");
    expect(html).not.toContain("<script>");
  });
});

describe("findPlaceholders", () => {
  it("lists unique placeholders and ignores Markdown links", () => {
    expect(findPlaceholders("[add phone] and [add phone] and [site](https://a.com) and [add area]")).toEqual([
      "[add phone]",
      "[add area]",
    ]);
  });
});
