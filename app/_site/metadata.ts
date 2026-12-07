import type { Metadata } from "next";
import type { Locale } from "@/features";
import { getDictionary, LOCALE_PATHS } from "@/UIComponents/i18n";

const SITE_URL = "https://daniel-loyo.vercel.app";

/**
 * Metadata of a language's home page: localized title, description and Open
 * Graph, plus hreflang alternates linking both languages (Spanish is the
 * `x-default`, served at the root).
 */
export const buildMetadata = (locale: Locale): Metadata => {
  const { meta } = getDictionary(locale);
  const path = LOCALE_PATHS[locale];
  const alternateLocale = getDictionary(locale === "es" ? "en" : "es").meta.ogLocale;

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      default: meta.title,
      template: "%s | Daniel Loyo",
    },

    description: meta.description,

    alternates: {
      canonical: path,
      languages: {
        es: LOCALE_PATHS.es,
        en: LOCALE_PATHS.en,
        "x-default": LOCALE_PATHS.es,
      },
    },

    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      url: path,
      siteName: meta.siteName,
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
        },
      ],
      locale: meta.ogLocale,
      alternateLocale,
      type: "website",
    },

    robots: {
      index: true,
      follow: true,
    },
  };
};
