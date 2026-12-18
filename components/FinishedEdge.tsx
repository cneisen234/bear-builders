// The signature's "finished" end, as the footer cap: a row of finished tongue-and-groove
// boards (the product itself — like the T&G ceiling in the hero), glossy and walnut-dark.
// A sibling of the Seam divider, not a copy: boards stand vertical, fully finished, no raw end.
export default function FinishedEdge({ className = "" }: { className?: string }) {
  const grooves = [];
  for (let x = 38; x < 1200; x += 38) {
    grooves.push(<line key={x} x1={x} x2={x} y1="0" y2="22" stroke="rgba(26,15,6,0.5)" strokeWidth="1.3" />);
    grooves.push(<line key={`b${x}`} x1={x + 1.4} x2={x + 1.4} y1="0" y2="22" stroke="rgba(251,243,222,0.12)" strokeWidth="1" />);
  }
  return (
    <div className={`relative h-[22px] w-full overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 22" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="fe-wood" x1="0" x2="1">
            <stop offset="0" stopColor="#7a451b" />
            <stop offset="0.5" stopColor="#6b3f18" />
            <stop offset="1" stopColor="#5a3413" />
          </linearGradient>
        </defs>
        <rect width="1200" height="22" fill="url(#fe-wood)" />
        {grooves}
        {/* finished sheen catching the top edge */}
        <rect width="1200" height="1.6" fill="rgba(251,243,222,0.24)" />
      </svg>
    </div>
  );
}
