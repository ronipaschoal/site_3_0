import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { pt } from "@/content/pt";
import { metadataFor } from "@/content/metadata";

export const metadata = metadataFor(pt, "/br");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={pt.lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
