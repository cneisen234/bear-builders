// The sawn end of a board — a thin band of raw end-grain flecks. Sits between a card's
// finished face and its nameplate so the card reads as an actual cut board (the face is
// finished, the cut edge shows raw wood), echoing the seam dividers. Decoration.
export default function BoardEdge({ className = "" }: { className?: string }) {
  const flecks: React.ReactNode[] = [];
  let x = 3;
  for (let i = 0; x < 360; i++) {
    x += 4.5 + Math.abs(Math.sin(i * 2.3)) * 6; // uneven gaps
    const op = 0.18 + Math.abs(Math.sin(i * 1.9)) * 0.32;
    flecks.push(<line key={i} x1={x} y1={1} x2={x} y2={13} stroke="#4f3a1d" strokeWidth="1" strokeOpacity={op} />);
  }
  return (
    <svg viewBox="0 0 360 14" preserveAspectRatio="none" aria-hidden className={className}>
      <rect width="360" height="14" fill="#c6b48c" />
      {flecks}
      <rect width="360" height="1" fill="rgba(255,255,255,0.32)" />
      <rect y="13" width="360" height="1" fill="rgba(0,0,0,0.22)" />
    </svg>
  );
}
