// The drawn pieces of the brand, as inline SVG — no images except the bear outline,
// which is their real mark (masked so it recolors). Two pieces:
//   BearMark  — the bear on its own, filled by any color.
//   BearBadge — the bear on growth rings: the logo and the "finished by Bear" seal.

type DivProps = React.HTMLAttributes<HTMLSpanElement>;

/** The bear, their real outline, filled with `color` (or the current text color). */
export function BearMark({ color, className = "", style, ...rest }: DivProps & { color?: string }) {
  return <span aria-hidden className={`bearmark ${className}`} style={{ ...(color ? { background: color } : {}), ...style }} {...rest} />;
}

/**
 * The Bear badge: growth rings (a cut-log face) with the bear at the heart.
 * `face` is the disc, `ring` the growth rings, `bear` the mark. `seal` adds the
 * "BEAR BUILDERS · EST 1993" ring text for the larger stamp on finished work.
 */
export function BearBadge({
  size = 56,
  face = "var(--deep)",
  ring = "var(--gold)",
  bear = "var(--on-deep)",
  seal = false,
  title,
  className = "",
}: {
  size?: number;
  face?: string;
  ring?: string;
  bear?: string;
  seal?: boolean;
  title?: string;
  className?: string;
}) {
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
  const bearInset = seal ? { left: "27%", right: "27%", top: "32%", bottom: "32%" } : { left: "17%", right: "17%", top: "28%", bottom: "25%" };
  return (
    <span className={`relative inline-block align-middle ${className}`} style={{ width: size, height: size }} {...a11y}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="49" fill={face} />
        {/* growth rings — slightly off-centre, like a real cut log; kept to the outer
            edge so the bear reads clearly at the heart */}
        <g fill="none" stroke={ring}>
          <circle cx="50" cy="51" r="45" strokeWidth="1.4" strokeOpacity="0.9" />
          <circle cx="49" cy="49.4" r="40" strokeWidth="1.2" strokeOpacity="0.6" />
        </g>
        {seal && (
          <>
            <defs>
              <path id="seal-top" d="M50,9 a41,41 0 0 1 0,82" fill="none" />
              <path id="seal-bot" d="M50,91 a41,41 0 0 1 0,-82" fill="none" />
            </defs>
            <text fill={ring} fontFamily="var(--font-nunito), sans-serif" fontWeight="700" fontSize="9.2" letterSpacing="2.4">
              <textPath href="#seal-top" startOffset="50%" textAnchor="middle">BEAR BUILDERS</textPath>
            </text>
            <text fill={ring} fontFamily="var(--font-nunito), sans-serif" fontWeight="700" fontSize="8" letterSpacing="3">
              <textPath href="#seal-bot" startOffset="50%" textAnchor="middle">EST · 1993</textPath>
            </text>
          </>
        )}
      </svg>
      <span className="bearmark absolute" style={{ ...bearInset, background: bear }} />
    </span>
  );
}
