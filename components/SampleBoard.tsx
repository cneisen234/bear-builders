import BoardEdge from "@/components/BoardEdge";
import FinishSwatch, { type Sample } from "@/components/FinishSwatch";

// A physical finish sample — the little board a prefinisher holds up next to the work:
// the finished face, the raw sawn edge below it, and a drilled hang-hole in the corner.
// Shown tilted so it reads as a real piece, not a chip.
export default function SampleBoard({ sample, className = "" }: { sample: Sample; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[11px] border border-[#3a2208]/45 ${className}`}
      style={{
        boxShadow:
          "inset 0 1px 0 rgba(255,246,222,0.35), inset 0 -2px 4px rgba(40,22,8,0.3), 0 18px 30px -18px rgba(40,24,8,0.6)",
      }}
      aria-hidden
    >
      <FinishSwatch sample={sample} className="h-[90px] w-full" />
      <BoardEdge className="h-3 w-full" />
      {/* drilled hang-hole */}
      <span
        className="absolute left-3 top-3 h-3.5 w-3.5 rounded-full bg-[#1c0f05]"
        style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.7), 0 1px 0 rgba(255,246,222,0.3)" }}
      />
    </div>
  );
}
