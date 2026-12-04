"use client";

import { AspectRatio, Box, Image, Text, VStack, HStack } from "@chakra-ui/react";
import { useState } from "react";
import { format } from "timeago.js";

import { cardLiftProps, cardStillProps } from "./card-lift";

interface BookmarkCardProps {
  title: string;
  excerpt?: string;
  cover: string;
  type: string;
  link: string;
  created: string;
  /** First row: fetch the cover right away at high priority instead of lazily. */
  eager?: boolean;
}

const BookmarkCard = ({ title, cover, type, link, created, eager = false }: BookmarkCardProps) => {
  // Raindrop covers are third-party screenshots and some 404. Fall back to the
  // empty frame instead of the browser's broken-image icon and alt text.
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <Box asChild {...cardStillProps} color="inherit" textDecoration="none" cursor="pointer">
      <a href={link} target="_blank" rel="noopener noreferrer">
        <VStack
          {...cardLiftProps}
          w="100%"
          h="100%"
          rounded="lg"
          borderWidth="1px"
          bg={{ _light: "white", _dark: "neutralD.100" }}
          borderColor={{ _light: "neutral.400", _dark: "neutralD.400" }}
          overflow="hidden"
          align="start"
          gap={0}
        >
          <Box position="relative" w="100%">
            <AspectRatio
              ratio={1.85 / 1}
              maxW="400px"
              w="100%"
              borderBottomWidth="1px"
              borderColor={{ _light: "neutral.400", _dark: "neutralD.400" }}
            >
              {cover && !coverFailed ? (
                <Image
                  src={cover}
                  onError={() => setCoverFailed(true)}
                  objectFit="cover"
                  alt={title}
                  loading={eager ? "eager" : "lazy"}
                  fetchPriority={eager ? "high" : undefined}
                  decoding="async"
                />
              ) : (
                <Box />
              )}
            </AspectRatio>
          </Box>

          <VStack py={2} px={4} gap={0} align="start">
            <Text fontSize="sm" lineClamp={2} fontWeight="500">
              {title}
            </Text>
            {/* Wrap "Link" and "– 5 days ago" as whole units in the narrow two-column grid. */}
            <HStack gap={1} flexWrap="wrap" rowGap={0}>
              <Text
                fontSize="xs"
                fontWeight="500"
                whiteSpace="nowrap"
                color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
                textTransform="capitalize"
              >
                {type}
              </Text>
              <Text
                fontSize="xs"
                fontWeight="400"
                whiteSpace="nowrap"
                color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
              >
                – {format(created)}
              </Text>
            </HStack>
          </VStack>
        </VStack>
      </a>
    </Box>
  );
};

export default BookmarkCard;
