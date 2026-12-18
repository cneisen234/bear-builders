import type { Metadata } from "next";
import Link from "next/link";
import { BearBadge } from "@/components/Marks";
import Nameplate from "@/components/Nameplate";
import RingField from "@/components/RingField";
import Seam from "@/components/Seam";
import { whyPrefinishing } from "@/lib/bear-builders";

export const metadata: Metadata = {
  title: "Why Prefinishing",
  description:
    "Why have your wood prefinished? No fumes on your site, lower cost, ready to install, built to last, endless color and sheen options — every panel inspected before it leaves our Fairview, Michigan shop.",
};

export default function WhyPrefinishing() {
  return (
    <>
      {/* ---- Header ---- */}
      <section className="logfield logfield-bleed bg-gradient-to-b from-wash to-paper">
        <RingField className="pointer-events-none absolute right-[-12%] top-[-34%] hidden aspect-square w-[640px] text-gold-deep opacity-[0.09] min-[820px]:block" />
        <div className="wrap py-14 min-[900px]:py-20">
          <p className="eyebrow">Why prefinishing</p>
          <h1 className="display mt-2 text-[clamp(2.3rem,5.5vw,3.8rem)] leading-[1.02]">Why prefinishing?</h1>
          <p className="mt-5 max-w-[34rem] text-[1.1rem] text-stone">Cleaner, more affordable, and ready to install.</p>
        </div>
      </section>

      {/* ---- The benefits, in their words ---- */}
      <section className="wrap pb-16 pt-6 min-[900px]:pb-20">
        <ul>
          {whyPrefinishing.map((b) => (
            <li
              key={b.title}
              className="grid gap-4 border-t border-line py-9 first:border-t-0 first:pt-0 min-[760px]:grid-cols-[1fr_1.7fr] min-[760px]:gap-12"
            >
              <div className="flex items-center gap-3.5">
                <BearBadge size={40} className="shrink-0" />
                <h2 className="display text-[1.5rem] leading-[1.1]">{b.title}</h2>
              </div>
              <p className="max-w-[40rem] leading-relaxed text-stone">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Seam />

      {/* ---- CTA ---- */}
      <section className="panel-char on-dark logfield">
        <RingField className="pointer-events-none absolute right-[-10%] top-[-34%] aspect-square w-[620px] text-gold-soft opacity-[0.08]" />
        <div className="wrap grid gap-8 py-14 min-[820px]:grid-cols-[1.1fr_1fr] min-[820px]:items-center min-[900px]:py-16">
          <div>
            <Nameplate>Get started</Nameplate>
            <h2 className="display mt-2 text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.03] text-on-char">
              See what prefinishing can do for your project.
            </h2>
            <p className="mt-4 max-w-[34rem] text-char-haze">
              Tell us what you&apos;re building and the finish you want, and we&apos;ll get you a quote.
            </p>
          </div>
          <div className="min-[820px]:justify-self-end">
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn">
                Request a quote
              </Link>
              <Link href="/services" className="btn btn-light">
                See our work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
