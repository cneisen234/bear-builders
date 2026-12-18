import { BearMark } from "@/components/Marks";

// The hero's signature object: a finished sample plaque — the little board a prefinisher
// hands a client. Raw at one edge, finished across, the shop's mark burned into it.
// Drawn from scratch (not a photo, not a sticker). It carries the shop's real stamp:
// the bear, EST. 1993, Fairview. Mounted on the hero like a tag on finished work.
export default function SamplePlacard({ className = "" }: { className?: string }) {
  return (
    <div className={`relative select-none ${className}`} aria-hidden>
      <svg viewBox="0 0 220 150" className="block h-full w-full drop-shadow-[0_20px_34px_rgba(40,24,8,0.5)]">
        <defs>
          <linearGradient id="pl-wood" x1="0" y1="0.12" x2="1" y2="0.9">
            <stop offset="0" stopColor="#d2b485" />
            <stop offset="0.52" stopColor="#ae7e45" />
            <stop offset="1" stopColor="#84512a" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="214" height="144" rx="13" fill="url(#pl-wood)" />
        {/* grain runs the length — raw on the left, warming into the finish */}
        <g stroke="#4a2c12" fill="none" strokeOpacity="0.26">
          <path d="M8 32 C72 26,150 40,213 30" strokeWidth="1.4" />
          <path d="M8 60 C84 54,150 68,213 58" strokeWidth="1.1" />
          <path d="M8 90 C70 84,150 98,213 88" strokeWidth="1.5" />
          <path d="M8 118 C92 112,150 124,213 114" strokeWidth="1.1" />
        </g>
        <g fill="none" stroke="#2f1b0a" strokeOpacity="0.3">
          <ellipse cx="166" cy="106" rx="10" ry="6" strokeWidth="1.5" />
        </g>
        {/* the finished end catches the light */}
        <polygon points="150,3 182,3 150,147 118,147" fill="#fff6e4" opacity="0.1" />
        {/* edges: a carved highlight and a dark routed border */}
        <rect x="3" y="3" width="214" height="144" rx="13" fill="none" stroke="rgba(255,248,230,0.4)" strokeWidth="1.4" />
        <rect x="4.5" y="4.5" width="211" height="141" rx="11.5" fill="none" stroke="rgba(40,22,8,0.42)" strokeWidth="2" />
      </svg>

      {/* the shop's mark, burned into the board */}
      <div className="absolute inset-0 flex items-center gap-3 px-[8%]">
        <BearMark
          className="h-[52%] w-[31%] shrink-0 drop-shadow-[0_1px_0_rgba(255,245,220,0.4)]"
          color="#28160a"
        />
        <div className="leading-none text-[#28160a]" style={{ textShadow: "0 1px 0 rgba(255,246,222,0.32)" }}>
          <div className="display text-[1.15rem] font-bold leading-none">Est. 1993</div>
          <div className="my-1.5 h-px w-9 bg-[#28160a]/45" />
          <div className="text-[10px] font-extrabold uppercase leading-tight tracking-[0.15em]">Bear Builders</div>
          <div className="text-[9px] font-bold uppercase leading-tight tracking-[0.12em] opacity-75">Fairview, MI</div>
        </div>
      </div>
    </div>
  );
}
