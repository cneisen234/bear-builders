// A finish sample, drawn: each card's swatch is a little finished board in that finish's
// own character — weathered barnwood planks, a stained board with open grain and a knot,
// a clear-coated pine board catching the light. Real samples off the shop wall, not flat
// color chips. Decoration (aria-hidden); the card carries the words.

export type Sample = "weathered" | "stain" | "gloss";

// A gentle horizontal grain line across the board at height y.
function grain(y: number, a: number) {
  return `M-6 ${y} C70 ${y - a},150 ${y + a},230 ${y - a * 0.6} S330 ${y + a},372 ${y}`;
}

const GREYS = ["#9b8e7b", "#8a7c68", "#a89b86", "#80755f", "#948774", "#746a57", "#a1947f"];

function Weathered() {
  const out: React.ReactNode[] = [];
  let x = 0;
  for (let i = 0; x < 360; i++) {
    const w = 20 + ((i * 37) % 15); // 20–34, varied board widths
    out.push(<rect key={`p${i}`} x={x} y={0} width={w - 2} height={150} fill={GREYS[i % GREYS.length]} />);
    out.push(<rect key={`g${i}`} x={x + w - 2} y={0} width={2} height={150} fill="#564c3e" fillOpacity={0.7} />);
    // a touch of lengthwise checking on each board
    out.push(<line key={`c${i}`} x1={x + 4} y1={0} x2={x + 4} y2={150} stroke="#efe6d2" strokeWidth="0.8" strokeOpacity={0.12} />);
    x += w;
  }
  out.push(<line key="d1" x1="0" y1="46" x2="360" y2="50" stroke="#4c4335" strokeWidth="1" strokeOpacity={0.28} />);
  out.push(<line key="d2" x1="0" y1="104" x2="360" y2="99" stroke="#4c4335" strokeWidth="1" strokeOpacity={0.24} />);
  return <>{out}</>;
}

function Grained({ id, grad, line, knot }: { id: string; grad: [string, string]; line: string; knot: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={grad[0]} />
          <stop offset="1" stopColor={grad[1]} />
        </linearGradient>
      </defs>
      <rect width="360" height="150" fill={`url(#${id})`} />
      <g stroke={line} fill="none" strokeOpacity={0.32}>
        <path d={grain(24, 5)} strokeWidth="1.5" />
        <path d={grain(50, 4)} strokeWidth="1.1" />
        <path d={grain(78, 6)} strokeWidth="1.6" />
        <path d={grain(104, 4)} strokeWidth="1.1" />
        <path d={grain(130, 5)} strokeWidth="1.4" />
      </g>
      <g fill="none" stroke={knot} strokeOpacity={0.4}>
        <ellipse cx="268" cy="62" rx="13" ry="7.5" strokeWidth="2" />
        <ellipse cx="268" cy="62" rx="5.4" ry="3" strokeWidth="1.5" />
      </g>
    </>
  );
}

export default function FinishSwatch({ sample, className = "" }: { sample: Sample; className?: string }) {
  return (
    <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      {sample === "weathered" && <Weathered />}
      {sample === "stain" && <Grained id="fs-stain" grad={["#b57b3e", "#6b3d18"]} line="#3e2410" knot="#2f1b0a" />}
      {sample === "gloss" && (
        <>
          <Grained id="fs-gloss" grad={["#ecc689", "#cf9a4e"]} line="#a8702f" knot="#8a5a26" />
          {/* the clear coat catches the light */}
          <polygon points="46,0 128,0 74,150 -8,150" fill="#fff8e8" opacity={0.16} />
        </>
      )}
      {/* a soft top light and a shadow at the cut edge, on every sample */}
      <rect width="360" height="3" fill="#fff" opacity={0.14} />
      <rect y="147" width="360" height="3" fill="#000" opacity={0.16} />
    </svg>
  );
}
