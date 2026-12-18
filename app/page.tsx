import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FinishCard from "@/components/FinishCard";
import { BearBadge } from "@/components/Marks";
import Nameplate from "@/components/Nameplate";
import RawFinished from "@/components/RawFinished";
import SamplePlacard from "@/components/SamplePlacard";
import RingField from "@/components/RingField";
import Seam from "@/components/Seam";
import { audiences, bb, services } from "@/lib/bear-builders";

export const metadata: Metadata = {
  title: { absolute: `${bb.shortName} · Wood Finishing in Fairview, MI` },
  description:
    "A one-stop wood prefinishing shop in Fairview, Michigan. Barnwood, stains and clear coats finished in our controlled shop and delivered ready to install. Family-run since 1993.",
};

export default function Home() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-wash to-paper">
        {/* the log-end field — rings cut from the same log the badge sits on */}
        <RingField className="pointer-events-none absolute right-[-15%] top-[-24%] hidden aspect-square w-[780px] text-gold-deep opacity-[0.11] min-[900px]:block" />
        <div className="wrap relative grid items-center gap-10 pb-14 pt-12 min-[900px]:grid-cols-[1.05fr_1fr] min-[900px]:gap-16 min-[900px]:pb-20 min-[900px]:pt-20">
          <div>
            <p className="eyebrow">Fairview, Michigan · since {bb.since}</p>
            <h1 className="display mt-2 text-[clamp(2.9rem,7vw,4.9rem)] leading-[0.98]">
              Nature starts,
              <br />
              we <span className="text-gold-deep">finish.</span>
            </h1>
            <p className="mt-5 max-w-[30rem] text-[1.1rem] text-stone">
              {bb.blurb} Stained, sealed and ready to install.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/services" className="btn">
                See our work
              </Link>
              <Link href="/why-prefinishing" className="btn btn-line">
                Why prefinishing?
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1.5 text-[14px] text-stone">
              {services.map((s) => (
                <span key={s.key}>
                  <b className="font-bold text-ink">{s.name}</b>
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] min-[900px]:mx-0">
            <div className="frame rotate-[1.3deg]">
              <div className="photo aspect-[5/4]">
                <Image
                  src="/photos/ceiling-pine.webp"
                  alt="A finished tongue-and-groove pine ceiling with a recessed light, over a wall of windows."
                  fill
                  sizes="(min-width: 900px) 470px, 92vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
            </div>
            <SamplePlacard className="absolute bottom-14 -left-7 w-[188px] rotate-[-5deg] min-[900px]:-left-10 min-[900px]:w-[206px]" />
          </div>
        </div>
      </section>

      {/* ---- The transformation (the signature) ---- */}
      <section className="logfield grain bg-honey">
        <RingField className="pointer-events-none absolute bottom-[-42%] left-[-13%] hidden aspect-square w-[600px] text-gold-deep opacity-[0.08] min-[820px]:block" />
        <div className="wrap py-12 min-[900px]:py-16">
          <div className="grid items-center gap-8 min-[820px]:grid-cols-[1fr_1.15fr]">
            <div>
              <Nameplate>What we do</Nameplate>
              <h2 className="display mt-2 text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05]">
                We take raw wood and finish it.
              </h2>
              <p className="mt-4 max-w-[34rem] text-stone">
                Send us the lumber and the look you&apos;re after. We take it from raw to finished and send it back ready
                to hang.
              </p>
            </div>
            <RawFinished className="w-full" />
          </div>
        </div>
      </section>

      <Seam progress={0.18} />

      {/* ---- The three finishes ---- */}
      <section className="panel-char on-dark logfield grain-dark">
        <RingField className="pointer-events-none absolute right-[-11%] top-[-34%] aspect-square w-[680px] text-gold-soft opacity-[0.09]" />
        <div className="wrap py-14 min-[900px]:py-16">
          <div className="max-w-[40rem]">
            <Nameplate>What we finish</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.05] text-on-char">
              Barnwood, stains and clear coat.
            </h2>
            <div className="mt-4 h-[3px] w-16 rounded bg-gold/70" />
          </div>
          <div className="mt-9 grid gap-5 min-[760px]:grid-cols-3">
            {services.map((s) => (
              <FinishCard key={s.key} name={s.name} blurb={s.blurb} sample={s.sample} accent={s.tint.accent} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/services" className="btn btn-light">
              See all services
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Why prefinishing teaser ---- */}
      <section className="panel-deep on-dark logfield grain-dark">
        <RingField className="pointer-events-none absolute bottom-[-46%] left-[-13%] aspect-square w-[620px] text-gold-soft opacity-[0.08]" />
        <div className="wrap grid gap-8 py-14 min-[820px]:grid-cols-[1.1fr_1fr] min-[820px]:items-center min-[900px]:py-16">
          <div>
            <Nameplate>Why prefinishing</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05] text-on-deep">
              No mess, no fumes, no sanding on site.
            </h2>
            <p className="mt-4 max-w-[34rem] text-deep-haze">
              We control the humidity, temperature and the wood&apos;s moisture while we work, so the color and finish
              come out even across every piece.
            </p>
            <Link href="/why-prefinishing" className="btn mt-7">
              Why it&apos;s better
            </Link>
          </div>
          <ul className="grid gap-3 text-on-deep/90 sm:grid-cols-2 min-[820px]:grid-cols-1">
            {["Finished off your job site", "Custom color-matching", "Built to resist warping", "Every panel inspected"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <BearBadge size={30} className="shrink-0" bear="var(--on-deep)" face="transparent" ring="var(--gold-soft)" />
                <span className="font-semibold">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Seam progress={0.78} />

      {/* ---- Our work preview ---- */}
      <section className="logfield grain bg-toffee">
        <RingField className="pointer-events-none absolute right-[-11%] top-[-36%] hidden aspect-square w-[560px] text-gold-deep opacity-[0.07] min-[760px]:block" />
        <div className="wrap py-14 min-[900px]:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[36rem]">
            <Nameplate>Our work</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.05]">
              Finished and installed.
            </h2>
          </div>
          <Link href="/services" className="btn btn-line">
            See the gallery
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 min-[760px]:grid-cols-4">
          {[
            { src: "/photos/cabin-living.webp", alt: "A cathedral pine ceiling over a cabin living room with a stone fireplace." },
            { src: "/photos/live-edge-vanity.webp", alt: "A live-edge wood vanity top with a vessel sink and whitewashed pine walls." },
            { src: "/photos/barn-barnwood.webp", alt: "A red barn with a weathered barnwood soffit and snow on the ground." },
            { src: "/photos/vaulted-ceiling.webp", alt: "A vaulted pine ceiling with a wrought-iron wagon-wheel chandelier." },
          ].map((p) => (
            <figure key={p.src} className="frame">
              <div className="photo aspect-square">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 760px) 23vw, 45vw" className="object-cover" />
              </div>
            </figure>
          ))}
          </div>
        </div>
      </section>

      {/* ---- Who we serve ---- */}
      <section className="wrap pb-6">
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

      {/* ---- Close ---- */}
      <section className="wrap pb-16 pt-6 min-[900px]:pb-20">
        <div className="panel-char on-dark logfield grain-dark rounded-[var(--radius)] px-6 py-12 text-center min-[900px]:py-14">
          <RingField className="pointer-events-none absolute left-1/2 top-[-55%] aspect-square w-[520px] -translate-x-1/2 text-gold-soft opacity-[0.1]" />
          <div className="ringfield-front">
            <h2 className="display text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.05] text-on-char">
              Ready to finish your project?
            </h2>
            <p className="mx-auto mt-3 max-w-[34rem] text-char-haze">
              Tell us what you&apos;re building and the finish you want, and we&apos;ll get you a quote.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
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
