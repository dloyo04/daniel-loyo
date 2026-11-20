import { RootDocument } from "../_site/RootDocument";

/** Root layout of the English site, served under `/en`. */
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
