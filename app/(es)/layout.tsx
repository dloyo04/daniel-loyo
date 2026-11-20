import { RootDocument } from "../_site/RootDocument";

/** Root layout of the Spanish site (default language, served at `/`). */
export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
