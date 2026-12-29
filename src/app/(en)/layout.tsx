import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { en } from "@/content/en";
import { metadataFor } from "@/content/metadata";

export const metadata = metadataFor(en, "/");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={en.lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
