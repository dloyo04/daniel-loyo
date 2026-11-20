"use client";

import { SiteFooterProps } from '@/features/portfolio/domain';
import { Text, HStack, IconButton, Spacer } from '@chakra-ui/react';
import { m } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { TbFileCv } from "react-icons/tb";

const iconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Curriculum: TbFileCv,
};

const MotionHStack = m(HStack);

export const SiteFooter = ({ socialLinks }: SiteFooterProps) => {
  return (
    <MotionHStack
      as="footer"
      px={4}
      py={2}
      gap={4}
      position="fixed"
      bottom={0}
      width="100%"
      bg="ground"
      borderTopWidth="1px"
      borderColor="ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, delay: 0.3 }} // Aparece después del contenido
    >
      <Text textStyle="muted" fontSize={{ base: "xs", md: "sm" }}>
        © 2025 Daniel Loyo
      </Text>

      <Spacer />

      {socialLinks.map((link) => {

        if (link.platform === 'GitHub' || link.platform === 'LinkedIn' || link.platform === 'Curriculum') {
          const IconComponent = iconMap[link.platform];
          return (
            <IconButton
              key={link.platform}
              asChild
              aria-label={`Enlace a mi ${link.platform}`}
              size={{ base: "xs", md: "sm" }}
              variant="ghost"
              color="ink"
              _hover={{ bg: "ink", color: "ground" }}
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                <IconComponent />
              </a>
            </IconButton>
          );
        }
        return null;
      })}
    </MotionHStack>
  );
};