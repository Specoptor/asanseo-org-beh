/**
 * A tiny, safe Markdown-to-HTML renderer for article previews.
 * All text is HTML-escaped first, so model output can never inject markup.
 * Supports: ## / ### / #### headings, paragraphs, bullet and numbered lists,
 * blockquotes, **bold**, *italic* and [links](https://...).
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface RenderOptions {
  /** Wrap [placeholders] in <mark> for the in-app preview. Off for HTML that gets published. */
  highlightPlaceholders?: boolean;
}

function inline(text: string, highlight: boolean): string {
  const html = escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer nofollow">$1</a>',
    );
  return highlight ? html.replace(/\[([^\]\n]{3,80})\]/g, '<mark class="placeholder">[$1]</mark>') : html;
}

export function renderMarkdown(markdown: string, options: RenderOptions = {}): string {
  const highlight = options.highlightPlaceholders ?? true;
  const inline_ = (text: string) => inline(text, highlight);
  const out: string[] = [];
  let list: "ul" | "ol" | null = null;
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) out.push(`<p>${inline_(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const closeList = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim();
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    const bullet = /^[-*]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);

    if (!line) {
      flushParagraph();
      closeList();
    } else if (heading) {
      flushParagraph();
      closeList();
      // Body headings start at h2: the article title is the page's only h1.
      const level = Math.max(2, heading[1].length);
      out.push(`<h${level}>${inline_(heading[2])}</h${level}>`);
    } else if (bullet || numbered) {
      flushParagraph();
      const type = bullet ? "ul" : "ol";
      if (list !== type) {
        closeList();
        out.push(`<${type}>`);
        list = type;
      }
      out.push(`<li>${inline_((bullet ?? numbered)![1])}</li>`);
    } else if (line.startsWith(">")) {
      flushParagraph();
      closeList();
      out.push(`<blockquote>${inline_(line.replace(/^>\s?/, ""))}</blockquote>`);
    } else {
      closeList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  closeList();
  return out.join("\n");
}
