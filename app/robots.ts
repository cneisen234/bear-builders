import type { MetadataRoute } from "next";
import { bb } from "@/lib/bear-builders";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${bb.siteUrl}/sitemap.xml`,
    host: bb.siteUrl,
  };
}
