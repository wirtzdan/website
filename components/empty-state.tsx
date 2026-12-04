"use client";

import { EmptyState as ChakraEmptyState } from "@chakra-ui/react";

type EmptyStateProps = ChakraEmptyState.RootProps & {
  title: string;
  description: string;
};

export default function EmptyState({ title, description, minH = "36", ...rest }: EmptyStateProps) {
  return (
    <ChakraEmptyState.Root
      size="sm"
      display="flex"
      alignItems="center"
      justifyContent="center"
      minH={minH}
      px={6}
      py={8}
      rounded="lg"
      borderWidth="1px"
      borderColor={{ _light: "neutral.400", _dark: "neutralD.400" }}
      bg={{ _light: "white", _dark: "neutralD.100" }}
      {...rest}
    >
      <ChakraEmptyState.Content gap={2} maxW="65ch" textAlign="center">
        <ChakraEmptyState.Title
          as="p"
          fontWeight="600"
          fontSize="inherit"
          lineHeight="inherit"
          textWrap="balance"
        >
          {title}
        </ChakraEmptyState.Title>
        <ChakraEmptyState.Description
          fontSize="inherit"
          lineHeight="inherit"
          color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
          textWrap="pretty"
        >
          {description}
        </ChakraEmptyState.Description>
      </ChakraEmptyState.Content>
    </ChakraEmptyState.Root>
  );
}
