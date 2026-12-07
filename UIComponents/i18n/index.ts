import type { Locale } from "@/features/portfolio/domain/locale";
import { en } from "./en";
import { es } from "./es";

export type { StackNodeCopy, StackNodeId } from "./es";

/** Shape of a UI dictionary, defined by the Spanish source. */
export type Dictionary = typeof es;

export type CommonStrings = Dictionary["common"];
export type NavStrings = Dictionary["nav"];
export type HeroStrings = Dictionary["hero"];
export type DiagramStrings = Dictionary["diagram"];
export type SequenceStrings = Dictionary["sequence"];
export type ConsoleStrings = Dictionary["console"];
export type ContactStrings = Dictionary["contact"];
export type FooterStrings = Dictionary["footer"];

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Fills `{name}` placeholders of a dictionary template, e.g. `goToStep`. */
export const formatMessage = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/** Home path of each language: Spanish at the root, English under `/en`. */
export const LOCALE_PATHS: Record<Locale, string> = { es: "/", en: "/en" };

/** Each language's short code for the switch and its name in its own language. */
export const LANGUAGE_NAMES: Record<Locale, { code: string; name: string }> = {
  es: { code: "ES", name: "Español" },
  en: { code: "EN", name: "English" },
};
