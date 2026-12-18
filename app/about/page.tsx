import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BearBadge, BearMark } from "@/components/Marks";
import Nameplate from "@/components/Nameplate";
import RingField from "@/components/RingField";
import Seam from "@/components/Seam";
import { bb, purchaseLine, roots, whyBearBuilders } from "@/lib/bear-builders";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bear Builders is a family-owned wood finishing shop in Fairview, Michigan. Lew and Deb Krupinski started in log-home construction in 1993 and have been prefinishing wood ever since.",
};

export default function About() {
  // Lead the "Why" with their own opening line, then their three supporting points.
  const [whyLead, ...whySupport] = whyBearBuilders;
  const whyLeadOpener = "To us, the choice is obvious.";
  const whyLeadRest = whyLead.startsWith(whyLeadOpener) ? whyLead.slice(whyLeadOpener.length).trim() : whyLead;
  const whyPoints = [
    { label: "Quality", body: whySupport[0] },
    { label: "Options", body: whySupport[1] },
    { label: "Turnaround", body: whySupport[2] },
  ];

  return (
    <>
      {/* ---- Our roots ---- */}
      <section className="bg-gradient-to-b from-wash to-paper">
        <div className="wrap grid items-center gap-10 py-14 min-[820px]:grid-cols-[1.05fr_1fr] min-[820px]:gap-16 min-[900px]:py-20">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="display mt-2 text-[clamp(2.3rem,5.5vw,3.8rem)] leading-[1.02]">Our roots</h1>
            <p className="mt-5 max-w-[34rem] text-[1.08rem] leading-relaxed text-stone">{roots}</p>
            <p className="mt-6 flex items-center gap-3 font-semibold text-ink">
              <BearBadge size={30} className="shrink-0" />
              {bb.owners} · Family-owned since {bb.since}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] min-[820px]:mx-0">
            <div className="frame -rotate-[1.3deg]">
              <div className="photo aspect-[4/5]">
                <Image
                  src="/photos/log-barn-doors.webp"
                  alt="Log-home entry doors with an X-brace pattern, finished by Bear Builders."
                  fill
                  sizes="(min-width: 820px) 460px, 92vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute -bottom-5 -right-5">
              <BearBadge size={76} title="Bear Builders, est. 1993" />
            </span>
          </div>
        </div>
      </section>

      {/* ---- Why Bear Builders ---- */}
      <section className="bg-wash">
        <div className="wrap py-16 min-[900px]:py-24">
          <div className="max-w-[46rem]">
            <h2 className="display text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.05]">Why Bear Builders?</h2>
            <p className="display mt-6 text-[clamp(1.5rem,3.4vw,2.15rem)] leading-[1.14] text-gold-deep">
              {whyLeadOpener}
            </p>
            <p className="mt-4 text-[1.08rem] leading-relaxed text-stone">{whyLeadRest}</p>
          </div>

          <ul className="mt-12 grid gap-x-10 gap-y-9 min-[720px]:grid-cols-3">
            {whyPoints.map((pt) => (
              <li key={pt.label}>
                <div className="flex items-center gap-2.5">
                  <BearMark className="h-5 w-5" color="var(--gold-deep)" />
                  <span className="label">{pt.label}</span>
                </div>
                <p className="mt-3 border-t-2 border-gold/45 pt-4 leading-relaxed text-stone">{pt.body}</p>
              </li>
            ))}
          </ul>

          <Link href="/services" className="btn btn-line mt-11">
            See our work
          </Link>
        </div>
      </section>

      <Seam />

      {/* ---- CTA ---- */}
      <section className="panel-char on-dark logfield">
        <RingField className="pointer-events-none absolute right-[-10%] top-[-34%] aspect-square w-[620px] text-gold-soft opacity-[0.08]" />
        <div className="wrap grid gap-8 py-14 min-[820px]:grid-cols-[1.1fr_1fr] min-[820px]:items-center min-[900px]:py-16">
          <div>
            <Nameplate>Purchase</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.03] text-on-char">{purchaseLine}</h2>
          </div>
          <div className="min-[820px]:justify-self-end">
            <div className="flex flex-wrap gap-3">
              <a href={bb.phoneHref} className="btn">
                Call {bb.phone}
              </a>
              <Link href="/contact" className="btn btn-light">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
