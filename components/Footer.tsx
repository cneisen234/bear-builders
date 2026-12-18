import Link from "next/link";
import { BearBadge } from "@/components/Marks";
import FinishedEdge from "@/components/FinishedEdge";
import { bb, mainAction, navLinks } from "@/lib/bear-builders";

// The year is read once and cached, so the prerendered footer doesn't read the clock
// on every request.
async function thisYear() {
  "use cache";
  return new Date().getFullYear();
}

// Footer: the raw → finished seam as the top edge, then the badge, the same links as
// the header, and how to reach them, on the deep charcoal ground.
export default async function Footer() {
  const year = await thisYear();
  return (
    <footer className="mt-auto">
      <FinishedEdge />
      <div className="panel-deep on-dark text-on-deep/80">
        <div className="wrap grid gap-10 pb-14 pt-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr]">
          <div>
            <Link href="/" aria-label={`${bb.shortName}, home`} className="inline-flex items-center gap-3 no-underline text-on-deep">
              <BearBadge size={52} className="shrink-0" />
              <span className="leading-none">
                <span className="display block text-[23px]">{bb.shortName}</span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.17em] text-deep-haze">{bb.division}</span>
              </span>
            </Link>
            <p className="hand mt-5 text-[1.7rem] leading-none text-gold-soft">Nature starts, we finish.</p>
            <p className="mt-3 max-w-[22rem] leading-relaxed">
              A wood prefinishing shop in Fairview, Michigan, since {bb.since}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label">Explore</p>
            <ul className="mt-3 space-y-1.5">
              {[...navLinks, mainAction].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="no-underline hover:text-on-deep hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label">Get in touch</p>
            <p className="mt-3 leading-relaxed">
              <a href={bb.phoneHref} className="font-bold text-on-deep no-underline hover:underline">
                {bb.phone}
              </a>
              <br />
              <a href={`mailto:${bb.email}`} className="no-underline hover:text-on-deep hover:underline">
                {bb.emailParts[0]}
                <wbr />
                {bb.emailParts[1]}
              </a>
            </p>
            <p className="mt-3 leading-relaxed">
              {bb.address.street}
              <br />
              {bb.address.city}, {bb.address.state} {bb.address.zip}
            </p>
          </div>
        </div>

        <div className="border-t border-on-deep/15">
          <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-5 text-[13px] text-on-deep/60">
            <p>
              © {year} {bb.name}
            </p>
            <p>
              Website by{" "}
              <a href="https://www.kindlingdigital.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-on-deep/80 no-underline hover:text-on-deep hover:underline">
                Kindling Digital
              </a>
            </p>
          </div>
          {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ? (
            <p className="wrap pb-5 text-[12px] text-on-deep/55">
              Protected by reCAPTCHA. The Google{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-on-deep">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-on-deep">
                Terms of Service
              </a>{" "}
              apply.
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
