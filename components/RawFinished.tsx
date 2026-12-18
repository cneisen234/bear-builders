// The signature: one plank crossing from raw, natural wood into a stained, sheened
// finish — "Nature starts, we finish." Drawn from scratch. Used big as the hero's
// transformation band; the thin `.seam` class is its divider form elsewhere.

export default function RawFinished({ labels = true, className = "" }: { labels?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 1200 190" className={className} role="img" aria-label="A wood plank finished from raw, natural wood into a smooth, stained finish" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="rf-plank" x1="0" x2="1">
          <stop offset="0" stopColor="#c7b596" />
          <stop offset="42%" stopColor="#ac8a52" />
          <stop offset="72%" stopColor="#8a5420" />
          <stop offset="100%" stopColor="#6b3f18" />
        </linearGradient>
        <linearGradient id="rf-sheen" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fbf3de" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fbf3de" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fbf3de" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* live, natural edge on the raw end */}
      <path d="M14,34 L70,26 L52,62 L74,104 L52,146 L72,176 L50,186 L14,180 Z" fill="#b39c76" />
      <rect x="56" y="26" width="1132" height="152" rx="6" fill="url(#rf-plank)" />
      {/* grain runs the whole length — nature, continuous into the finish */}
      <g stroke="rgba(48,30,14,0.34)" fill="none" strokeWidth="1.6">
        <path d="M66,58 C360,48 720,70 1186,56" />
        <path d="M66,90 C420,82 760,100 1186,86" />
        <path d="M66,122 C340,112 720,134 1186,120" />
        <path d="M66,152 C440,144 800,160 1186,150" />
      </g>
      <ellipse cx="210" cy="104" rx="16" ry="10" fill="none" stroke="rgba(48,30,14,0.34)" strokeWidth="2" />
      {/* the raw third reads rougher and paler */}
      <rect x="56" y="26" width="300" height="152" fill="#c9b79b" opacity="0.26" />
      {/* the finished end catches the light */}
      <polygon points="860,26 980,26 930,178 810,178" fill="url(#rf-sheen)" />
      {labels && (
        <>
          <text x="110" y="16" fontFamily="var(--font-nunito), sans-serif" fontSize="13" fontWeight="700" letterSpacing="3" fill="#7a6a52">RAW</text>
          <text x="1120" y="16" textAnchor="end" fontFamily="var(--font-nunito), sans-serif" fontSize="13" fontWeight="700" letterSpacing="3" fill="#8a5a28">FINISHED</text>
        </>
      )}
    </svg>
  );
}
