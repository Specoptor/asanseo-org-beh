"use client";

import { isUrduScript, type ArticleIdea, type TopicMap } from "@/lib/schemas";

interface Props {
  topicMap: TopicMap;
  selected: ArticleIdea | null;
  loading: boolean;
  onWrite: (idea: ArticleIdea) => void;
}

const STAGE_LABEL = {
  awareness: "Awareness",
  consideration: "Consideration",
  decision: "Decision",
} as const;

const INTENT_LABEL = {
  informational: "Learn",
  commercial: "Compare",
  transactional: "Buy",
  navigational: "Find",
} as const;

function IdeaRow({
  idea,
  pillar,
  active,
  loading,
  onWrite,
}: {
  idea: ArticleIdea;
  pillar?: boolean;
  active: boolean;
  loading: boolean;
  onWrite: () => void;
}) {
  return (
    <li
      className={`flex flex-col gap-2 rounded-xl border p-3 transition-colors sm:flex-row sm:items-center sm:justify-between ${
        active ? "border-brand bg-brand-soft" : pillar ? "border-border-strong bg-surface" : "border-border bg-surface"
      }`}
    >
      <div className="min-w-0">
        <div className="mb-1 flex flex-wrap gap-1.5 text-xs font-semibold">
          {pillar && <span className="rounded-md bg-brand px-2 py-0.5 text-white dark:text-ink">Pillar guide</span>}
          <span className="rounded-md bg-marigold-soft px-2 py-0.5 text-marigold-ink">{INTENT_LABEL[idea.intent]}</span>
          <span className="rounded-md border border-border px-2 py-0.5 text-muted">{STAGE_LABEL[idea.funnelStage]}</span>
        </div>
        <p className={`${pillar ? "font-display text-lg leading-snug font-bold" : "font-medium"} ${isUrduScript(idea.title) ? "urdu" : ""}`} dir="auto">
          {idea.title}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted">
          Keyword: <span className="font-semibold text-foreground">{idea.primaryKeyword}</span>
          {idea.keywords.length > 1 && ` (and ${idea.keywords.length - 1} more)`}
        </p>
      </div>
      <button
        type="button"
        onClick={onWrite}
        disabled={loading}
        className="btn-press shrink-0 rounded-xl border-2 border-line bg-marigold px-3.5 py-2 text-sm font-bold text-[#17112e] shadow-[3px_3px_0_var(--line)] hover:bg-white disabled:cursor-wait disabled:opacity-50"
      >
        {active && loading ? "Writing…" : "Write article"}
      </button>
    </li>
  );
}

export function TopicMapView({ topicMap, selected, loading, onWrite }: Props) {
  const isActive = (idea: ArticleIdea) =>
    selected?.title === idea.title && selected?.primaryKeyword === idea.primaryKeyword;

  return (
    <div className="grid gap-7">
      {topicMap.topics.map((topic, i) => (
        <section key={`${topic.name}-${i}`} className="grid gap-2.5">
          <h3 className="flex items-baseline gap-2 font-display text-lg font-bold">
            <span className="text-brand">Topic {i + 1}</span>
            <span className={isUrduScript(topic.name) ? "urdu font-sans" : ""} dir="auto">
              {topic.name}
            </span>
          </h3>
          <ul className="grid">
            <IdeaRow
              idea={topic.pillar}
              pillar
              active={isActive(topic.pillar)}
              loading={loading}
              onWrite={() => onWrite(topic.pillar)}
            />
          </ul>
          {topic.supporting.length > 0 && (
            <ul className="cluster-branches grid gap-2 pt-1" aria-label={`Supporting articles for ${topic.name}`}>
              {topic.supporting.map((idea, j) => (
                <IdeaRow
                  key={`${idea.title}-${j}`}
                  idea={idea}
                  active={isActive(idea)}
                  loading={loading}
                  onWrite={() => onWrite(idea)}
                />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
