import { BearMark } from "@/components/Marks";

// The hero plaque, shrunk to a section label: a little engraved wood nameplate with the
// bear burned in. The same object runs through every band, so the brand's mark threads
// the whole site instead of sitting in one place. Works on light and dark grounds.
export default function Nameplate({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center gap-2 rounded-[8px] border border-[#2a1707]/45 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2a1707] ${className}`}
      style={{
        background: "linear-gradient(104deg, #d4b687, #a9763c)",
        boxShadow: "inset 0 1px 0 rgba(255,246,222,0.5), inset 0 -2px 4px rgba(40,22,8,0.22), 0 7px 16px -10px rgba(40,24,8,0.55)",
        textShadow: "0 1px 0 rgba(255,246,222,0.32)",
      }}
    >
      <BearMark className="h-3.5 w-[18px] shrink-0 opacity-90 drop-shadow-[0_1px_0_rgba(255,246,222,0.3)]" color="#2a1707" />
      {children}
    </span>
  );
}
