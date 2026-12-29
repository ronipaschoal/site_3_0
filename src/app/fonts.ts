import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";

/** Tall and condensed, for headings. */
const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  // Next has no fallback metrics for this family.
  adjustFontFallback: false,
});

const text = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

/** Handwritten face of the signature, shared with the other sites. */
const signature = localFont({
  src: "../../public/fonts/inkburrow.ttf",
  variable: "--font-inkburrow",
});

export const fontVariables = `${display.variable} ${text.variable} ${signature.variable}`;
