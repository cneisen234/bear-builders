"use client";

// Header: the Bear badge and wordmark, five plain links with the current one marked by
// a gold rule, and the main action "Request a quote" (not part of the menu). On phones
// the links move into a full-screen menu that locks the page and closes on Escape.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BearBadge } from "@/components/Marks";
import { bb, mainAction, navLinks } from "@/lib/bear-builders";

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <BearBadge size={46} className="shrink-0" />
      <span className="block leading-none">
        <span className="display block text-[21px] leading-none">{bb.shortName}</span>
        <span className="mt-[5px] block text-[10px] font-bold uppercase leading-none tracking-[0.17em] text-stone">
          {bb.division} · Fairview, MI
        </span>
      </span>
    </span>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 grain bg-paper/95 backdrop-blur">
        <div className="wrap flex h-[78px] items-center justify-between gap-6">
          <Link href="/" onClick={close} aria-label={`${bb.shortName}, home`} className="shrink-0 no-underline text-ink">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden min-[1000px]:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`pb-1 text-[15px] font-semibold no-underline transition-colors hover:text-gold-deep ${
                      isActive(l.href) ? "border-b-[2.5px] border-gold text-ink" : "text-ink/85"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={bb.phoneHref} className="hidden text-[14px] font-bold text-ink no-underline hover:text-gold-deep lg:inline">
              {bb.phone}
            </a>
            <Link href={mainAction.href} onClick={close} className="hidden h-11 min-h-0 px-4 sm:inline-flex btn">
              {mainAction.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="phone-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-[8px] border-[1.6px] border-ink transition-colors min-[1000px]:hidden ${open ? "bg-ink" : "bg-paper"}`}
            >
              <span className="relative block h-3.5 w-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute left-0 block h-[2px] w-full rounded-full transition-all duration-200"
                    style={{
                      top: i * 6,
                      background: open ? "var(--paper)" : "var(--ink)",
                      opacity: open && i === 1 ? 0 : 1,
                      transform: open ? (i === 0 ? "translateY(6px) rotate(45deg)" : i === 2 ? "translateY(-6px) rotate(-45deg)" : "none") : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
        {/* the header sits on a finished board edge, raw → finished across */}
        <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg,#c6b495,#8a5420,#5a3413)" }} aria-hidden />
      </header>

      <div
        id="phone-menu"
        className={`fixed inset-0 z-40 grain overflow-y-auto bg-paper transition-opacity duration-300 min-[1000px]:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-[104px]">
          <nav aria-label="Main" className="flex-1">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`display flex items-center gap-3 py-2 text-[32px] no-underline ${isActive(l.href) ? "text-gold-deep" : "text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={mainAction.href} onClick={close} className="btn mt-8 w-full">
              {mainAction.label}
            </Link>
          </nav>
          <div className="mt-10 border-t border-line pt-5 text-stone">
            <a href={bb.phoneHref} className="block font-bold text-ink no-underline">
              {bb.phone}
            </a>
            <p className="mt-1">{bb.address.street}, {bb.address.city}, {bb.address.state} {bb.address.zip}</p>
          </div>
        </div>
      </div>
    </>
  );
}
