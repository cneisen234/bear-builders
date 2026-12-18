import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Nameplate from "@/components/Nameplate";
import RingField from "@/components/RingField";
import { bb, carpenterReferral } from "@/lib/bear-builders";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote for wood prefinishing — barnwood, stains and clear coats, finished in our Fairview, Michigan shop. Call, email, or send us your project.",
};

export default function Contact() {
  const a = bb.address;
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(bb.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(bb.mapQuery)}`;

  return (
    <>
      {/* ---- Header ---- */}
      <section className="logfield logfield-bleed bg-gradient-to-b from-wash to-paper">
        <RingField className="pointer-events-none absolute right-[-12%] top-[-34%] hidden aspect-square w-[640px] text-gold-deep opacity-[0.09] min-[820px]:block" />
        <div className="wrap py-14 min-[900px]:py-20">
          <p className="eyebrow">Contact</p>
          <h1 className="display mt-2 text-[clamp(2.3rem,5.5vw,3.8rem)] leading-[1.02]">Request a quote.</h1>
          <p className="mt-5 max-w-[34rem] text-[1.1rem] text-stone">
            Tell us about your project — the wood, the finish and your timeline — and we&apos;ll get you a quote.
          </p>
        </div>
      </section>

      {/* ---- Details + form ---- */}
      <section className="wrap grid gap-10 pb-16 pt-8 min-[820px]:grid-cols-[1fr_1.12fr] min-[820px]:gap-14 min-[900px]:pb-20">
        {/* Left: how to reach them */}
        <div>
          <Nameplate>Get in touch</Nameplate>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="label !mb-1">Call</dt>
              <dd>
                <a href={bb.phoneHref} className="display text-[1.4rem] text-ink hover:text-gold-deep">
                  {bb.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label !mb-1">Email</dt>
              <dd>
                <a href={`mailto:${bb.email}`} className="text-[1.05rem] text-ink hover:text-gold-deep">
                  {bb.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label !mb-1">Shop</dt>
              <dd className="text-[1.05rem] leading-relaxed text-ink">
                {a.street}
                <br />
                {a.city}, {a.state} {a.zip}
                <br />
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block font-semibold text-gold-deep underline-offset-2 hover:underline"
                >
                  Get directions
                </a>
              </dd>
            </div>
          </dl>

          <div className="frame mt-8">
            <div className="photo aspect-[4/3]">
              <iframe
                title={`Map to ${bb.name} in ${a.city}, ${a.state}`}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <p className="mt-6 border-l-2 border-gold/60 pl-4 text-[0.98rem] leading-relaxed text-stone">
            {carpenterReferral}
          </p>
        </div>

        {/* Right: the form */}
        <div>
          <Nameplate>Send a message</Nameplate>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
