"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { BakeryFront, IconArticle, IconKeywords, IconPlan, IconPublish, TruckBand } from "./illustrations";

const QUERY = "birthday cake karachi";

const RESULTS = [
  { id: "you", title: "Birthday Cake Karachi | Meethi Bites Bakery", url: "meethibites.pk › blog" },
  { id: "a", title: "Bakeries in Karachi: full directory listing", url: "citylistings.pk › bakeries" },
  { id: "b", title: "Where do you order cakes from? (forum thread)", url: "forum.example.pk › food" },
  { id: "c", title: "Cake delivery nationwide, order online", url: "bigchain.example.com" },
] as const;

type Phase = "typing" | "results" | "climbed";

/**
 * The hero's one animation: a Google-style search is typed, results appear,
 * and the small business's own article climbs from #4 to #1.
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
    <div className="signboard relative" role="img" aria-label="A Google search for birthday cake karachi, where the bakery's own article rises to the top result">
      <TruckBand className="block rounded-t-[14px]" />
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
                  <BakeryFront className="size-11 shrink-0" />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-background text-xs font-semibold text-muted">
                    {r.url.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs text-serp-url">{r.url}</span>
                  <span className={`block truncate text-[15px] leading-snug ${you ? "font-semibold text-serp-link" : "text-serp-link/80"}`}>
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

const STEPS = [
  { Icon: IconKeywords, title: "Add your keywords", text: "The words customers type into Google." },
  { Icon: IconPlan, title: "Get a content plan", text: "Topics, each with a main guide and short articles." },
  { Icon: IconArticle, title: "Write and score", text: "A full article, checked against 10 SEO rules." },
  { Icon: IconPublish, title: "Publish", text: "Copied and ready for WordPress or Shopify." },
];

export function Hero({ onTryExample, onStart }: { onTryExample: () => void; onStart: () => void }) {
  return (
    <section className="grid gap-10">
      <div className="hero-jaali -mx-4 grid items-center gap-8 px-4 py-6 sm:py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div className="grid gap-5">
          <h1 className="font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.02em] text-balance sm:text-[3.4rem]">
            Be the first shop they find on Google.
          </h1>
          <p className="urdu -mt-2 text-2xl text-brand" dir="rtl" lang="ur">
            گوگل پر سب سے پہلے آپ کی دکان
          </p>
          <p className="max-w-[34rem] text-lg leading-relaxed text-muted">
            Type the words your customers search for. AsanSEO turns them into a content plan and ready-to-publish
            articles in English or Urdu, then checks each one against 10 plain-language SEO rules.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onTryExample}
              className="btn-press rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-[0_3px_0_var(--brand-strong)] hover:bg-brand-strong dark:text-ink"
            >
              Try it with a sample bakery
            </button>
            <button
              type="button"
              onClick={onStart}
              className="btn-press rounded-xl border-2 border-brand px-5 py-2.5 font-semibold text-brand hover:bg-brand-soft"
            >
              Start with my business
            </button>
          </div>
          <p className="text-sm text-muted">Free to try. No sign-up, and we never ask for your website password.</p>
        </div>
        <SearchScene />
      </div>

      <ol className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4" aria-label="How AsanSEO works">
        {STEPS.map(({ Icon, title, text }, i) => (
          <li key={title} className="how-step relative grid content-start gap-2">
            <div className="flex items-center gap-3">
              <Icon className="size-12 shrink-0" />
              <span className="font-display text-sm font-bold text-brand">Step {i + 1}</span>
            </div>
            <p className="font-display text-lg leading-tight font-bold">{title}</p>
            <p className="text-sm leading-snug text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
