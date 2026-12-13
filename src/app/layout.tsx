import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { org } from "@/lib/content";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://firmadvocacy.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${org.shortName} — ${org.fullName}`,
  description: org.description,
  openGraph: {
    title: `${org.shortName} — ${org.fullName}`,
    description: org.description,
    url: siteUrl,
    siteName: org.shortName,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${sourceSerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
