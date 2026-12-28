import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: "https://origin-technologies.vercel.app/", lastModified, changeFrequency: "weekly", priority: 1 },
    { url: "https://origin-technologies.vercel.app/automations", lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://origin-technologies.vercel.app/privacy", lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: "https://origin-technologies.vercel.app/terms", lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}
