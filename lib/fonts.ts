import { IBM_Plex_Sans, Sora } from "next/font/google";

// Sora is a variable font. Omitting weight ships one file instead of a static
// file per weight, including the unused 800.
export const fontSora = Sora({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  variable: "--font-sora",
});

export const fontIbmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  // Real italics, so `font-synthesis: none` in the theme never has to fake
  // a slanted Plex. Browsers only fetch an italic file when a page uses it.
  style: ["normal", "italic"],
});

export const fontClassNames = `${fontSora.variable} ${fontIbmPlexSans.variable}`;
