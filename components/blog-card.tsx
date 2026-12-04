"use client";
import React from "react";
import { Box, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { format } from "timeago.js";

import Link from "@/components/link";

import { cardLiftProps, cardStillProps } from "./card-lift";

interface BlogCardProps {
  slug: string;
  publishDate: string;
  title: string;
}

const BlogCard = ({ slug, publishDate, title }: BlogCardProps) => {
  return (
    <Link href={`/blog/${slug}`} unstyled>
      <Box {...cardStillProps} h="100%">
        <VStack
          {...cardLiftProps}
          w="100%"
          rounded="lg"
          borderWidth="1px"
          bg={{ _light: "white", _dark: "neutralD.100" }}
          borderColor={{ _light: "neutral.400", _dark: "neutralD.400" }}
          position="relative"
          align="center"
          px={4}
          p={4}
          gap={4}
          height="100%"
        >
          <VStack align="start" justifyContent="space-between" w="100%" h="100%" p={1} pt={0}>
            <VStack align="start">
              <HStack>
                <Heading fontSize="xl" borderBottom="0">
                  {title}
                </Heading>
              </HStack>
            </VStack>
            <HStack
              fontSize="sm"
              fontWeight="500"
              gap={2}
              color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
            >
              <Text>Posted {format(publishDate)}</Text>
            </HStack>
          </VStack>
        </VStack>
      </Box>
    </Link>
  );
};

export default BlogCard;
