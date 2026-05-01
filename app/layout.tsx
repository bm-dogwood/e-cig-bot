import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://e-cig.bot"),
  title: {
    default: "E-CIG.BOT | E-Cigarette Laws, FDA Rules & Vaping Regulations",
    template: "%s | E-CIG.BOT",
  },
  description:
    "Your authoritative source for e-cigarette laws, FDA regulations, vape taxes, and vaping news across all 50 states.",
  keywords: [
    "e-cigarette laws",
    "vaping regulations",
    "FDA vape rules",
    "vape taxes",
    "vaping laws by state",
    "e-cigarette regulations",
    "vape legislation",
    "vaping news",
    "FDA tobacco regulations",
    "vape compliance",
  ],
  openGraph: {
    type: "website",
    siteName: "E-CIG.BOT",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@ecigbot",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "E-CIG.BOT",
    url: "https://e-cig.bot",
    description:
      "Your authoritative source for e-cigarette laws, FDA regulations, vape taxes, and vaping news across all 50 states.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://e-cig.bot/",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
