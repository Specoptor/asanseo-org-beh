/**
 * Original inline SVG illustrations for AsanSEO. Drawn in code so they
 * load instantly, follow light/dark mode via CSS variables and carry no
 * licensing questions. Decorative ones are aria-hidden.
 */

type SvgProps = { className?: string };

/** Logo: a little shop signboard with a magnifying glass, hung from two hooks. */
export function LogoMark({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M12 3v6M28 3v6" stroke="var(--ink-soft)" strokeWidth="2" strokeLinecap="round" />
      <rect x="3" y="8" width="34" height="27" rx="7" fill="var(--brand)" />
      <rect x="6" y="11" width="28" height="21" rx="5" fill="none" stroke="var(--marigold)" strokeWidth="1.6" strokeDasharray="2.5 2" />
      <circle cx="18" cy="20" r="6" fill="none" stroke="#fff" strokeWidth="2.6" />
      <path d="m22.5 24.5 5 5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="18" cy="20" r="2" fill="var(--marigold)" />
    </svg>
  );
}

/** A tiny Karachi bakery shopfront: striped awning, Urdu signboard, cake in the window. */
export function BakeryFront({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="var(--marigold-soft)" />
      <rect x="9" y="24" width="46" height="34" rx="2" fill="#fff" stroke="var(--ink-soft)" strokeWidth="1.5" />
      <rect x="11" y="14" width="42" height="9" rx="2" fill="var(--brand)" />
      <text x="32" y="21" textAnchor="middle" fontSize="6.5" fill="#fff" fontFamily="var(--font-urdu), serif">
        میٹھی بائٹس
      </text>
      {/* scalloped awning */}
      <path
        d="M7 24h50v5a4 4 0 0 1-7 0 4 4 0 0 1-7 0 4 4 0 0 1-7 0 4 4 0 0 1-8 0 4 4 0 0 1-7 0 4 4 0 0 1-7 0 4 4 0 0 1-7 0z"
        fill="var(--rani)"
      />
      <path d="M14 24v5M28 24v5M36 24v5M50 24v5" stroke="#fff" strokeWidth="4" opacity=".9" />
      {/* window with a cake */}
      <rect x="14" y="35" width="22" height="17" rx="2" fill="var(--brand-soft)" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <rect x="19" y="44" width="12" height="6" rx="1.5" fill="var(--marigold)" />
      <rect x="21" y="40" width="8" height="4.5" rx="1.2" fill="#f7c6d9" />
      <path d="M25 37.5v2.5" stroke="var(--rani)" strokeWidth="1.2" strokeLinecap="round" />
      {/* door */}
      <rect x="40" y="35" width="10" height="23" rx="1.5" fill="var(--brand)" />
      <circle cx="47.5" cy="47" r="1" fill="var(--marigold)" />
    </svg>
  );
}

/**
 * A strip in the spirit of Pakistani truck art: rani-pink scallops, marigold
 * dots and green leaves, repeated across the width.
 */
export function TruckBand({ className }: SvgProps) {
  return (
    <svg className={className} height="14" width="100%" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id="truck-band" width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="var(--brand)" />
          <path d="M0 0h28v4a7 7 0 0 1-14 0 7 7 0 0 1-14 0z" fill="var(--rani)" />
          <circle cx="7" cy="9.5" r="2.2" fill="var(--marigold)" />
          <path d="M19 12c0-3.5 2.5-5 5-5-0.2 3-2.2 5-5 5z" fill="#7fd6a6" />
          <circle cx="21" cy="3" r="1.2" fill="#fff" />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill="url(#truck-band)" />
    </svg>
  );
}

/* ---------- "How it works" icons (one per step, a real sequence) ---------- */

export function IconKeywords({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="8" width="24" height="9" rx="4.5" fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth="1.6" />
      <rect x="12" y="20" width="30" height="9" rx="4.5" fill="var(--marigold-soft)" stroke="var(--marigold-ink)" strokeWidth="1.6" />
      <rect x="6" y="32" width="20" height="9" rx="4.5" fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth="1.6" />
      <path d="M9 12.5h14M17 24.5h20M11 36.5h10" stroke="var(--ink-soft)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconPlan({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 15v7M24 22H11v8M24 22h13v8M24 22v8" stroke="var(--ink-soft)" strokeWidth="1.6" fill="none" />
      <rect x="15" y="5" width="18" height="11" rx="3" fill="var(--brand)" />
      <rect x="4" y="30" width="13" height="10" rx="3" fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth="1.6" />
      <rect x="17.5" y="30" width="13" height="10" rx="3" fill="var(--brand-soft)" stroke="var(--brand)" strokeWidth="1.6" />
      <rect x="31" y="30" width="13" height="10" rx="3" fill="var(--marigold-soft)" stroke="var(--marigold-ink)" strokeWidth="1.6" />
    </svg>
  );
}

export function IconArticle({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="6" y="4" width="28" height="38" rx="4" fill="var(--surface)" stroke="var(--ink-soft)" strokeWidth="1.6" />
      <path d="M11 12h18M11 18h14M11 24h18M11 30h10" stroke="var(--muted)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="34" cy="33" r="10" fill="var(--surface)" stroke="var(--brand)" strokeWidth="3.4" strokeDasharray="56 63" transform="rotate(-90 34 33)" />
      <text x="34" y="36.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--brand)">90</text>
    </svg>
  );
}

export function IconPublish({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="8" width="40" height="32" rx="4" fill="var(--surface)" stroke="var(--ink-soft)" strokeWidth="1.6" />
      <path d="M4 15h40" stroke="var(--ink-soft)" strokeWidth="1.6" />
      <circle cx="9" cy="11.5" r="1.3" fill="var(--rani)" />
      <circle cx="13" cy="11.5" r="1.3" fill="var(--marigold)" />
      <circle cx="17" cy="11.5" r="1.3" fill="var(--brand)" />
      <path d="M24 34V21m-6 5.5 6-6 6 6" stroke="var(--brand)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
        <rect key={g} x={x - 26} y="112" width="52" height="28" rx="8" fill="none" stroke="var(--border-strong)" strokeDasharray="4 3" />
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
      <rect x="20" y="6" width="120" height="138" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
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
