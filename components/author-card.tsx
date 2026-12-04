"use client";

import React from "react";
import { Avatar, Button, HStack, Icon, Stack, Text, VStack } from "@chakra-ui/react";
import { CheckIcon, LinkIcon } from "@heroicons/react/20/solid";
import { format } from "timeago.js";

import { useClipboard } from "@/lib/use-clipboard";

interface AuthorCardProps {
  readingTime?: string;
  publishedAt: string;
  url: string;
}

const AuthorCard = ({ readingTime = "", publishedAt, url }: AuthorCardProps) => {
  const { hasCopied, onCopy } = useClipboard(url);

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
      <HStack flexShrink={0}>
        <Button
          onClick={onCopy}
          variant="outline"
          size="sm"
          minW="7.5rem"
          color={
            hasCopied
              ? { _light: "green.600", _dark: "green.200" }
              : { _light: "neutralD.100", _dark: "neutralD.1100" }
          }
          bg={{ _light: "white", _dark: "neutralD.100" }}
        >
          {hasCopied ? (
            <Icon asChild>
              <CheckIcon />
            </Icon>
          ) : (
            <Icon asChild>
              <LinkIcon />
            </Icon>
          )}
          {hasCopied ? "Copied" : "Copy link"}
        </Button>
      </HStack>
    </Stack>
  );
};

export default AuthorCard;
