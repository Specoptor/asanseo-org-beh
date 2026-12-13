"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import {
  AppIcon,
  IconArticle,
  IconKeywords,
  IconPlan,
  IconPublish,
  Rocket,
  ScribbleArrow,
  Sparkle,
  StarBurst,
} from "./illustrations";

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
      <div className="flex items-center gap-3 border-b-2 border-line bg-marigold px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="size-3 rounded-full border-[1.5px] border-line bg-rani" />
          <span className="size-3 rounded-full border-[1.5px] border-line bg-white" />
          <span className="size-3 rounded-full border-[1.5px] border-line bg-teal" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md border-[1.5px] border-line bg-white px-3 py-1 font-mono text-xs text-[#5d5680]">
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
                    you ? "border-2 border-line bg-marigold text-[#17112e]" : "bg-background text-muted"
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

/** The violet launch block: headline, actions, the search scene and its stickers. */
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
    <section className="hero-block">
      <Sparkle className="twinkle absolute top-28 left-[6%] size-5 text-marigold" />
      <Sparkle className="twinkle absolute top-[62%] left-[44%] hidden size-4 text-white [animation-delay:-1s] lg:block" />
      <Sparkle className="twinkle absolute right-[4%] bottom-16 size-6 text-marigold [animation-delay:-1.7s]" />

      <div className="relative mx-auto grid w-full max-w-5xl gap-8 px-4 pt-5 pb-16 sm:pt-7 sm:pb-24">
        {header}
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-16 pt-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pt-8">
          <div className="relative grid gap-6">
            <Rocket className="floaty absolute -top-14 right-2 hidden w-16 [--r:18deg] xl:block" />
            <span className="w-fit -rotate-2 rounded-full border-2 border-line bg-teal px-3.5 py-1 text-sm font-bold text-[#17112e] shadow-[3px_3px_0_var(--line)]">
              For student founders and first-time makers
            </span>
            <h1 className="font-display text-[2.7rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-[3.9rem]">
              You shipped it. Now get it <span className="marker">found on Google.</span>
            </h1>
            <p className="max-w-[34rem] text-lg leading-relaxed text-white/85">
              Type the words your first users would search for. AsanSEO turns them into a content plan and
              ready-to-publish articles in English or Urdu, each checked against 10 plain-language SEO rules.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={onTryExample}
                className="btn-press rounded-2xl border-2 border-line bg-marigold px-5 py-3 text-base font-extrabold text-[#17112e] shadow-[5px_5px_0_var(--line)] hover:bg-white"
              >
                Try it with a sample startup
              </button>
              <button
                type="button"
                onClick={onStart}
                className="btn-press rounded-2xl border-2 border-line bg-white px-5 py-3 text-base font-bold text-[#17112e] shadow-[5px_5px_0_var(--line)] hover:bg-rani-soft"
              >
                Start with my project
              </button>
            </div>
            <p className="text-sm text-white/75">
              Free to try. No sign-up, and we never ask for your website password.
            </p>
          </div>

          <div className="relative">
            <StarBurst
              label="#1"
              className="floaty absolute -top-12 -right-3 z-20 w-24 [--r:12deg] sm:-right-8 sm:w-28"
            />
            <div className="absolute top-[42%] -left-12 z-20 hidden size-[88px] -rotate-12 place-items-center lg:grid rounded-full border-2 border-line bg-rani text-center text-[#17112e] shadow-[4px_4px_0_var(--line)]">
              <span className="font-display text-sm leading-tight font-extrabold">
                10 SEO
                <br />
                checks
              </span>
            </div>
            <SearchScene />
            <p
              className="note-in mt-9 flex items-end justify-end gap-1 pe-1 text-marigold [--r:-3deg]"
              aria-hidden="true"
            >
              <span className="hand text-[1.5rem] sm:text-[1.8rem]">your brand-new site, climbing to #1</span>
              <ScribbleArrow className="mb-3 size-12 shrink-0 rotate-[-10deg] -scale-x-100" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const SEARCHES_A: { text: string; ur?: boolean }[] = [
  { text: "study planner app for students" },
  { text: "free invoice generator" },
  { text: "اردو میں کوڈنگ سیکھیں", ur: true },
  { text: "split bills with roommates" },
  { text: "ai resume builder" },
];
const SEARCHES_B: { text: string; ur?: boolean }[] = [
  { text: "habit tracker app" },
  { text: "آن لائن ٹیوٹر", ur: true },
  { text: "portfolio website for designers" },
  { text: "mdcat prep online" },
  { text: "notion alternative" },
];

function TapeItems({ items, copy }: { items: typeof SEARCHES_A; copy: number }) {
  return items.map((s) => (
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
      <Sparkle className="ms-5 size-4 shrink-0" />
    </li>
  ));
}

/** Two crossing strips of tape with example searches scrolling in opposite directions. Decorative. */
export function KeywordTicker() {
  const strip = (items: typeof SEARCHES_A, reverse: boolean) => (
    <ul className={`ticker-track items-center py-3 ${reverse ? "reverse" : ""}`}>
      <TapeItems items={[...items, ...items]} copy={0} />
      <TapeItems items={[...items, ...items]} copy={1} />
    </ul>
  );
  return (
    <div className="ticker relative -mt-6 h-36 overflow-hidden" aria-hidden="true">
      <div className="absolute top-9 -left-[5%] w-[110%] rotate-[2.5deg] border-y-2 border-line bg-marigold text-[#17112e]">
        {strip(SEARCHES_B, true)}
      </div>
      <div className="absolute top-12 -left-[5%] w-[110%] -rotate-[2deg] border-y-2 border-line bg-rani text-[#17112e] shadow-[0_8px_0_rgb(23_17_46/0.15)]">
        {strip(SEARCHES_A, false)}
      </div>
    </div>
  );
}

/** Feature showcase: one bright card per real feature, each with a tiny working-looking preview. */
export function Features() {
  return (
    <section className="grid gap-8" aria-labelledby="features-heading">
      <div className="grid gap-2">
        <h2
          id="features-heading"
          className="font-display text-[2.2rem] leading-tight font-extrabold tracking-tight sm:text-5xl"
        >
          Everything a brand-new site needs
        </h2>
        <p className="max-w-xl text-lg text-muted">
          Built for people who can ship an app but have never done SEO. No jargon, no agency prices.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="pop grid gap-5 rounded-3xl bg-marigold p-6 text-[#17112e] [--pop:var(--line)] sm:grid-cols-[auto_1fr] sm:items-center lg:col-span-2">
          <div className="relative grid size-32 place-items-center rounded-full border-2 border-line bg-white">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#efe9ff" strokeWidth="11" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#6c3cff"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="226 252"
              />
            </svg>
            <span className="font-display text-4xl font-extrabold">90</span>
          </div>
          <div className="grid gap-2">
            <h3 className="font-display text-2xl font-extrabold">10 plain-language SEO checks</h3>
            <p className="text-[15px] leading-snug">
              Every article gets a score out of 100, and each rule tells you what to fix in normal words.
            </p>
            <ul className="mt-1 grid gap-1.5 text-sm font-semibold">
              {["Keyword in the title", "Clear structure", "Clean URL slug"].map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full border-2 border-line bg-teal text-[11px]">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="pop grid content-start gap-4 rounded-3xl bg-rani p-6 text-[#17112e] [--pop:var(--line)]">
          <h3 className="font-display text-2xl font-extrabold">English or Urdu</h3>
          <p className="text-[15px] leading-snug">Write for the language your users actually search in.</p>
          <div className="grid gap-2.5 text-[#17112e]">
            <span className="rounded-xl border-2 border-line bg-white px-3 py-2 text-sm font-semibold">
              Study Planner App: The Complete Guide
            </span>
            <span
              className="urdu rounded-xl border-2 border-line bg-white px-3 py-1 text-base leading-[2]"
              dir="rtl"
              lang="ur"
            >
              مکمل گائیڈ: study planner app
            </span>
          </div>
        </article>

        <article className="pop grid content-start gap-4 rounded-3xl bg-teal p-6 text-[#17112e] [--pop:var(--line)]">
          <h3 className="font-display text-2xl font-extrabold">A real content plan</h3>
          <p className="text-[15px] leading-snug">
            Keywords grouped into topics: one big guide, plus short articles that link to it.
          </p>
          <div className="grid gap-2 text-sm font-semibold">
            <span className="w-fit rounded-lg border-2 border-line bg-white px-3 py-1.5">Pillar guide</span>
            <div className="ms-4 grid gap-2 border-s-2 border-line ps-4">
              <span className="w-fit rounded-lg border-2 border-line bg-white/70 px-3 py-1">How-to article</span>
              <span className="w-fit rounded-lg border-2 border-line bg-white/70 px-3 py-1">Comparison</span>
            </div>
          </div>
        </article>

        <article className="pop grid gap-5 rounded-3xl bg-hero p-6 text-white [--pop:var(--rani)] sm:grid-cols-[1fr_auto] sm:items-center lg:col-span-2">
          <div className="grid gap-2">
            <h3 className="font-display text-2xl font-extrabold">Publish without passwords</h3>
            <p className="text-[15px] leading-snug text-white/85">
              AsanSEO copies the finished article and opens your WordPress or Shopify editor. Paste, check, publish. It
              never asks for your website password.
            </p>
            <p className="text-[15px] leading-snug text-white/85">
              No made-up facts either: anything only you know becomes a{" "}
              <mark className="placeholder">[add your pricing details]</mark> note to fill in.
            </p>
          </div>
          <div className="grid gap-2 sm:w-48" aria-hidden="true">
            {["WordPress", "Shopify", "Any website"].map((p, i) => (
              <span
                key={p}
                className={`rounded-xl border-2 border-line px-3 py-2 text-center text-sm font-bold ${i === 0 ? "bg-marigold text-[#17112e]" : "bg-white/15"}`}
              >
                {p}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

const STEPS = [
  {
    Icon: IconKeywords,
    title: "Add your keywords",
    text: "The words your first users type into Google.",
    tile: "marigold",
    tilt: "-1.5deg",
  },
  {
    Icon: IconPlan,
    title: "Get a content plan",
    text: "Topics, each with a main guide and short articles.",
    tile: "rani",
    tilt: "1deg",
  },
  {
    Icon: IconArticle,
    title: "Write and score",
    text: "A full article, checked against 10 SEO rules.",
    tile: "teal",
    tilt: "-1deg",
  },
  {
    Icon: IconPublish,
    title: "Publish",
    text: "Copied and ready for WordPress, Shopify or any site.",
    tile: "brand",
    tilt: "1.5deg",
  },
];

export function HowItWorks() {
  return (
    <section className="grid gap-8" aria-labelledby="how-heading">
      <h2
        id="how-heading"
        className="font-display text-[2.2rem] leading-tight font-extrabold tracking-tight sm:text-5xl"
      >
        From keywords to published in 4 steps
      </h2>
      <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ Icon, title, text, tile, tilt }, i) => (
          <li
            key={title}
            className="pop relative grid content-start gap-2 rounded-3xl bg-surface p-5 pt-7"
            style={{ "--pop": `var(--${tile})`, transform: `rotate(${tilt})` } as CSSProperties}
          >
            <span
              className="absolute -top-5 left-5 grid size-11 place-items-center rounded-full border-2 border-line font-display text-xl font-extrabold text-[#17112e]"
              style={{
                background: tile === "brand" ? "var(--brand)" : `var(--${tile})`,
                color: tile === "brand" ? "#fff" : undefined,
              }}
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
