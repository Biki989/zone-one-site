import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://zone-one-site.vercel.app";
  return ["", "/about", "/programs", "/membership", "/schedule", "/contact", "/privacy"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })
  );
}
