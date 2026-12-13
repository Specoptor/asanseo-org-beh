"use client";

import { useEffect, useMemo, useState } from "react";
import { renderMarkdown } from "@/lib/markdown";
import { prefersReducedMotion } from "@/lib/motion";
import { isUrduScript, type Article } from "@/lib/schemas";
import { runSeoChecks, type CheckStatus } from "@/lib/seo-checks";
import { PublishPanel } from "./publish-panel";

interface Props {
  article: Article;
  primaryKeyword: string;
}

const STATUS_STYLE: Record<CheckStatus, { icon: string; className: string }> = {
  pass: { icon: "✓", className: "bg-brand-soft text-brand" },
  warn: { icon: "!", className: "bg-warn-soft text-warn" },
  fail: { icon: "✕", className: "bg-fail-soft text-fail" },
};

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  angle: `${i * 22.5 + (i % 2) * 9}deg`,
  distance: `${-58 - (i % 4) * 14}px`,
  delay: `${900 + (i % 5) * 40}ms`,
}));

/** Score ring that counts up when an article arrives; a high score gets a burst of marigold petals. */
function ScoreRing({ score }: { score: number }) {
  const [reduced] = useState(prefersReducedMotion);
  const [shown, setShown] = useState(reduced ? score : 0);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1000);
      setShown(Math.round(score * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score, reduced]);

  const color = score >= 80 ? "var(--brand)" : score >= 50 ? "var(--warn)" : "var(--fail)";
  return (
    <div className="relative shrink-0">
      {score >= 80 && !reduced && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="petal"
              style={{ "--a": p.angle, "--d": p.distance, animationDelay: p.delay } as React.CSSProperties}
            />
          ))}
        </div>
      )}
      <div
        className="grid size-24 place-items-center rounded-full"
        style={{ background: `conic-gradient(${color} ${shown * 3.6}deg, var(--border) 0deg)` }}
        role="img"
        aria-label={`SEO score ${score} out of 100`}
      >
        <div className="grid size-[76px] place-items-center rounded-full bg-surface">
          <span className="font-display text-3xl font-extrabold" style={{ color }}>
            {shown}
          </span>
        </div>
      </div>
    </div>
  );
}

export function fullMarkdown(article: Article): string {
  return `---
title: "${article.title.replace(/"/g, '\\"')}"
meta_title: "${article.metaTitle.replace(/"/g, '\\"')}"
meta_description: "${article.metaDescription.replace(/"/g, '\\"')}"
slug: ${article.slug}
---

# ${article.title}

${article.markdown}
`;
}

export function ArticleView({ article, primaryKeyword }: Props) {
  const report = useMemo(() => runSeoChecks(article, primaryKeyword), [article, primaryKeyword]);
  const html = useMemo(() => renderMarkdown(article.markdown), [article.markdown]);
  const [copied, setCopied] = useState(false);
  // Layout follows the script the article is actually written in.
  const rtl = isUrduScript(article.markdown);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullMarkdown(article));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([fullMarkdown(article)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${article.slug || "article"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const passed = report.checks.filter((c) => c.status === "pass").length;

  return (
    <div className="grid gap-6">
      {/* Score + checklist */}
      <div className="pop grid gap-4 rounded-2xl bg-surface p-4 [--pop:var(--teal)] sm:p-5">
        <div className="flex items-center gap-4">
          <ScoreRing score={report.score} />
          <div>
            <p className="font-display text-xl font-bold">SEO score</p>
            <p className="text-sm text-muted">
              {passed} of {report.checks.length} checks passed, {report.wordCount} words
            </p>
          </div>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {report.checks.map((check) => (
            <li key={check.id} className="flex gap-2.5 text-sm">
              <span
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-xs font-bold ${STATUS_STYLE[check.status].className}`}
                aria-label={check.status}
              >
                {STATUS_STYLE[check.status].icon}
              </span>
              <span>
                <span className="font-medium">{check.label}</span>
                <span className="block text-xs text-muted">{check.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Google preview */}
      <div className="pop rounded-2xl bg-surface p-4 [--pop:var(--marigold)] sm:p-5">
        <p className="mb-3 text-sm font-semibold text-muted">How it could look on Google</p>
        <div dir={rtl ? "rtl" : "ltr"} className={rtl ? "urdu" : ""}>
          <p className="truncate text-xs text-serp-url" dir="ltr">
            yourwebsite.com › blog › {article.slug}
          </p>
          <p className="mt-1 text-lg leading-snug text-serp-link">{article.metaTitle}</p>
          <p className="mt-1 text-sm text-muted">{article.metaDescription}</p>
        </div>
      </div>

      {/* Article */}
      <div className="pop rounded-2xl bg-surface p-4 [--pop:var(--brand)] sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-muted">Your article</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copy}
              className="btn-press rounded-xl border-2 border-line bg-surface px-3 py-1.5 text-sm font-semibold shadow-[2px_2px_0_var(--line)] hover:bg-marigold-soft"
            >
              {copied ? "Copied ✓" : "Copy Markdown"}
            </button>
            <button
              type="button"
              onClick={download}
              className="btn-press rounded-xl border-2 border-line bg-surface px-3 py-1.5 text-sm font-semibold shadow-[2px_2px_0_var(--line)] hover:bg-marigold-soft"
            >
              Download .md
            </button>
            <a
              href="#publish"
              className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-brand-strong dark:text-black"
            >
              Publish to website ↓
            </a>
          </div>
        </div>
        <article dir={rtl ? "rtl" : "ltr"} className={rtl ? "urdu" : ""}>
          <h1 className={`text-2xl leading-tight font-bold sm:text-3xl ${rtl ? "" : "font-display"}`}>
            {article.title}
          </h1>
          <div className={`article-body mt-4 ${rtl ? "urdu" : ""}`} dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </div>

      <PublishPanel article={article} />
    </div>
  );
}
