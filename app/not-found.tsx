import Link from "next/link";
import { BearBadge } from "@/components/Marks";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-center justify-center gap-5 py-24 text-center min-[900px]:py-32">
      <BearBadge size={88} title="Bear Builders" />
      <p className="eyebrow">Off the trail</p>
      <h1 className="display text-[clamp(2.2rem,6vw,3.4rem)] leading-[1]">This page didn&apos;t make it to the shop.</h1>
      <p className="max-w-[32rem] text-stone">
        The page you&apos;re looking for isn&apos;t here. Let&apos;s get you back to something finished.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn">
          Back home
        </Link>
        <Link href="/services" className="btn btn-line">
          See our work
        </Link>
      </div>
    </section>
  );
}
