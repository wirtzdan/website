"use client";
import { HStack, IconButton } from "@chakra-ui/react";
import { GithubLogo, LinkedinLogo, TwitterLogo, YoutubeLogo } from "phosphor-react";

import Container from "@/components/container";
import Link from "@/components/link";

interface FooterLinkProps {
  href: string;
  name: string;
}

const FooterLink = ({ href, name }: FooterLinkProps) => {
  return (
    <Link
      href={href}
      unstyled
      color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
      _hover={{ color: { _light: "neutral.1100", _dark: "neutralD.1100" }, textDecoration: "none" }}
      textStyle="sm"
    >
      {name}
    </Link>
  );
};

const Footer = () => {
  return (
    <Container as="footer">
      <HStack justify="space-between" w="100%" display={{ base: "none", md: "flex" }} my={8}>
        <FooterLink href="mailto:daniel@danielwirtz.com" name="Contact" />
        <HStack gap={4}>
          <IconButton
            asChild
            type={undefined}
            size="sm"
            variant="ghost"
            aria-label="Twitter"
            color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
          >
            <a href="https://twitter.com/wirtzdan/" target="_blank" rel="noopener noreferrer">
              <TwitterLogo weight="fill" />
            </a>
          </IconButton>
          <IconButton
            asChild
            type={undefined}
            size="sm"
            variant="ghost"
            aria-label="LinkedIn"
            color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
          >
            <a
              href="https://www.linkedin.com/in/wirtzdan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedinLogo weight="fill" />
            </a>
          </IconButton>
          <IconButton
            asChild
            type={undefined}
            size="sm"
            variant="ghost"
            aria-label="GitHub"
            color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
          >
            <a href="https://github.com/wirtzdan" target="_blank" rel="noopener noreferrer">
              <GithubLogo weight="fill" />
            </a>
          </IconButton>
          <IconButton
            asChild
            type={undefined}
            size="sm"
            variant="ghost"
            aria-label="YouTube"
            color={{ _light: "neutral.1000", _dark: "neutralD.1000" }}
          >
            <a
              href="https://www.youtube.com/channel/UCje_bQMr6F45x0Auii7IOvA"
              target="_blank"
              rel="noopener noreferrer"
            >
              <YoutubeLogo weight="fill" />
            </a>
          </IconButton>
        </HStack>
        <FooterLink href="/privacy" name="Privacy" />
      </HStack>
    </Container>
  );
};

export default Footer;
