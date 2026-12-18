import BoardEdge from "@/components/BoardEdge";
import FinishSwatch from "@/components/FinishSwatch";

// A finish, shown as a sample board: the finished face up top, the sawn end-grain edge
// across the middle, then a grained nameplate carrying a finish-colour chip and the name.
// The card itself is the board — not a plain box with a picture in it.
type Sample = "weathered" | "stain" | "gloss";

export default function FinishCard({
  name,
  blurb,
  sample,
  accent,
  className = "",
}: {
  name: string;
  blurb: string;
  sample: Sample;
  accent: string;
  className?: string;
}) {
  return (
    <article className={`card flex flex-col overflow-hidden ${className}`}>
      <FinishSwatch sample={sample} className="h-36 w-full" />
      <BoardEdge className="h-3.5 w-full" />
      <div className="grain relative flex flex-1 flex-col px-5 py-5">
        <div className="flex items-center gap-2.5">
          <span
            className="h-4 w-4 shrink-0 rounded-[3px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]"
            style={{ background: accent }}
            aria-hidden
          />
          <h3 className="display text-[1.3rem] leading-none">{name}</h3>
        </div>
        <p className="mt-2.5 text-[15px] leading-relaxed text-stone">{blurb}</p>
      </div>
    </article>
  );
}
