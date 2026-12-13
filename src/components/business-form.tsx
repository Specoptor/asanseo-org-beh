"use client";

import { EXAMPLE_BUSINESS, EXAMPLE_KEYWORDS } from "@/lib/demo-data";
import { LIMITS, parseKeywords, type Business } from "@/lib/schemas";

interface Props {
  business: Business;
  keywords: string;
  loading: boolean;
  onChange: (business: Business, keywords: string) => void;
  onSubmit: () => void;
}

const inputClass =
  "w-full rounded-xl border-2 border-border-strong bg-surface px-3.5 py-2.5 text-[15px] outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand/20";

export function BusinessForm({ business, keywords, loading, onChange, onSubmit }: Props) {
  const keywordCount = parseKeywords(keywords).length;
  const set = (patch: Partial<Business>) => onChange({ ...business, ...patch }, keywords);

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Project or product name
          <input
            id="business-name"
            className={inputClass}
            value={business.name}
            onChange={(e) => set({ name: e.target.value })}
            placeholder="e.g. StudySprint"
            maxLength={LIMITS.maxTextField}
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Article language
          <select
            className={inputClass}
            value={business.language}
            onChange={(e) => set({ language: e.target.value as Business["language"] })}
          >
            <option value="en">English</option>
            <option value="ur">اردو (Urdu)</option>
          </select>
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        What does it do?
        <textarea
          className={`${inputClass} min-h-20`}
          value={business.description}
          onChange={(e) => set({ description: e.target.value })}
          placeholder="e.g. A free web app that helps university students plan study sessions and track deadlines."
          maxLength={LIMITS.maxTextField}
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        <span>
          Who is it for? <span className="font-normal text-muted">(optional)</span>
        </span>
        <input
          className={inputClass}
          value={business.audience}
          onChange={(e) => set({ audience: e.target.value })}
          placeholder="e.g. University students in Pakistan"
          maxLength={LIMITS.maxTextField}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        <span className="flex items-baseline justify-between gap-2">
          Keywords people search for
          <span className="text-xs font-normal text-muted">
            {keywordCount} / {LIMITS.maxKeywords} · one per line
          </span>
        </span>
        <textarea
          className={`${inputClass} min-h-40 leading-relaxed`}
          value={keywords}
          onChange={(e) => onChange(business, e.target.value)}
          placeholder={"study planner app\nfree study planner for students\nhow to make a study timetable"}
          required
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="btn-press rounded-2xl border-2 border-line bg-brand px-6 py-3 font-extrabold text-white shadow-[4px_4px_0_var(--line)] hover:bg-brand-strong disabled:cursor-wait disabled:opacity-60 dark:text-ink"
        >
          {loading ? "Building your plan…" : "Build my content plan"}
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...EXAMPLE_BUSINESS, language: business.language }, EXAMPLE_KEYWORDS)}
          className="btn-press rounded-2xl border-2 border-line bg-marigold px-5 py-3 font-bold text-[#17112e] shadow-[4px_4px_0_var(--line)] hover:bg-white"
        >
          Load example
        </button>
      </div>
    </form>
  );
}
