import type { Metadata } from "next";
import localFont from 'next/font/local';
import { Michroma, Share_Tech_Mono } from "next/font/google";
import { Provider } from "@/components/ui/provider";
import { Toaster } from "@/components/ui/toaster";

// Body face for running copy.
const satoshi = localFont({
  src: './fonts/Satoshi-Variable.woff2',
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

export const metadata: Metadata = {
  metadataBase: new URL("https://daniel-loyo.vercel.app"),

  title: {
    default: "Daniel Loyo - Dev",
    template: "%s | Daniel Loyo",
  },

  description: "Portafolio de Daniel Loyo Software Devepoler, ven a ver mis proyectos!",

  openGraph: {
    title: "Daniel Loyo - Dev",
    description: "Explora mis proyectos de Desarrollo Web!",
    url: "https://daniel-loyo.vercel.app",
    siteName: "Portafolio de Daniel Loyo",
    images: [
      {
        url: "https://daniel-loyo.vercel.app/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_VE",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="es"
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