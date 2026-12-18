// Growth rings — the end-grain of a log, blown up large and faint. The bear sits on
// these rings in the badge; at this scale they become the site's recurring field,
// bleeding off section corners so each band reads as cut from the same log.
// Decoration only (aria-hidden), and never meant to sit under body text.

// Organic ring radii: gaps tighten toward the bark, like a real cut log. Deterministic
// (SSR-safe), centre pushed slightly off so it never reads as a bullseye.
const RADII = [49, 45.4, 42.4, 38.1, 35.2, 31.1, 27.6, 23.2, 19.8, 15.1, 11.3, 6.4];

export default function RingField({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="none" stroke="currentColor">
        {RADII.map((r, i) => (
          <circle
            key={r}
            cx={50 + (i % 2 ? 0.9 : -0.7)}
            cy={50.5 + i * 0.32}
            r={r}
            strokeWidth={0.45 + i * 0.07}
            strokeOpacity={0.9 - i * 0.03}
          />
        ))}
      </g>
    </svg>
  );
}
