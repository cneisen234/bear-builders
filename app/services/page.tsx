import type { Metadata } from "next";
import Link from "next/link";
import FinishGallery, { type Shot } from "@/components/FinishGallery";
import Nameplate from "@/components/Nameplate";
import RingField from "@/components/RingField";
import SampleBoard from "@/components/SampleBoard";
import Seam from "@/components/Seam";
import { audiences, bb, services } from "@/lib/bear-builders";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Barnwood, stains and clear coats — see our work in each, finished in our Fairview, Michigan shop and custom-matched to any color or sheen. Interior and exterior.",
};

// Each finish's own installation photos, from their site.
function shotsFor(dir: string, count: number, name: string): Shot[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/photos/${dir}/${String(i + 1).padStart(2, "0")}.webp`,
    alt: `A ${name.toLowerCase()} project finished by Bear Builders`,
  }));
}

export default function Services() {
  return (
    <>
      {/* ---- Header ---- */}
      <section className="logfield logfield-bleed bg-gradient-to-b from-wash to-paper">
        <RingField className="pointer-events-none absolute right-[-12%] top-[-34%] hidden aspect-square w-[640px] text-gold-deep opacity-[0.09] min-[820px]:block" />
        <div className="wrap py-14 min-[900px]:py-20">
          <p className="eyebrow">Services &amp; our work</p>
          <h1 className="display mt-2 max-w-[16em] text-[clamp(2.3rem,5.5vw,3.8rem)] leading-[1.02]">{bb.blurb}</h1>
          <p className="mt-5 max-w-[34rem] text-[1.1rem] text-stone">
            Three finishes — and a look at each, done in our shop. Tap any photo to see it full size.
          </p>
        </div>
      </section>

      {/* ---- A section per finish: their words, then their work ---- */}
      {services.map((s, idx) => (
        <section key={s.key} style={idx % 2 === 1 ? { background: "var(--wash)" } : undefined}>
          <div className="wrap py-16 min-[900px]:py-20">
            <div className="mx-auto max-w-[44rem] text-center">
              <SampleBoard sample={s.sample} className="mx-auto w-[158px]" />
              <h2 className="display mt-6 text-[clamp(2rem,4.5vw,3rem)] leading-[1.02]">{s.name}</h2>
              <p className="mt-3 text-[1.08rem] text-stone">{s.blurb}</p>
            </div>
            <div className="mt-14">
              <FinishGallery shots={shotsFor(s.dir, s.count, s.name)} tint={s.tint} name={s.name} />
            </div>
          </div>
        </section>
      ))}

      {/* ---- Who we finish for ---- */}
      <section className="wrap py-14">
        <div className="card flex flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6 text-center">
          <Nameplate>We finish for</Nameplate>
          {audiences.map((a) => (
            <span key={a} className="display text-[1.35rem]">
              {a}
            </span>
          ))}
          <span className="text-stone">+ distributors</span>
        </div>
      </section>

      <Seam />

      {/* ---- Any color, any sheen + CTA ---- */}
      <section className="panel-char on-dark logfield">
        <RingField className="pointer-events-none absolute right-[-10%] top-[-34%] aspect-square w-[620px] text-gold-soft opacity-[0.08]" />
        <div className="wrap grid gap-8 py-14 min-[820px]:grid-cols-[1.1fr_1fr] min-[820px]:items-center min-[900px]:py-16">
          <div>
            <Nameplate>Custom-matched</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.03] text-on-char">Any color, any sheen.</h2>
            <p className="mt-4 max-w-[34rem] text-char-haze">
              From rustic grain to a glass-like clear coat, we color-match to recreate just about any finish you want —
              and keep it identical across the whole order.
            </p>
          </div>
          <div className="min-[820px]:justify-self-end">
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn">
                Request a quote
              </Link>
              <a href={bb.phoneHref} className="btn btn-light">
                Call {bb.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
