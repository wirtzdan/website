"use client";

import { Box, Heading, HStack, Icon, Text, VStack } from "@chakra-ui/react";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import Image from "next/image";

import Link from "@/components/link";
import { displayHost, type Project, withUtm } from "@/lib/projects";

/** One studio project: logo, name, blurb, and a single link to the app's site. */
export default function StudioProjectCard({ project }: { project: Project }) {
  const { name, url, blurb, logo } = project;

  return (
    <HStack
      as="article"
      align="start"
      gap={4}
      w="100%"
      rounded="lg"
      borderWidth="1px"
      bg={{ _light: "white", _dark: "neutralD.100" }}
      borderColor={{ _light: "neutral.400", _dark: "neutralD.400" }}
      p={6}
    >
      <Box
        flexShrink={0}
        boxSize={12}
        rounded="xl"
        overflow="hidden"
        borderWidth="1px"
        borderColor={{ _light: "neutral.300", _dark: "neutralD.400" }}
        bg="white"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Image src={logo} alt="" width={48} height={48} style={{ objectFit: "contain" }} />
      </Box>
      <VStack align="start" gap={2} minW={0}>
        <Heading as="h3" fontSize="lg" fontWeight="500">
          {name}
        </Heading>
        <Text color={{ _light: "neutral.1100", _dark: "neutralD.1100" }}>{blurb}</Text>
        <Link
          href={withUtm(url)}
          isExternal
          display="inline-flex"
          alignItems="center"
          gap={0.5}
          fontSize="sm"
          mt={1}
        >
          {displayHost(url)}
          <Icon boxSize={4} asChild aria-hidden>
            <ArrowUpRightIcon />
          </Icon>
          <Text as="span" srOnly>
            (opens in a new tab)
          </Text>
        </Link>
      </VStack>
    </HStack>
  );
}
