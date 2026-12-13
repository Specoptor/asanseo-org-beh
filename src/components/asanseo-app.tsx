"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Article, ArticleIdea, Business, TopicMap } from "@/lib/schemas";
import { EXAMPLE_BUSINESS, EXAMPLE_KEYWORDS } from "@/lib/demo-data";
import { ArticleView } from "./article-view";
import { BusinessForm } from "./business-form";
import { Features, Hero, HowItWorks, KeywordTicker } from "./hero";
import { ClusteringScene, IconArticle, IconKeywords, IconPlan, LogoMark, WritingScene } from "./illustrations";
import { TopicMapView } from "./topic-map-view";

const STORAGE_KEY = "asanseo:v1";

const EMPTY_BUSINESS: Business = {
  name: "",
  description: "",
  audience: "",
  language: "en",
};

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

// Keeps a loading scene on screen long enough to read, even when demo data returns instantly.
const atLeast = <T,>(promise: Promise<T>, ms: number) =>
  Promise.all([promise, new Promise((resolve) => setTimeout(resolve, ms))]).then(([value]) => value);

const STEP_ICONS = { 1: IconKeywords, 2: IconPlan, 3: IconArticle } as const;
const STEP_ACCENTS = {
  1: "var(--marigold)",
  2: "var(--rani)",
  3: "var(--teal)",
} as const;

function Step({ n, title, id, children }: { n: 1 | 2 | 3; title: string; id?: string; children: React.ReactNode }) {
  const Icon = STEP_ICONS[n];
  return (
    <section
      id={id}
      className="step-card scroll-mt-4 rounded-3xl bg-surface p-5 sm:p-8"
      style={{ "--accent": STEP_ACCENTS[n] } as React.CSSProperties}
    >
      <h2 className="mb-6 flex items-center gap-3.5">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-line font-display text-2xl font-extrabold text-[#17112e] shadow-[3px_3px_0_var(--line)]"
          style={{ background: STEP_ACCENTS[n] }}
        >
          {n}
        </span>
        <span className="font-display text-[1.7rem] leading-tight font-extrabold tracking-tight">{title}</span>
        <Icon className="ms-auto hidden size-11 shrink-0 sm:block" />
      </h2>
      {children}
    </section>
  );
}

function LoadingScene({ kind, children }: { kind: "plan" | "article"; children: React.ReactNode }) {
  return (
    <div role="status" className="grid justify-items-center gap-3 py-4 text-center">
      {kind === "plan" ? <ClusteringScene className="w-64 max-w-full" /> : <WritingScene className="w-40" />}
      <p className="max-w-md text-muted">{children}</p>
    </div>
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
    return <div className="mx-auto w-full max-w-5xl px-4 py-12 text-muted">Loading AsanSEO…</div>;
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
    setTimeout(() => planRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    try {
      const data = await atLeast(
        postJson<{ topicMap: TopicMap; demo: boolean }>("/api/topic-map", {
          business,
          keywords,
        }),
        1400,
      );
      setTopicMap(data.topicMap);
      setDemo(data.demo);
      setTimeout(
        () =>
          planRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
        50,
      );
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
    setTimeout(
      () =>
        articleRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      50,
    );
    try {
      const data = await atLeast(
        postJson<{ article: Article; demo: boolean }>("/api/article", {
          business,
          idea: chosen,
        }),
        1600,
      );
      setArticle(data.article);
      setDemo(data.demo);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(null);
    }
  };

  const goToForm = () => {
    document.getElementById("step-1")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("business-name")?.focus({ preventScroll: true }), 450);
  };

  const tryExample = () => {
    setBusiness({ ...EXAMPLE_BUSINESS, language: business.language });
    setKeywords(EXAMPLE_KEYWORDS);
    goToForm();
  };

  const reset = () => {
    setBusiness(EMPTY_BUSINESS);
    setKeywords("");
    setTopicMap(null);
    setIdea(null);
    setArticle(null);
    setError(null);
  };

  const header = (
    <header className="flex items-center justify-between gap-4">
      <a href="#" className="flex items-center gap-2.5" aria-label="AsanSEO home">
        <LogoMark className="size-10" />
        <span className="font-display text-2xl font-extrabold tracking-tight text-white">
          Asan<span className="text-marigold">SEO</span>
        </span>
      </a>
      {(topicMap || keywords) && (
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-white/85 underline underline-offset-4 hover:text-white"
        >
          Start over
        </button>
      )}
    </header>
  );

  return (
    <div className="grid pb-10">
      <Hero header={header} onTryExample={tryExample} onStart={goToForm} />
      <KeywordTicker />

      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 pt-12">
        <Features />
        <HowItWorks />

        <div className="grid gap-2 pt-6">
          <h2 className="font-display text-[2.2rem] leading-tight font-extrabold tracking-tight sm:text-5xl">
            Your turn
          </h2>
          <p className="max-w-xl text-lg text-muted">
            Tell AsanSEO about your project, get a plan, then write your first article.
          </p>
        </div>

        {demo && (
          <div className="flex items-start gap-3 rounded-2xl border-2 border-line bg-marigold-soft px-4 py-3 text-sm shadow-[4px_4px_0_var(--marigold)]">
            <span className="mt-0.5 rounded-md border-2 border-line bg-marigold px-2 py-0.5 text-xs font-extrabold text-[#17112e]">
              Demo
            </span>
            <p>
              You&apos;re seeing sample output, so this is free to try. With an <code>ANTHROPIC_API_KEY</code> on the
              server, AsanSEO writes a fresh plan and article for your project.
            </p>
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-lg border border-fail/40 bg-fail-soft px-4 py-3 text-sm text-fail">
            {error}
          </div>
        )}

        <Step n={1} id="step-1" title="Tell us about your project">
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
                <LoadingScene kind="plan">Grouping your keywords into topics…</LoadingScene>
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
                <LoadingScene kind="article">
                  Writing <span dir="auto">“{idea.title}”</span>. This usually takes under a minute.
                </LoadingScene>
              ) : (
                article && <ArticleView article={article} primaryKeyword={idea.primaryKeyword} />
              )}
            </Step>
          )}
        </div>
      </div>

      <div className="px-4">
        <footer
          className="hero-block mx-auto mt-16 w-full max-w-5xl px-6 py-10 text-center sm:px-10"
          style={{ borderRadius: 32 }}
        >
          <div className="mx-auto grid max-w-xl justify-items-center gap-3">
            <LogoMark className="size-12" />
            <p className="font-display text-3xl font-extrabold tracking-tight">Made for founders who ship.</p>
            <p className="text-white/85">
              AsanSEO is a university project built with Claude Code. AI writes drafts: always review before you
              publish.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
