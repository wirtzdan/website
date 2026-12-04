import { readFileSync } from "node:fs";

import { expect, test } from "vite-plus/test";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the page transition wraps the article and not the fixed chrome", () => {
  const page = read("../layouts/page.tsx");
  const transitionStart = page.indexOf("<PageTransition>");
  const transitionEnd = page.indexOf("</PageTransition>");

  expect(transitionStart).toBeGreaterThan(-1);
  expect(page.slice(transitionStart, transitionEnd)).toContain("<article>");
  expect(page).not.toContain("<Header />");
  expect(page).not.toContain("<MobileNavigation />");
  expect(page).not.toContain("<Footer />");

  const chrome = read("../layouts/layout.tsx");
  const content = chrome.indexOf("{children}");
  expect(content).toBeGreaterThan(-1);
  expect(chrome.indexOf("<Header />")).toBeLessThan(content);
  expect(chrome.indexOf("<MobileNavigation />")).toBeGreaterThan(content);
  expect(chrome.indexOf("<Footer />")).toBeGreaterThan(content);

  const site = read("../app/(site)/layout.tsx");
  expect(site).toContain("<Layout>{children}</Layout>");
});

test("the drawer sheet is not nested in the backdrop", () => {
  const drawer = read("./mobile-menu-toggle.tsx");

  expect(drawer).toMatch(/<Drawer\.Backdrop[^>]*\/>/);
  expect(drawer).not.toContain("<Drawer.Backdrop>");
  expect(drawer).toContain("css={drawerMotion}");
  const motion = read("./drawer-motion.ts");
  expect(motion).toContain('animationDuration: "moderate"');
  expect(motion).toContain('animationDuration: "fast"');
  expect(drawer).not.toContain("btnRef");
  expect(drawer).not.toContain("finalFocusEl");
  expect(drawer).not.toContain("Newsletter");
});

test("the newsletter sheet is a sibling of its backdrop and shares the drawer motion", () => {
  const drawer = read("./newsletter-drawer.tsx");

  expect(drawer).toMatch(/<Drawer\.Backdrop[^>]*\/>/);
  expect(drawer).not.toContain("</Drawer.Backdrop>");
  expect(drawer).toContain("css={drawerMotion}");
});

test("framer-motion is not used for the nav or the home recording dot", () => {
  expect(read("./mobile-navigation.tsx")).not.toContain("framer-motion");
  expect(read("./route-content/home-page.tsx")).not.toContain("RecordingDot");
  expect(read("./route-content/home-page.tsx")).not.toContain("framer-motion");
});
