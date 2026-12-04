import {
  createSystem,
  defaultConfig,
  defineConfig,
  defineRecipe,
  defineTextStyles,
} from "@chakra-ui/react";
import { blue, blueDark, slate, slateDark } from "@radix-ui/colors";

const wrapColorScale = (scale: Record<string, string>) =>
  Object.fromEntries(Object.entries(scale).map(([key, color]) => [key, { value: color }]));

const transformRadixToChakraFormat = (scale: Record<string, string>) => {
  return Object.values(scale).reduce<Record<string, string>>((accumulator, currentValue, index) => {
    if (index === 0) {
      accumulator["50"] = currentValue;
    } else {
      accumulator[`${index}00`] = currentValue;
    }
    return accumulator;
  }, {});
};

const radixNeutral = wrapColorScale(transformRadixToChakraFormat(slate));
const radixNeutralDark = wrapColorScale(transformRadixToChakraFormat(slateDark));
const radixPrimary = wrapColorScale(transformRadixToChakraFormat(blue));
const radixPrimaryDark = wrapColorScale(transformRadixToChakraFormat(blueDark));

const headingRecipe = defineRecipe({
  className: "heading",
  base: {
    borderBottomWidth: "2px",
    borderColor: { _light: "neutral.500", _dark: "neutralD.500" },
    pb: "2",
    fontWeight: "600",
    color: { _light: "neutral.1100", _dark: "neutralD.1100" },
    // Even out two-line titles instead of leaving one word on the last line.
    textWrap: "balance",
  },
});

// Chakra's text styles pin line-height in rem (`xl` is 20px over 1.875rem).
// Unitless values track the size, so a `fontSize` override on a component
// (like a card title set to `lg` inside an `xl` style) keeps sane leading.
// Body sizes stay near 1.5, display sizes tighten toward 1.1, and only the
// display sizes take negative tracking.
const textStyles = defineTextStyles({
  "2xs": { value: { fontSize: "2xs", lineHeight: "1.2" } },
  xs: { value: { fontSize: "xs", lineHeight: "1.333" } },
  sm: { value: { fontSize: "sm", lineHeight: "1.43" } },
  md: { value: { fontSize: "md", lineHeight: "1.5" } },
  lg: { value: { fontSize: "lg", lineHeight: "1.5" } },
  xl: { value: { fontSize: "xl", lineHeight: "1.4" } },
  "2xl": { value: { fontSize: "2xl", lineHeight: "1.3" } },
  "3xl": { value: { fontSize: "3xl", lineHeight: "1.2", letterSpacing: "-0.01em" } },
  "4xl": { value: { fontSize: "4xl", lineHeight: "1.15", letterSpacing: "-0.02em" } },
  "5xl": { value: { fontSize: "5xl", lineHeight: "1.1", letterSpacing: "-0.025em" } },
  "6xl": { value: { fontSize: "6xl", lineHeight: "1.1", letterSpacing: "-0.025em" } },
  "7xl": { value: { fontSize: "7xl", lineHeight: "1.1", letterSpacing: "-0.025em" } },
  label: { value: { fontSize: "sm", lineHeight: "1.43", fontWeight: "medium" } },
  // The title of an article, page or newsletter issue. It has to outrank the
  // headings inside the Notion prose (1.375em of the 19.2px body at most).
  title: {
    value: {
      fontSize: { base: "1.75rem", md: "2rem" },
      lineHeight: "1.2",
      letterSpacing: "-0.015em",
    },
  },
});

const buttonRecipe = defineRecipe({
  className: "button",
  base: {
    fontWeight: "500",
    borderRadius: "lg",
    // Press feedback lands in 150ms on a strong ease-out (Chakra's default is
    // 200ms on the built-in curve).
    transitionDuration: "fast",
    transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
    _active: {
      transform: "scale(0.97)",
    },
  },
});

