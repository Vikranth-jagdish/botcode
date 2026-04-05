import type { Metadata } from "next";
import "./globals.css";
import { StructuredData } from "@/components/StructuredData";

const SITE_URL = "https://botcode.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BotCode — Enterprise AI, engineered with 20 years of software craft",
    template: "%s | BotCode",
  },
  description:
    "BotCode is an AI-native enterprise software company building agentic AI systems for healthcare and education. Trusted by Fortune 500 innovators since 2005.",
  keywords: [
    "enterprise AI",
    "agentic AI",
    "healthcare AI",
    "BotCode",
    "HealthPilot.ai",
    "SchoolSkies",
    "enterprise software",
    "custom AI development",
    "Chennai AI company",
  ],
  authors: [{ name: "BotCode", url: SITE_URL }],
  creator: "BotCode",
  publisher: "BotCode",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "BotCode",
    title: "BotCode — Enterprise AI, engineered with 20 years of software craft",
    description:
      "AI-native software company building agentic AI systems for healthcare and education. Trusted by Fortune 500 innovators since 2005.",
    images: [
      {
        url: "/BotCodeLogo.png",
        width: 1200,
        height: 630,
        alt: "BotCode — Enterprise AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BotCode — Enterprise AI, engineered with 20 years of software craft",
    description:
      "AI-native software company building agentic AI systems for healthcare and education. Trusted by Fortune 500 innovators since 2005.",
    images: ["/BotCodeLogo.png"],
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
  icons: {
    icon: "/BotCodeLogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <StructuredData />
        <div className="flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
