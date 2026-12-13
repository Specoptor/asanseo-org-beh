"use client";

import { useState } from "react";
import type { Article } from "@/lib/schemas";
import {
  PLATFORMS,
  articleHtml,
  copyHtml,
  editorUrl,
  findPlaceholders,
  normalizeSiteUrl,
  type Platform,
} from "@/lib/publish";
import { IconPublish } from "./illustrations";

interface Props {
  article: Article;
}

type Status = { kind: "idle" } | { kind: "done"; opened: boolean } | { kind: "error"; message: string };

const SEO_FIELDS: { key: "metaTitle" | "metaDescription" | "slug"; label: string }[] = [
  { key: "metaTitle", label: "SEO title" },
  { key: "metaDescription", label: "Meta description" },
  { key: "slug", label: "URL slug" },
];

export function PublishPanel({ article }: Props) {
  const [platform, setPlatform] = useState<Platform>("wordpress");
  const [site, setSite] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const placeholders = findPlaceholders(article.markdown);
  const needsSite = platform !== "other";

  const publish = async () => {
    let target: string | null = null;
    if (needsSite) {
      const base = normalizeSiteUrl(site);
      if (!base) {
        setStatus({ kind: "error", message: "Enter your website address, for example studysprint.app" });
        return;
      }
      target = editorUrl(platform, base, article.title);
    }
    try {
      // Copy first: the browser only allows clipboard writes while this tab has focus.
      await copyHtml(articleHtml(article));
    } catch {
      setStatus({ kind: "error", message: "Your browser blocked copying. Use Download .md instead." });
      return;
    }
    if (target) window.open(target, "_blank", "noopener,noreferrer");
    setStatus({ kind: "done", opened: Boolean(target) });
  };

  const copyField = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const platformName = PLATFORMS.find((p) => p.id === platform)?.label ?? "your site";

  return (
    <section
      id="publish"
      aria-labelledby="publish-title"
      className="grid min-w-0 gap-4 rounded-xl border-2 border-brand bg-brand-soft/40 p-4 sm:p-6"
    >
      <div>
        <h3 id="publish-title" className="flex items-center gap-3 font-display text-xl leading-tight font-bold">
          <IconPublish className="size-10 shrink-0" />
          Publish this article to your website
        </h3>
        <p className="mt-1 text-sm text-muted">
          We copy the article (headings, lists and links included) and open your site&apos;s editor. Paste, check,
          publish. AsanSEO never asks for your website password.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-end">
        <label className="grid gap-1 text-sm font-medium">
          Platform
          <select
            value={platform}
            onChange={(e) => {
              setPlatform(e.target.value as Platform);
              setStatus({ kind: "idle" });
            }}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm"
          >
            {PLATFORMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        {needsSite ? (
          <label className="grid gap-1 text-sm font-medium">
            Website address
            <input
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder={platform === "shopify" ? "mystore.myshopify.com" : "studysprint.app"}
              value={site}
              onChange={(e) => setSite(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void publish();
              }}
              className="min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            />
          </label>
        ) : (
          <p className="text-sm text-muted sm:pb-2">We&apos;ll copy the article. Paste it into your site&apos;s post editor.</p>
        )}
        <button
          type="button"
          onClick={() => void publish()}
          className="btn-press rounded-2xl border-2 border-line bg-brand px-5 py-2.5 font-extrabold text-white shadow-[4px_4px_0_var(--line)] hover:bg-brand-strong dark:text-ink"
        >
          {needsSite ? `Copy & open ${platformName}` : "Copy article"}
        </button>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="text-sm font-medium text-fail">
          {status.message}
        </p>
      )}

      {status.kind === "done" && (
        <div role="status" className="rounded-lg border border-border bg-surface p-3 text-sm">
          <p className="font-semibold text-brand">✓ Article copied{status.opened ? ` and ${platformName} opened in a new tab` : ""}.</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {status.opened ? (
              <li>In the new tab, log in if asked.</li>
            ) : (
              <li>Open a new post in your site&apos;s editor.</li>
            )}
            <li>
              {platform === "shopify" ? "Add the title, then click into the content box" : "Click into the post body"} and
              paste (Ctrl+V or ⌘V).
            </li>
            <li>Copy the SEO title, description and slug below into the SEO fields.</li>
            <li>Fill in any placeholders, then publish.</li>
          </ol>
          {status.opened && (
            <p className="mt-2 text-xs text-muted">No new tab? Your browser may have blocked the pop-up; allow it and try again.</p>
          )}
        </div>
      )}

      {placeholders.length > 0 && (
        <p className="text-sm">
          <span className="font-semibold text-warn">Before you publish:</span> fill in {placeholders.length} placeholder
          {placeholders.length === 1 ? "" : "s"} such as <mark className="placeholder">{placeholders[0]}</mark> with your
          real details.
        </p>
      )}

      <dl className="grid min-w-0 gap-2">
        {SEO_FIELDS.map(({ key, label }) => (
          <div key={key} className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
            <div className="min-w-0 flex-1">
              <dt className="text-xs font-semibold text-muted">{label}</dt>
              <dd className="truncate text-sm" dir="auto">
                {article[key]}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => void copyField(key, article[key])}
              className="shrink-0 rounded-md border border-border px-2.5 py-1 text-xs font-medium transition hover:bg-brand-soft"
              aria-label={`Copy ${label}`}
            >
              {copiedField === key ? "Copied ✓" : "Copy"}
            </button>
          </div>
        ))}
      </dl>
    </section>
  );
}
