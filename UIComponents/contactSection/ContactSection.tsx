"use client";

import { Box, Grid, Link, List, Text, VisuallyHidden } from '@chakra-ui/react';
import { LuArrowUpRight } from 'react-icons/lu';
import type { SocialLink } from '@/features/portfolio/domain/portfolio.types';
import type { Locale } from '@/features/portfolio/domain/locale';
import type { CommonStrings, ContactStrings } from '../i18n';
import { GridFrame } from '../shared/GridFrame';
import { Panel } from '../shared/Panel';
import { SectionHeader } from '../shared/SectionHeader';
import { ContactForm } from './ContactForm';

interface ContactSectionProps {
  socialLinks: SocialLink[];
  /** Served CV; replaces a CMS curriculum link that has no real URL. */
  cvHref: string;
  /** Section number in the page's numbered headers. */
  number: number;
  /** Anchor id targeted by the nav and the hero's contact action. */
  id: string;
  locale: Locale;
  strings: ContactStrings;
  common: Pick<CommonStrings, 'platforms' | 'newTab'>;
}

/** The jack where the circuit ends: paper ring with a hazard core, as on the diagram's terminal. */
const TerminalJack = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" style={{ flexShrink: 0 }} aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth="2.5" style={{ fill: 'var(--chakra-colors-ground)', stroke: 'var(--chakra-colors-ink)' }} />
    <circle cx="12" cy="12" r="3.5" style={{ fill: 'var(--chakra-colors-accent)' }} />
  </svg>
);

/**
 * Contact panel, where the circuit closes: open channels at left and the
 * message form (sent through Resend) at right, inside a bracketed panel.
 */
export const ContactSection = ({ socialLinks, cvHref, number, id, locale, strings, common }: ContactSectionProps) => {
  const channels = socialLinks
    .map((link) => ({
      ...link,
      href: link.platform === 'Curriculum' ? cvHref : link.url,
      external: link.platform !== 'Email',
    }))
    .filter((link) => link.href && link.href !== '#');

  return (
    <Box as="section" id={id} aria-labelledby={`${id}-title`} paddingBlock="cell" scrollMarginTop="cell">
      <GridFrame>
        <Panel accent p={{ base: '5', md: 'cell' }}>
          <Grid
            templateColumns={{ base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }}
            alignItems="stretch"
            gap={{ base: '8', lg: 'cell' }}
          >
            <Box display="flex" flexDirection="column" justifyContent="space-between" gap="6">
              <Box display="grid" gap="4">
                <Box display="flex" alignItems="center" gap="3">
                  <TerminalJack />
                  <SectionHeader id={`${id}-title`} number={number} label={strings.title} />
                </Box>
                <Text textStyle="body" fontSize="md" maxWidth="40ch">
                  {strings.intro}
                </Text>
              </Box>
              <List.Root listStyleType="none" display="grid" borderTopWidth="1px" borderColor="ink">
                {channels.map((link) => (
                  <List.Item
                    key={link.platform}
                    display="grid"
                    gridTemplateColumns={{ base: "6rem minmax(0, 1fr)", md: "8rem minmax(0, 1fr)" }}
                    alignItems="center"
                    columnGap="4"
                    minHeight="44px"
                    borderBottomWidth="1px"
                    borderColor="ink"
                  >
                    <Text as="span" textStyle="muted">
                      {common.platforms[link.platform]}
                    </Text>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      display="inline-flex"
                      alignItems="center"
                      gap="2"
                      minHeight="44px"
                      minWidth="0"
                      color="ink"
                      textDecoration="underline"
                      textDecorationThickness="1px"
                      textUnderlineOffset="0.25em"
                      overflowWrap="anywhere"
                      _hover={{ color: 'accentText' }}
                      _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
                    >
                      {link.platform === 'Curriculum' ? strings.downloadCv : link.handle}
                      {link.external && (
                        <>
                          <LuArrowUpRight aria-hidden="true" />
                          <VisuallyHidden>{common.newTab}</VisuallyHidden>
                        </>
                      )}
                    </Link>
                  </List.Item>
                ))}
              </List.Root>
            </Box>

            <Box display="flex" flexDirection="column">
              <ContactForm locale={locale} strings={strings.form} />
            </Box>
          </Grid>
        </Panel>
      </GridFrame>
    </Box>
  );
};
