import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteProvider } from "@/src/components/providers/SiteProvider";
import { SiteHeader } from "@/src/components/layout/SiteHeader";
import { SiteFooter } from "@/src/components/layout/SiteFooter";
import { MobileBottomBar } from "@/src/components/layout/MobileBottomBar";
import { SearchCommandModal } from "@/src/components/layout/SearchCommandModal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#FCFAFA",
};

export const metadata: Metadata = {
  title: {
    default: "ALFA University College | Inspire. Innovate. Impact",
    template: "%s | ALFA University College",
  },
  description:
    "MOHE-registered and MQA-accredited private university college in Subang Jaya, Malaysia offering 64 Foundation, TVET, Diploma, Bachelor, Master, and PhD programmes.",
  metadataBase: new URL("https://alfa.edu.my"),
  icons: {
    icon: "/images/brand/alfa-logo-light.png",
    shortcut: "/images/brand/alfa-logo-light.png",
    apple: "/images/brand/alfa-logo-light.png",
  },
  openGraph: {
    type: "website",
    siteName: "ALFA University College",
    locale: "en_MY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alata&family=Playfair:wght@500;600&family=Source+Code+Pro:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--light-primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--light-on-primary)] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileBottomBar />
          <SearchCommandModal />
        </SiteProvider>
      </body>
    </html>
  );
}
