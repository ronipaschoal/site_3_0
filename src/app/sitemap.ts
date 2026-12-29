import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: profile.siteUrl,
    "pt-BR": `${profile.siteUrl}/br`,
  };
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
