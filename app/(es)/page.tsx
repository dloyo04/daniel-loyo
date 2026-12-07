import { buildMetadata } from "../_site/metadata";
import { HomePage } from "../_site/HomePage";

export const metadata = buildMetadata("es");

export default function SpanishHomePage() {
  return <HomePage locale="es" />;
}
