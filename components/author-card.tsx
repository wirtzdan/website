"use client";

import React from "react";
import {
  Avatar,
  Button,
  Clipboard,
  HStack,
  Icon,
  Span,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { CheckIcon, LinkIcon } from "@heroicons/react/20/solid";
import { format } from "timeago.js";

interface AuthorCardProps {
  readingTime?: string;
  publishedAt: string;
  url: string;
}

const AuthorCard = ({ readingTime = "", publishedAt, url }: AuthorCardProps) => {
  return (
    <Stack direction="row" justify="space-between" align="center" flexWrap="wrap" gap={3}>
      <HStack minW={0}>
        <Avatar.Root h={10} w={10}>
          <Avatar.Fallback />
          <Avatar.Image alt="" src="/avatar-small.jpg" />
        </Avatar.Root>
        <VStack gap={0} align="start">
          <Text fontSize="md" fontWeight="500" whiteSpace="nowrap">
            Daniel Wirtz
          </Text>
          <Text fontSize="sm" color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}>
            {format(publishedAt)}
            {readingTime ? ` • ${readingTime}` : ""}
          </Text>
        </VStack>
      </HStack>
      <Clipboard.Root
        value={url}
        timeout={1500}
        translations={{ triggerLabel: (copied) => (copied ? "Copied" : "Copy link") }}
        asChild
      >
        <HStack flexShrink={0}>
          <Clipboard.Trigger asChild>
            <Button
              variant="outline"
              size="sm"
              minW="7.5rem"
              color={{ _light: "neutralD.100", _dark: "neutralD.1100" }}
              css={{ "&[data-copied]": { color: { _light: "green.600", _dark: "green.200" } } }}
              bg={{ _light: "white", _dark: "neutralD.100" }}
            >
              <Clipboard.Indicator
                asChild
                copied={
                  <Icon asChild>
                    <CheckIcon />
                  </Icon>
                }
              >
                <Icon asChild>
                  <LinkIcon />
                </Icon>
              </Clipboard.Indicator>
              <Clipboard.Indicator asChild copied={<Span>Copied</Span>}>
                <Span>Copy link</Span>
              </Clipboard.Indicator>
            </Button>
          </Clipboard.Trigger>
        </HStack>
      </Clipboard.Root>
    </Stack>
  );
};

export default AuthorCard;
