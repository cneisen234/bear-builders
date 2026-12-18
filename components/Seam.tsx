// The signature as a section divider — read as the SAWN END of the board (the cut edge
// you cross between sections), not the long face. One board runs the whole page: pass
// `progress` 0 → 1 and each seam samples a warmer slice of the raw → finished range, so
// the dividers down the page read as the same plank being finished, not repeats.

function lerp(a: string, b: string, t: number) {
  const ai = parseInt(a.slice(1), 16);
  const bi = parseInt(b.slice(1), 16);
  const ar = ai >> 16,
    ag = (ai >> 8) & 255,
    ab = ai & 255;
  const br = bi >> 16,
    bg = (bi >> 8) & 255,
    bb = bi & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

export default function Seam({ progress = 0, className = "" }: { progress?: number; className?: string }) {
  const p = Math.max(0, Math.min(1, progress));
  // left/right ends of the board, each slid from its raw tone to its finished tone.
  const left = lerp("#c6b495", "#6e4019", p);
  const right = lerp("#9a7336", "#4f2f17", p);
  const uid = `seam-${Math.round(p * 100)}`;

  // Deterministic (SSR-safe) jitter via sine, so the end-grain flecks sit irregularly
  // like a real cut instead of evenly like a ruler.
  const dark: React.ReactNode[] = [];
  const light: React.ReactNode[] = [];
  let x = 6;
  for (let i = 0; x < 1196; i++) {
    x += 9 + Math.abs(Math.sin(i * 2.17)) * 12; // uneven gaps, ~9–21
    const h = 8 + Math.abs(Math.sin(i * 1.7)) * 13; // 8–21
    const y = 18 - h / 2 + Math.sin(i * 0.9) * 2.5; // slight vertical drift
    const op = 0.12 + Math.abs(Math.sin(i * 3.1)) * 0.3;
    dark.push(<line key={i} x1={x} x2={x} y1={y} y2={y + h} stroke="#23150a" strokeWidth="1.2" strokeOpacity={op} />);
    if (i % 4 === 0) {
      light.push(<line key={i} x1={x + 1.8} x2={x + 1.8} y1={y + 2} y2={y + h - 2} stroke="#f7ead0" strokeWidth="0.8" strokeOpacity={0.12} />);
    }
  }
  return (
    <div className={`relative h-9 w-full overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 36" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={uid} x1="0" x2="1">
            <stop offset="0" stopColor={left} />
            <stop offset="1" stopColor={right} />
          </linearGradient>
        </defs>
        <rect width="1200" height="36" fill={`url(#${uid})`} />
        {dark}
        {light}
        {/* the crisp top and bottom edges of a fresh cut */}
        <rect width="1200" height="1.4" fill="rgba(255,255,255,0.2)" />
        <rect y="34.6" width="1200" height="1.4" fill="rgba(0,0,0,0.26)" />
      </svg>
    </div>
  );
}