const linkRecipe = defineRecipe({
  className: "link",
  base: {
    fontWeight: "inherit",
    _hover: {
      textDecoration: "none",
    },
  },
});

const config = defineConfig({
  // `_hover` defaults to `(hover: hover)` alone, which some Android phones
  // claim. Requiring a fine pointer too keeps tapped elements from staying in
  // their hover state.
  conditions: {
    hover: [
      "@media (hover: hover) and (pointer: fine)",
      "&:is(:hover, [data-hover]):not(:disabled, [data-disabled])",
    ],
  },
  globalCss: {
    // One focus ring everywhere: links and controls without a recipe get it
    // here, and recipe-styled ones pick it up through gray.focusRing below.
    "*": {
      focusVisibleRing: "outside",
      focusRingColor: "blue.500",
    },
    html: {
      scrollBehavior: { base: "auto", _motionSafe: "smooth" },
      "--safe-top": "env(safe-area-inset-top, 0px)",
      "--safe-right": "env(safe-area-inset-right, 0px)",
      "--safe-bottom": "env(safe-area-inset-bottom, 0px)",
      "--safe-left": "env(safe-area-inset-left, 0px)",
      // No gray flash over tapped links and buttons; every control has its own
      // :active state instead. No font inflation in landscape on iOS (stylis
      // adds the -webkit- prefix).
      WebkitTapHighlightColor: "transparent",
      textSizeAdjust: "100%",
      bg: "neutral.100",
      "&.dark": {
        bg: "neutralD.50",
      },
    },
    body: {
      color: { _light: "neutral.1100", _dark: "neutralD.1100" },
      bg: { _light: "neutral.100", _dark: "neutralD.50" },
      fontSize: "1.2em",
      // Never fake a bold or italic Plex or Sora: a missing file should show
      // up as a regression, not as smeared glyphs.
      fontSynthesis: "none",
    },
    ".deleted, .inserted": {
      fontStyle: "normal !important",
    },
    // These greens and reds are for the dark code surface. On a light block they
    // are about 1.3:1 and 2.4:1, so they only apply once `.dark` is on <html>.
    ".dark .deleted": {
      color: "oklch(0.749 0.151 21.33) !important",
    },
    ".dark .inserted": {
      color: "oklch(0.905 0.123 139.389) !important",
    },
    // iOS Safari zooms a focused field under 16px and does not zoom back.
    // The input recipe (14px) lives in a later cascade layer, so this needs
    // !important, and only where a phone would actually focus the field.
    // Coarse covers a landscape phone, which is often wider than md. Narrow
    // windows stay at 16px too. A fine pointer at md+ keeps the recipe size.
    "input, select, textarea": {
      "@media (pointer: coarse), (max-width: 47.999em)": {
        fontSize: "16px !important",
      },
    },
    // Fire click on tap without waiting to see if a double-tap zoom follows.
    "a, button, [role=button], label, summary": {
      touchAction: "manipulation",
    },
    "button, [role=button]": {
      userSelect: "none",
      WebkitUserSelect: "none",
      WebkitTouchCallout: "none",
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: {
          value:
            'var(--font-sora), -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, "Apple Color Emoji", Arial, sans-serif, "Segoe UI Emoji", "Segoe UI Symbol"',
        },
        body: {
          value:
            'var(--font-ibm-plex-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, "Apple Color Emoji", Arial, sans-serif, "Segoe UI Emoji", "Segoe UI Symbol"',
        },
      },
      colors: {
        neutral: radixNeutral,
        neutralD: radixNeutralDark,
        primary: radixPrimary,
        primaryD: radixPrimaryDark,
      },
    },
    semanticTokens: {
      colors: {
        gray: {
          focusRing: { value: "{colors.blue.500}" },
        },
      },
    },
    textStyles,
    recipes: {
      heading: headingRecipe,
      button: buttonRecipe,
      link: linkRecipe,
    },
  },
});

const customTheme = createSystem(defaultConfig, config);

export default customTheme;
