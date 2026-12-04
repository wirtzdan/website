"use client";

import { SimpleGrid, Text, VStack } from "@chakra-ui/react";

import Hero from "@/components/hero";
import StudioProjectCard from "@/components/studio-project-card";
import Section from "@/components/section";
import { PROJECTS } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <>
      <Hero title="Projects" align="start" />
      <VStack gap={12} mt={6}>
        <Section>
          <VStack align="start" gap={8} w="100%">
            <Text fontSize={["lg", "2xl"]}>
              Projects I&apos;m tinkering with in my spare time and weekends.
            </Text>
            <SimpleGrid columns={1} gap={4} w="100%">
              {PROJECTS.map((project) => (
                <StudioProjectCard key={project.name} project={project} />
              ))}
            </SimpleGrid>
          </VStack>
        </Section>
      </VStack>
    </>
  );
}
