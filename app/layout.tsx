import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito_Sans, Caveat } from "next/font/google";
import Script from "next/script";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { bb } from "@/lib/bear-builders";
import "./globals.css";

// Craftsman: Fraunces for headlines (soft serif, made-by-hand warmth), Caveat for the
// hand accent, Nunito Sans for body — the shared Kindling workhorse.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["700"], display: "swap" });
const nunitoSans = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(bb.siteUrl),
  title: { default: `${bb.shortName} · Wood Finishing in Fairview, MI`, template: `%s · ${bb.shortName}` },
  description:
    "Bear Builders is a wood prefinishing shop in Fairview, Michigan — barnwood, stains and clear coats finished in our controlled shop and delivered ready to install. Family-run since 1993.",
  applicationName: bb.shortName,
  appleWebApp: { title: bb.shortName },
  openGraph: { siteName: bb.shortName, type: "website", locale: "en_US" },
  // Phone and address are links where they should be; stop the browser auto-linking them.
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5ecd9", // warm cream, to match the page
};

// reCAPTCHA v3 runs invisibly once its key is set (.env.local). This is a demo with no
// forms sending, so no key is set yet; the script and footer notice turn on at launch.
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${caveat.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        {RECAPTCHA_SITE_KEY ? (
          <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
        ) : null}
      </body>
    </html>
  );
}
