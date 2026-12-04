import type { Metadata, Viewport } from "next";

import LapseDevtools from "@/components/lapse-devtools";
import MarkFirstPaint from "@/components/mark-first-paint";
import { fontClassNames } from "@/lib/fonts";
import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, siteMetadata } from "@/lib/site-metadata";

import AppProviders from "./providers";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Android Chrome shrinks the layout viewport for the keyboard, so the fixed
  // bottom nav and focused fields stay above it.
  interactiveWidget: "resizes-content",
  // Match the browser chrome to the page background (neutral.100 / neutralD.50),
  // not the brand blue, in each OS color scheme.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR_DARK },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={fontClassNames}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <MarkFirstPaint />
        <LapseDevtools />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
