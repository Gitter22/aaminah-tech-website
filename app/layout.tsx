import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aaminah Tech | Technology you can trust",
  description:
    "Free software for the Muslim community, plus custom digital solutions for institutions, schools, and growing businesses.",
  keywords: [
    "Aaminah Tech",
    "Muslim community software",
    "mosque management software",
    "madresa software",
    "Islamic school CRM",
    "custom software development",
  ],
  applicationName: "Aaminah Tech",
  category: "technology",
  openGraph: {
    title: "Aaminah Tech | Technology you can trust",
    description:
      "Purpose-driven products for the Ummah and custom software solutions for organizations and businesses.",
    type: "website",
    siteName: "Aaminah Tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaminah Tech | Technology you can trust",
    description:
      "Purpose-driven software for the Muslim community and custom solutions for modern organizations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
