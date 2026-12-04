"use client";
import { Box, Text, VStack, type StackProps } from "@chakra-ui/react";
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

const ICON_SIZE_PX = 20;

interface MobileMenuButtonProps extends StackProps {
  label: ReactNode;
  icon: ReactElement;
}

const MobileMenuButton = ({ label, icon, as = "button", ...rest }: MobileMenuButtonProps) => {
  // Force explicit SVG dimensions. Chakra Icon asChild + Heroicons was leaving the
  // theme moon/sun at ~2× the Blog/Menu icons and overflowing the mobile nav bar.
  const sizedIcon = isValidElement(icon)
    ? cloneElement(icon as ReactElement<Record<string, unknown>>, {
        width: ICON_SIZE_PX,
        height: ICON_SIZE_PX,
        style: {
          width: ICON_SIZE_PX,
          height: ICON_SIZE_PX,
          display: "block",
          flexShrink: 0,
        },
      })
    : icon;

  const content = (
    <>
      <Box
        boxSize={`${ICON_SIZE_PX}px`}
        flexShrink={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
        overflow="hidden"
        lineHeight={0}
      >
        {sizedIcon}
      </Box>

      <Text
        fontSize="xs"
        fontWeight="500"
        // A third of a 320px bar leaves ~60px once padded; keep the label on one line.
        whiteSpace="nowrap"
        color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
      >
        {label}
      </Text>
    </>
  );

  return (
    <VStack
      gap={0}
      rounded="md"
      px={2}
      w="100%"
      {...rest}
      asChild
      minH="11"
      justify="center"
      userSelect="none"
      style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
      transitionProperty="transform, background-color"
      transitionDuration="fast"
      transitionTimingFunction="cubic-bezier(0.23, 1, 0.32, 1)"
      _active={{
        bg: { _light: "neutral.200", _dark: "neutralD.300" },
        transform: "scale(0.97)",
      }}
      color={{ _light: "neutral.1100", _dark: "neutralD.1100" }}
    >
      {as === "button" ? <button type="button">{content}</button> : <Box as={as}>{content}</Box>}
    </VStack>
  );
};

export default MobileMenuButton;
