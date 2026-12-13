import { renderMarkdown } from "./markdown";
import type { Article } from "./schemas";

/**
 * "Publish to your website" helpers. Everything happens in the browser:
 * AsanSEO never asks for site passwords and never sends requests to the
 * user's site. It copies the article as HTML and opens the site's own
 * "new post" editor, where the user is already logged in.
 */
export type Platform = "wordpress" | "shopify" | "other";

export const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "wordpress", label: "WordPress" },
  { id: "shopify", label: "Shopify" },
  { id: "other", label: "Other (Wix, Blogger, …)" },
];

/**
 * Turns what the user typed ("mybakery.pk", "https://site.com/blog/") into a
 * clean http(s) base URL, or null if it is not a usable web address.
 */
export function normalizeSiteUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password) return null;
  // A real public host has a dot in it (example.com), or is localhost for testing.
  if (!url.hostname.includes(".") && url.hostname !== "localhost") return null;
  const path = url.pathname.replace(/\/+$/, "");
  return `${url.protocol}//${url.host}${path}`;
}

/** The page on the user's site where a new post is written, or null when we don't know it. */
export function editorUrl(platform: Platform, siteUrl: string, title: string): string | null {
  if (platform === "wordpress") {
    // WordPress pre-fills the title from ?post_title= on the new-post screen.
    return `${siteUrl}/wp-admin/post-new.php?post_title=${encodeURIComponent(title)}`;
  }
  if (platform === "shopify") {
    // The store's own domain redirects /admin to the Shopify admin for that store.
    const { protocol, host } = new URL(siteUrl);
    return `${protocol}//${host}/admin/articles/new`;
  }
  return null;
}

/** Article body as HTML for a site editor: no H1 (the platform shows the title), no highlight marks. */
export function articleHtml(article: Article): string {
  return renderMarkdown(article.markdown, { highlightPlaceholders: false });
}

/** The [placeholders] still to fill in, e.g. "[add your phone number]". */
export function findPlaceholders(markdown: string): string[] {
  const found = markdown.match(/\[[^\]\n]{3,80}\](?!\()/g) ?? [];
  return [...new Set(found)];
}

/** Copies rich HTML (keeps headings and lists when pasted) with a plain-HTML fallback. */
export async function copyHtml(html: string): Promise<void> {
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([html], { type: "text/plain" }),
        }),
      ]);
      return;
    } catch {
      // Some browsers refuse rich clipboard writes; fall through to plain text.
    }
  }
  await navigator.clipboard.writeText(html);
}
