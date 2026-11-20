import { buildMetadata } from "../../_site/metadata";
import { HomePage } from "../../_site/HomePage";

export const metadata = buildMetadata("en");

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
