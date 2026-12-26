import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import {
  buildPersonJsonLd,
  buildProfilePageJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/content";
import Chatbot from "@/components/Chatbot";
import ThemeProvider from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: { google: "GEQruteryUxlx-z_gClkm8En1aC_tqOZfO3qDcKtcUk" },
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s — Aditya Sinha",
  },
  description: SITE.description,
  applicationName: SITE.name,
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

const structuredData = [
  buildPersonJsonLd(),
  buildWebsiteJsonLd(),
  buildProfilePageJsonLd(),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={geistSans.variable}
      suppressHydrationWarning
    >
      <body className="antialiased bg-bg text-ink">
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          {children}
          <Chatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
