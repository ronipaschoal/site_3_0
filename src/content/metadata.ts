import type { Metadata } from "next";
import { profile } from "./profile";
import type { Content } from "./types";

export const metadataFor = (content: Content, path: string): Metadata => ({
  metadataBase: new URL(profile.siteUrl),
  title: content.meta.title,
  description: content.meta.description,
  authors: [{ name: profile.name }],
  alternates: {
    canonical: path,
    languages: { en: "/", "pt-BR": "/br" },
  },
  openGraph: {
    type: "website",
    locale: content.lang === "en" ? "en_US" : "pt_BR",
    url: path,
    siteName: profile.name,
    title: content.meta.title,
    description: content.meta.description,
  },
});
