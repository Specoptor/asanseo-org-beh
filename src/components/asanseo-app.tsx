"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Article, ArticleIdea, Business, TopicMap } from "@/lib/schemas";
import { ArticleView } from "./article-view";
import { BusinessForm } from "./business-form";
import { TopicMapView } from "./topic-map-view";

const STORAGE_KEY = "asanseo:v1";

const EMPTY_BUSINESS: Business = { name: "", description: "", audience: "", language: "en" };

interface Saved {
  business: Business;
  keywords: string;
  topicMap: TopicMap | null;
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ error: "The server sent an unreadable response." }));
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
  return data as T;
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold">
        <span className="grid size-7 place-items-center rounded-full bg-brand text-sm font-bold text-white dark:text-black">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

// Saved session lives in localStorage (a per-browser convenience only).
const noopSubscribe = () => () => {};
const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
};

function parseSaved(raw: string): Saved {
  try {
    const saved = JSON.parse(raw) as Partial<Saved>;
    return {
      business: { ...EMPTY_BUSINESS, ...saved.business },
      keywords: saved.keywords ?? "",
      topicMap: saved.topicMap ?? null,
    };
  } catch {
    return { business: EMPTY_BUSINESS, keywords: "", topicMap: null };
  }
}

export function AsanSeoApp() {
  // null on the server and during hydration; the stored string afterwards.
  const raw = useSyncExternalStore(noopSubscribe, readSaved, () => null);
  if (raw === null) {
    return <div className="mx-auto w-full max-w-4xl px-4 py-12 text-muted">Loading AsanSEO…</div>;
  }
  return <AsanSeoWorkspace initial={parseSaved(raw)} />;
}

function AsanSeoWorkspace({ initial }: { initial: Saved }) {
  const [business, setBusiness] = useState<Business>(initial.business);
  const [keywords, setKeywords] = useState(initial.keywords);
  const [topicMap, setTopicMap] = useState<TopicMap | null>(initial.topicMap);
  const [idea, setIdea] = useState<ArticleIdea | null>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState<"plan" | "article" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const planRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ business, keywords, topicMap } satisfies Saved));
    } catch {
      /* storage unavailable: nothing to do */
    }
  }, [business, keywords, topicMap]);

  const buildPlan = async () => {
    setError(null);
    setLoading("plan");
    setArticle(null);
    setIdea(null);
    try {
      const data = await postJson<{ topicMap: TopicMap; demo: boolean }>("/api/topic-map", { business, keywords });
      setTopicMap(data.topicMap);
      setDemo(data.demo);
      setTimeout(() => planRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(null);
    }
  };

  const writeArticle = async (chosen: ArticleIdea) => {
    setError(null);
    setIdea(chosen);
    setArticle(null);
    setLoading("article");
    setTimeout(() => articleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    try {
      const data = await postJson<{ article: Article; demo: boolean }>("/api/article", { business, idea: chosen });
      setArticle(data.article);
      setDemo(data.demo);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(null);
    }
  };

  const reset = () => {
    setBusiness(EMPTY_BUSINESS);
    setKeywords("");
    setTopicMap(null);
    setIdea(null);
    setArticle(null);
    setError(null);
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 px-4 py-8 sm:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Asan<span className="text-brand">SEO</span>
          </h1>
          <p className="mt-1 max-w-xl text-muted">
            Keywords in, a content plan and ready-to-post blog articles out, in English or{" "}
            <span className="urdu">اردو</span>. SEO made <em>asan</em> for small businesses.
          </p>
        </div>
        {(topicMap || keywords) && (
          <button type="button" onClick={reset} className="text-sm text-muted underline hover:text-foreground">
            Start over
          </button>
        )}
      </header>

      {demo && (
        <div className="rounded-lg border border-warn/40 bg-warn-soft px-4 py-3 text-sm text-warn">
          <strong>Demo mode:</strong> no AI key is configured on this server, so you are seeing sample output. Add{" "}
          <code>ANTHROPIC_API_KEY</code> to generate real plans and articles.
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-lg border border-fail/40 bg-fail-soft px-4 py-3 text-sm text-fail">
          {error}
        </div>
      )}

      <Step n={1} title="Tell us about your business">
        <BusinessForm
          business={business}
          keywords={keywords}
          loading={loading === "plan"}
          onChange={(b, k) => {
            setBusiness(b);
            setKeywords(k);
          }}
          onSubmit={buildPlan}
        />
      </Step>

      <div ref={planRef} className="scroll-mt-4">
        {(topicMap || loading === "plan") && (
          <Step n={2} title="Your content plan">
            {loading === "plan" ? (
              <p className="animate-pulse text-muted">Grouping your keywords into topics…</p>
            ) : (
              topicMap && (
                <>
                  <p className="mb-4 text-sm text-muted">
                    Each topic has one <strong>pillar</strong> guide plus shorter supporting articles that link to it.
                    Google rewards sites that cover a topic completely. Pick an article to write.
                  </p>
                  <TopicMapView
                    topicMap={topicMap}
                    selected={idea}
                    loading={loading === "article"}
                    onWrite={writeArticle}
                  />
                </>
              )
            )}
          </Step>
        )}
      </div>

      <div ref={articleRef} className="scroll-mt-4">
        {(article || loading === "article") && idea && (
          <Step n={3} title="Your article">
            {loading === "article" ? (
              <p className="animate-pulse text-muted">
                Writing “{idea.title}”… this usually takes under a minute.
              </p>
            ) : (
              article && <ArticleView article={article} primaryKeyword={idea.primaryKeyword} />
            )}
          </Step>
        )}
      </div>

      <footer className="pt-4 text-center text-xs text-muted">
        AsanSEO is a university project built with Claude Code. AI-written drafts: always review before publishing.
      </footer>
    </div>
  );
}
