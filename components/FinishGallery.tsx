"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { BearBadge } from "@/components/Marks";
import Zoom from "@/components/Zoom";

export type Shot = { src: string; alt: string };
export type Tint = { accent: string };

// A branded gallery for one finish: a framed photo crowned by the Bear badge, tinted to
// that finish's color. Swipe, arrow keys, arrow buttons, dots + counter, and tap-to-zoom —
// the shared gallery, rebuilt. The badge carries the brand onto the work.
export default function FinishGallery({ shots, tint, name }: { shots: Shot[]; tint: Tint; name: string }) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = shots.length;
  const go = useCallback((dir: number) => setActive((a) => (a + dir + count) % count), [count]);

  return (
    <div
      className="relative mx-auto w-full max-w-[40rem]"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${name} work`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {/* the tinted badge crowning the frame */}
      <span className="absolute -top-7 left-1/2 z-10 -translate-x-1/2">
        <BearBadge size={58} face={tint.accent} ring="rgba(247,234,208,0.5)" bear="var(--paper)" title={`${name} by Bear Builders`} />
      </span>

      <div className="frame pt-7">
        <div
          className="photo aspect-[4/3]"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
            {shots.map((s, i) => (
              <div key={s.src} className="relative h-full min-w-full" aria-hidden={i !== active} aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
                <Zoom src={s.src} alt={s.alt} focusable={i === active} className="block h-full">
                  <div className="relative h-full w-full">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 680px) 640px, 92vw" className="object-cover" />
                  </div>
                </Zoom>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ArrowButton dir={-1} tint={tint} onClick={() => go(-1)} />
      <ArrowButton dir={1} tint={tint} onClick={() => go(1)} />

      <div className="mt-5 flex flex-col items-center gap-2.5">
        <div className="flex max-w-full flex-wrap justify-center gap-1.5">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className="h-2.5 rounded-full transition-all"
              style={{ width: i === active ? 22 : 10, background: i === active ? tint.accent : "rgba(59,38,16,0.3)" }}
            />
          ))}
        </div>
        <p className="label !mb-0">
          {active + 1} / {count}
        </p>
      </div>
    </div>
  );
}

function ArrowButton({ dir, tint, onClick }: { dir: 1 | -1; tint: Tint; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "Next photo" : "Previous photo"}
      onClick={onClick}
      className={`absolute top-[calc(50%+14px)] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition-transform hover:scale-105 ${dir === 1 ? "-right-2 sm:-right-4" : "-left-2 sm:-left-4"}`}
      style={{ background: tint.accent, color: "var(--paper)" }}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={dir === 1 ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
      </svg>
    </button>
  );
}
