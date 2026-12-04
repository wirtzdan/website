import type { BoxProps } from "@chakra-ui/react";

/**
 * The outer element keeps the hit area still. The inner `.card-lift` moves.
 * Shadow uses `_hover`, which Chakra already gates with `(hover: hover)`.
 * The 4px lift is a separate transform so reduced motion can drop it.
 * Pressing settles the card back down and in slightly, so a tap on a phone
 * (no hover, no tap highlight) still gets feedback. Large cards use 0.985,
 * not the button's 0.97, so the edges do not visibly jump.
 */
export const cardStillProps: BoxProps = {
  display: "block",
  w: "100%",
  _hover: {
    "& > .card-lift": {
      shadow: "lg",
    },
  },
  css: {
    "@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)": {
      "&:hover > .card-lift": {
        transform: "translateY(-4px)",
      },
    },
    "&:active > .card-lift": {
      transform: "scale(0.985)",
      transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
    },
    "@media (prefers-reduced-motion: reduce)": {
      "& > .card-lift": {
        transition: "none",
      },
    },
  },
};

export const cardLiftProps = {
  className: "card-lift",
  transitionProperty: "transform, box-shadow",
  transitionDuration: "150ms",
  transitionTimingFunction: "ease",
};
