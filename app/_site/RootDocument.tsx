import localFont from 'next/font/local';
import { Michroma, Share_Tech_Mono } from "next/font/google";
import type { Locale } from "@/features";
import { Provider } from "@/components/ui/provider";
import { Toaster } from "@/components/ui/toaster";

// Body face for running copy.
const satoshi = localFont({
  src: '../fonts/Satoshi-Variable.woff2',
  display: 'swap',
  variable: '--font-satoshi',
});

// Wide squared display face for tracked-caps headings.
const display = Michroma({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// Monospaced face for labels, readouts and serial codes.
const mono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export interface RootDocumentProps {
  /** Page language, written to `<html lang>`. */
  locale: Locale;
  children: React.ReactNode;
}

/**
 * The HTML document shared by both languages. Each language has its own root
 * layout (route groups `(es)` and `(en)`), so `<html lang>` is right in the
 * static HTML of every page without reading the request.
 */
export function RootDocument({ locale, children }: Readonly<RootDocumentProps>) {
  return (
    <html
      suppressHydrationWarning
      lang={locale}
      className={`${satoshi.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        <Provider>
          {children}
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
