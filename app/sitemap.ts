import type { MetadataRoute } from "next";
import { bb } from "@/lib/bear-builders";

// Every public page that exists. Staged build — add each page here as it's built so the
// sitemap only ever lists live URLs. (Our Work is merged into /services.)
const paths = ["", "/services", "/why-prefinishing", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return paths.map((p) => ({
    url: `${bb.siteUrl}${p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
