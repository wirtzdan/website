import type { SystemStyleObject } from "@chakra-ui/react";

/**
 * Shared motion for bottom sheets (backdrop and content). Open is 200ms and
 * close is 150ms on ease-in-smooth, cubic-bezier(0.32, 0.72, 0, 1): the
 * iOS-like drawer curve, a strong ease-out. Chakra's default drawer runs
 * 500ms in and 400ms out. Reduced motion keeps the fade and drops the slide.
 */
export const drawerMotion: SystemStyleObject = {
  "&[data-state=open]": {
    animationDuration: "moderate",
    animationTimingFunction: "ease-in-smooth",
  },
  "&[data-state=closed]": {
    animationDuration: "fast",
    animationTimingFunction: "ease-in-smooth",
  },
  "@media (prefers-reduced-motion: reduce)": {
    "&[data-state=open]": { animationName: "fade-in" },
    "&[data-state=closed]": { animationName: "fade-out" },
  },
};
