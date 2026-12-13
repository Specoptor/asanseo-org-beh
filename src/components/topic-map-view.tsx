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
      className={`flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between ${
        active ? "border-brand bg-brand-soft" : "border-border"
      } ${pillar ? "" : "sm:ms-5"}`}
    >
      <div className="min-w-0">
        <div className="mb-1 flex flex-wrap gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
          {pillar && <span className="rounded bg-brand px-1.5 py-0.5 text-white dark:text-black">Pillar</span>}
          <span className="rounded bg-brand-soft px-1.5 py-0.5 text-brand">{INTENT_LABEL[idea.intent]}</span>
          <span className="rounded border border-border px-1.5 py-0.5 text-muted">{STAGE_LABEL[idea.funnelStage]}</span>
        </div>
        <p className={`font-medium ${isUrduScript(idea.title) ? "urdu" : ""}`} dir="auto">
          {idea.title}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted">
          Keyword: <span className="font-mono">{idea.primaryKeyword}</span>
          {idea.keywords.length > 1 && ` · +${idea.keywords.length - 1} more`}
        </p>
      </div>
      <button
        type="button"
        onClick={onWrite}
        disabled={loading}
        className="shrink-0 rounded-lg border border-brand px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-white disabled:cursor-wait disabled:opacity-50 dark:hover:text-black"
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
    <div className="grid gap-5">
      {topicMap.topics.map((topic, i) => (
        <section key={`${topic.name}-${i}`} className="grid gap-2">
          <h3 className="flex gap-2 text-base font-semibold">
            <span className="text-muted">{i + 1}.</span>
            <span className={isUrduScript(topic.name) ? "urdu" : ""} dir="auto">
              {topic.name}
            </span>
          </h3>
          <ul className="grid gap-2">
            <IdeaRow
              idea={topic.pillar}
              pillar
              active={isActive(topic.pillar)}
              loading={loading}
              onWrite={() => onWrite(topic.pillar)}
            />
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
        </section>
      ))}
    </div>
  );
}
