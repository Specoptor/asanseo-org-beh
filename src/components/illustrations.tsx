/**
 * Original inline SVG illustrations for AsanSEO. Drawn in code so they
 * load instantly, follow light/dark mode via CSS variables and carry no
 * licensing questions. Decorative ones are aria-hidden.
 */

type SvgProps = { className?: string };

/** Logo: a yellow tile with a magnifying glass whose lens shows a line heading up. */
export function LogoMark({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="11" fill="var(--marigold)" stroke="#17112e" strokeWidth="2.5" />
      <circle cx="17" cy="17.5" r="7.5" fill="#fff" stroke="#17112e" strokeWidth="2.5" />
      <path d="M22.5 23 29.5 30" stroke="#17112e" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M13 20.5 16 17.5 18 19.5 21 15.5"
        fill="none"
        stroke="#ff3d8b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A cartoon rocket, for launch day. Decorative. */
export function Rocket({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 80 110" className={className} aria-hidden="true">
      <path
        d="M30 84c0 12 10 22 10 22s10-10 10-22z"
        fill="#ff7a1a"
        stroke="#17112e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M35 84c0 7 5 13 5 13s5-6 5-13z" fill="#ffd60a" />
      <path
        d="M22 62 8 80l18-4zM58 62l14 18-18-4z"
        fill="#ff3d8b"
        stroke="#17112e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 4C26 18 22 40 24 84h32c2-44-2-66-16-80z"
        fill="#fff"
        stroke="#17112e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 4c-6 6-10 13-12 20h24c-2-7-6-14-12-20z"
        fill="#ff3d8b"
        stroke="#17112e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="44" r="9" fill="#6c3cff" stroke="#17112e" strokeWidth="2.5" />
      <circle cx="37" cy="41" r="2.5" fill="#fff" opacity=".8" />
      <path d="M40 66v14" stroke="#17112e" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** A spiky yellow star burst with a label in the middle. Decorative. */
export function StarBurst({ className, label }: SvgProps & { label: string }) {
  const points = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = i % 2 ? 40 : 50;
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={points} fill="#ffd60a" stroke="#17112e" strokeWidth="2.5" strokeLinejoin="round" />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fontSize="30"
        fontWeight="800"
        fill="#17112e"
        fontFamily="var(--font-head), sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

/** A four-point sparkle. Decorative. */
export function Sparkle({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M10 0c1 5.5 4.5 9 10 10-5.5 1-9 4.5-10 10-1-5.5-4.5-9-10-10C5.5 9 9 5.5 10 0z" fill="currentColor" />
    </svg>
  );
}

/** App icon for the sample startup in the search results: a checklist with a lightning bolt. */
export function AppIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--brand)" />
      <rect x="14" y="13" width="36" height="40" rx="5" fill="#fff" />
      <path
        d="M20 24l3 3 5-6M20 34l3 3 5-6"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 24h12M32 34h12M20 45h14" stroke="#c9d1e6" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M45 38 38 49h6l-3 9 9-13h-6l3-7z"
        fill="var(--marigold)"
        stroke="var(--foreground)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A hand-drawn arrow for margin notes. Points up and to the right. */
export function ScribbleArrow({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 90 70" className={className} aria-hidden="true">
      <path
        d="M6 64C20 58 46 52 62 30 70 19 72 12 74 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M62 14 74 5 80 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- "How it works" icons (one per step, a real sequence) ---------- */

export function IconKeywords({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect
        x="4"
        y="8"
        width="24"
        height="9"
        rx="4.5"
        fill="var(--brand-soft)"
        stroke="var(--brand)"
        strokeWidth="1.6"
      />
      <rect
        x="12"
        y="20"
        width="30"
        height="9"
        rx="4.5"
        fill="var(--marigold-soft)"
        stroke="var(--marigold-ink)"
        strokeWidth="1.6"
      />
      <rect
        x="6"
        y="32"
        width="20"
        height="9"
        rx="4.5"
        fill="var(--brand-soft)"
        stroke="var(--brand)"
        strokeWidth="1.6"
      />
      <path d="M9 12.5h14M17 24.5h20M11 36.5h10" stroke="var(--ink-soft)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconPlan({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 15v7M24 22H11v8M24 22h13v8M24 22v8" stroke="var(--ink-soft)" strokeWidth="1.6" fill="none" />
      <rect x="15" y="5" width="18" height="11" rx="3" fill="var(--brand)" />
      <rect
        x="4"
        y="30"
        width="13"
        height="10"
        rx="3"
        fill="var(--brand-soft)"
        stroke="var(--brand)"
        strokeWidth="1.6"
      />
      <rect
        x="17.5"
        y="30"
        width="13"
        height="10"
        rx="3"
        fill="var(--brand-soft)"
        stroke="var(--brand)"
        strokeWidth="1.6"
      />
      <rect
        x="31"
        y="30"
        width="13"
        height="10"
        rx="3"
        fill="var(--marigold-soft)"
        stroke="var(--marigold-ink)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function IconArticle({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect
        x="6"
        y="4"
        width="28"
        height="38"
        rx="4"
        fill="var(--surface)"
        stroke="var(--ink-soft)"
        strokeWidth="1.6"
      />
      <path d="M11 12h18M11 18h14M11 24h18M11 30h10" stroke="var(--muted)" strokeWidth="1.8" strokeLinecap="round" />
      <circle
        cx="34"
        cy="33"
        r="10"
        fill="var(--surface)"
        stroke="var(--brand)"
        strokeWidth="3.4"
        strokeDasharray="56 63"
        transform="rotate(-90 34 33)"
      />
      <text x="34" y="36.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--brand)">
        90
      </text>
    </svg>
  );
}

export function IconPublish({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect
        x="4"
        y="8"
        width="40"
        height="32"
        rx="4"
        fill="var(--surface)"
        stroke="var(--ink-soft)"
        strokeWidth="1.6"
      />
      <path d="M4 15h40" stroke="var(--ink-soft)" strokeWidth="1.6" />
      <circle cx="9" cy="11.5" r="1.3" fill="var(--rani)" />
      <circle cx="13" cy="11.5" r="1.3" fill="var(--marigold)" />
      <circle cx="17" cy="11.5" r="1.3" fill="var(--brand)" />
      <path
        d="M24 34V21m-6 5.5 6-6 6 6"
        stroke="var(--brand)"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Loading scenes (shown while the plan or article is being made) ---------- */

/** Keyword chips drifting into three topic groups. */
export function ClusteringScene({ className }: SvgProps) {
  const chips = [
    { x: 8, y: 10, g: 0 },
    { x: 92, y: 6, g: 1 },
    { x: 180, y: 14, g: 2 },
    { x: 40, y: 48, g: 1 },
    { x: 140, y: 44, g: 0 },
    { x: 210, y: 56, g: 2 },
    { x: 70, y: 84, g: 2 },
    { x: 170, y: 88, g: 1 },
    { x: 14, y: 90, g: 0 },
  ];
  const groups = [30, 120, 210];
  return (
    <svg viewBox="0 0 270 150" className={className} aria-hidden="true">
      {groups.map((x, g) => (
        <rect
          key={g}
          x={x - 26}
          y="112"
          width="52"
          height="28"
          rx="8"
          fill="none"
          stroke="var(--border-strong)"
          strokeDasharray="4 3"
        />
      ))}
      {chips.map((c, i) => (
        <rect
          key={i}
          className="chip-drift"
          x={c.x}
          y={c.y}
          width="44"
          height="12"
          rx="6"
          fill={c.g === 1 ? "var(--marigold)" : "var(--brand)"}
          opacity={c.g === 2 ? 0.55 : 0.9}
          style={
            {
              "--dx": `${groups[c.g] - 22 - c.x}px`,
              "--dy": `${116 + (i % 3) * 7 - c.y}px`,
              animationDelay: `${i * 90}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </svg>
  );
}

/** A page whose lines are written in one after another. */
export function WritingScene({ className }: SvgProps) {
  const lines = [70, 92, 84, 60, 96, 78, 88, 50];
  return (
    <svg viewBox="0 0 160 150" className={className} aria-hidden="true">
      <rect
        x="20"
        y="6"
        width="120"
        height="138"
        rx="8"
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <rect x="32" y="18" width="80" height="9" rx="4.5" fill="var(--brand)" />
      {lines.map((w, i) => (
        <rect
          key={i}
          className="line-write"
          x="32"
          y={38 + i * 12}
          width={w}
          height="5"
          rx="2.5"
          fill={i === 3 ? "var(--marigold)" : "var(--muted)"}
          opacity={i === 3 ? 1 : 0.45}
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
    </svg>
  );
}
