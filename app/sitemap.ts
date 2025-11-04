import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://agentic-2b576318.vercel.app/", lastModified: new Date() },
  ];
}
