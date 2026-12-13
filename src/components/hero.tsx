"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { AppIcon, IconArticle, IconKeywords, IconPlan, IconPublish, ScribbleArrow } from "./illustrations";

const QUERY = "study planner app for students";

const RESULTS = [
  { id: "you", title: "StudySprint: Free Study Planner for Students", url: "studysprint.app › guides" },
  { id: "a", title: "15 study planner apps, ranked and reviewed", url: "bigreviews.example.com › apps" },
  { id: "b", title: "What do you use to plan your studies? (forum)", url: "forum.example.com › students" },
  { id: "c", title: "PlannerPro: plans and pricing", url: "plannerpro.example.com" },
] as const;

type Phase = "typing" | "results" | "climbed";

/**
 * The hero's one animation: a Google-style search is typed, results appear,
 * and the founder's brand-new site climbs from #4 to #1.
 */
function SearchScene() {
  const [reduced] = useState(prefersReducedMotion);
  const [typed, setTyped] = useState(reduced ? QUERY.length : 0);
  const [phase, setPhase] = useState<Phase>(reduced ? "climbed" : "typing");

  useEffect(() => {
    if (reduced) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let count = 0;
    const typer = setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= QUERY.length) {
        clearInterval(typer);
        timers.push(setTimeout(() => setPhase("results"), 350));
        timers.push(setTimeout(() => setPhase("climbed"), 1700));
      }
    }, 70);
    return () => {
      clearInterval(typer);
      timers.forEach(clearTimeout);
    };
  }, [reduced]);

  const climbed = phase === "climbed";
  // Before the climb your page sits 4th; afterwards it is 1st and the rest move down.
  const order = climbed ? ["you", "a", "b", "c"] : ["a", "b", "c", "you"];

  return (
    <div
      className="browser relative bg-surface text-foreground"
      role="img"
      aria-label="A Google search for study planner app for students, where a brand-new startup's article rises to the top result"
    >
      <div
        className="flex items-center gap-3 border-b-2 border-foreground bg-brand-soft px-4 py-2.5"
        aria-hidden="true"
      >
        <span className="flex gap-1.5">
          <span className="size-3 rounded-full border-[1.5px] border-foreground bg-rani" />
          <span className="size-3 rounded-full border-[1.5px] border-foreground bg-marigold" />
          <span className="size-3 rounded-full border-[1.5px] border-foreground bg-teal" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-surface px-3 py-1 font-mono text-xs text-muted">
          google.com/search?q=study+planner+app
        </span>
      </div>
      <div className="bg-surface p-4 sm:p-5">
        <div className="flex items-center gap-2.5 rounded-full border border-border-strong bg-background px-4 py-2.5 shadow-[inset_0_1px_2px_rgb(0_0_0/0.05)]">
          <svg viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="var(--muted)" strokeWidth="2" />
            <path d="m13 13 4.5 4.5" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="truncate text-[15px]">
            {QUERY.slice(0, typed)}
            {phase === "typing" && <span className="caret" />}
          </span>
        </div>

        <ol className="relative mt-4 h-[272px]" aria-hidden="true">
          {RESULTS.map((r) => {
            const rank = order.indexOf(r.id);
            const you = r.id === "you";
            return (
              <li
                key={r.id}
                className={`result-row absolute inset-x-0 flex h-[60px] items-center gap-3 rounded-xl px-3 ${
                  you ? "z-10 bg-surface" : ""
                } ${you && climbed ? "is-top" : ""} ${phase === "typing" ? "opacity-0" : "opacity-100"}`}
                style={{
                  transform: `translateY(${rank * 68}px)`,
                  transitionDelay: phase === "results" ? `${rank * 90}ms` : "0ms",
                }}
              >
                {you ? (
                  <AppIcon className="size-11 shrink-0" />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-background text-xs font-semibold text-muted">
                    {r.url.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs text-serp-url">{r.url}</span>
                  <span
                    className={`block truncate text-[15px] leading-snug ${you ? "font-semibold text-serp-link" : "text-serp-link/80"}`}
                  >
                    {r.title}
                  </span>
                </span>
                <span
                  className={`rank-badge grid h-7 min-w-9 place-items-center rounded-full px-2 text-sm font-bold ${
                    you ? "bg-marigold text-ink" : "bg-background text-muted"
                  }`}
                >
                  #{rank + 1}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** The founder's notebook hero: headline, actions and the search scene with margin notes. */
export function Hero({
  header,
  onTryExample,
  onStart,
}: {
  header: ReactNode;
  onTryExample: () => void;
  onStart: () => void;
}) {
  return (
    <section className="mx-auto grid w-full max-w-5xl gap-8 px-4 pt-5 pb-6 sm:pt-7">
      {header}
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 pt-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:pt-10">
        <div className="grid gap-6">
          <h1 className="font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-[3.7rem]">
            You shipped it. Now get it <span className="highlight">found on Google.</span>
          </h1>
          <p className="max-w-[34rem] text-lg leading-relaxed text-muted">
            For first-time founders and student makers. Type the words your first users would search for, and AsanSEO
            turns them into a content plan and ready-to-publish articles in English or Urdu, each checked against 10
            plain-language SEO rules.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onTryExample}
              className="btn-press rounded-xl border-2 border-foreground bg-brand px-5 py-3 text-[17px] font-bold text-white shadow-[4px_4px_0_var(--foreground)] hover:bg-brand-strong dark:text-ink"
            >
              Try it with a sample startup
            </button>
            <button
              type="button"
              onClick={onStart}
              className="btn-press rounded-xl border-2 border-foreground bg-surface px-5 py-3 text-[17px] font-semibold hover:bg-brand-soft"
            >
              Start with my project
            </button>
          </div>
          <p className="text-sm text-muted">Free to try. No sign-up, and we never ask for your website password.</p>
        </div>

        <div className="relative pt-6 lg:pt-0">
          <div
            className="tape absolute -top-4 right-3 z-20 w-40 rotate-[5deg] bg-marigold px-3 pt-4 pb-3 text-center text-[#131a2e] shadow-[0_12px_20px_-12px_rgb(19_26_46/0.6)] sm:-right-5"
            aria-hidden="true"
          >
            <span className="hand block text-[1.6rem]">10 SEO checks</span>
            <span className="hand block text-lg opacity-80">English or Urdu</span>
          </div>
          <SearchScene />
          <p className="note-in mt-5 flex items-end justify-end gap-1 pe-2 text-rani [--r:-3deg]" aria-hidden="true">
            <span className="hand text-[1.45rem] sm:text-[1.7rem]">your brand-new site, climbing to #1</span>
            <ScribbleArrow className="mb-3 size-12 shrink-0 -scale-x-100 rotate-[-10deg]" />
          </p>
        </div>
      </div>
    </section>
  );
}

const SEARCHES: { text: string; ur?: boolean }[] = [
  { text: "study planner app for students" },
  { text: "free invoice generator" },
  { text: "اردو میں کوڈنگ سیکھیں", ur: true },
  { text: "split bills with roommates" },
  { text: "ai resume builder" },
  { text: "habit tracker app" },
  { text: "آن لائن ٹیوٹر", ur: true },
  { text: "portfolio website for designers" },
  { text: "mdcat prep online" },
  { text: "notion alternative" },
];

/** A strip of masking tape with example searches scrolling along it. Decorative. */
export function KeywordTicker() {
  const items = (copy: number) =>
    SEARCHES.map((s) => (
      <li key={`${copy}-${s.text}`} className={`flex shrink-0 items-center gap-3 pe-8 ${copy ? "ticker-copy" : ""}`}>
        <svg viewBox="0 0 20 20" className="size-5 shrink-0" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <path d="m13 13 4.5 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        {s.ur ? (
          <span className="urdu text-xl leading-none" dir="rtl" lang="ur">
            {s.text}
          </span>
        ) : (
          <span className="font-display text-xl font-bold tracking-tight">{s.text}</span>
        )}
        <svg viewBox="0 0 20 20" className="ms-5 size-4 shrink-0 text-rani" aria-hidden="true">
          <path d="M10 1l2.4 6.6L19 10l-6.6 2.4L10 19l-2.4-6.6L1 10l6.6-2.4z" fill="currentColor" />
        </svg>
      </li>
    ));
  return (
    <div className="overflow-hidden py-8" aria-hidden="true">
      <div className="ticker relative -left-[3%] w-[106%] -rotate-[1.5deg] border-y-2 border-[#131a2e] bg-marigold text-[#131a2e] shadow-[0_10px_20px_-14px_rgb(19_26_46/0.7)]">
        <ul className="ticker-track items-center py-3">
          {items(0)}
          {items(1)}
        </ul>
      </div>
    </div>
  );
}

const STEPS = [
  {
    Icon: IconKeywords,
    title: "Add your keywords",
    text: "The words your first users type into Google.",
    tile: "marigold",
    tilt: "-2deg",
  },
  {
    Icon: IconPlan,
    title: "Get a content plan",
    text: "Topics, each with a main guide and short articles.",
    tile: "rani",
    tilt: "1.5deg",
  },
  {
    Icon: IconArticle,
    title: "Write and score",
    text: "A full article, checked against 10 SEO rules.",
    tile: "brand",
    tilt: "-1deg",
  },
  {
    Icon: IconPublish,
    title: "Publish",
    text: "Copied and ready for WordPress, Shopify or any site.",
    tile: "teal",
    tilt: "2deg",
  },
];

export function HowItWorks() {
  return (
    <section className="grid gap-7" aria-labelledby="how-heading">
      <h2 id="how-heading" className="font-display text-3xl font-extrabold tracking-tight">
        How AsanSEO works
      </h2>
      <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ Icon, title, text, tile, tilt }, i) => (
          <li
            key={title}
            className="sticker tape relative grid content-start gap-2 rounded-sm p-5 pt-6"
            style={
              { "--tile": `var(--${tile})`, "--tile-soft": `var(--${tile}-soft)`, "--tilt": tilt } as CSSProperties
            }
          >
            <span
              className="hand pointer-events-none absolute top-3 right-4 text-[3.2rem]"
              style={{ color: `var(--${tile})` }}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <Icon className="size-12" />
            <p className="font-display text-xl leading-tight font-bold">
              <span className="sr-only">Step {i + 1}: </span>
              {title}
            </p>
            <p className="text-sm leading-snug text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
