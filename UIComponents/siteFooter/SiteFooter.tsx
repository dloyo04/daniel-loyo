import { Box, Link, Text, VisuallyHidden, type LinkProps } from '@chakra-ui/react';
import { LuArrowUpRight } from 'react-icons/lu';
import type { SocialLink } from '@/features/portfolio/domain/portfolio.types';
import type { CommonStrings, FooterStrings } from '../i18n';
import { GridFrame } from '../shared/GridFrame';

const FOOTER_PLATFORMS: SocialLink['platform'][] = ['GitHub', 'LinkedIn', 'Curriculum'];

const footerLinkStyles: LinkProps = {
  textStyle: 'label',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1.5',
  minHeight: '44px',
  color: 'ink',
  textDecoration: 'none',
  _hover: { color: 'accentText', textDecoration: 'none' },
  _focusVisible: { outline: '2px solid', outlineColor: 'accent', outlineOffset: '3px' },
};

export interface SiteFooterProps {
  /** Owner name for the copyright line. */
  name: string;
  socialLinks: SocialLink[];
  /** Served CV; replaces a CMS curriculum link that has no real URL. */
  cvHref: string;
  strings: FooterStrings;
  common: Pick<CommonStrings, 'platforms' | 'newTab'>;
}

/**
 * Static footer at the end of the page, on the grid frame. A server
 * component: the year is rendered once on the server, so it never differs
 * between the server HTML and the client.
 */
export const SiteFooter = ({ name, socialLinks, cvHref, strings, common }: SiteFooterProps) => {
  const year = new Date().getFullYear();
  const links = socialLinks
    .filter((link) => FOOTER_PLATFORMS.includes(link.platform))
    .map((link) => ({ ...link, href: link.platform === 'Curriculum' ? cvHref : link.url }))
    .filter((link) => link.href && link.href !== '#');

  return (
    <Box as="footer" borderTopWidth="1px" borderColor="ink">
      <GridFrame
        display="flex"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-between"
        columnGap="6"
        rowGap="2"
        paddingBlock="4"
        paddingInline={{ base: '0', md: 'cell' }}
      >
        <Text textStyle="muted">
          © {year} {name}
        </Text>
        <Box as="nav" aria-label={strings.linksLabel} display="flex" flexWrap="wrap" columnGap="6">
          {links.map((link) => (
            <Link key={link.platform} href={link.href} target="_blank" rel="noopener noreferrer" {...footerLinkStyles}>
              {common.platforms[link.platform]}
              <LuArrowUpRight aria-hidden="true" />
              <VisuallyHidden>{common.newTab}</VisuallyHidden>
            </Link>
          ))}
        </Box>
      </GridFrame>
    </Box>
  );
};
