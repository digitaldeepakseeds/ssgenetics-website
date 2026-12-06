import type { Metadata } from "next";
import { Inter, Manrope, Poppins } from "next/font/google";
import { content } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const { site } = content;

export const metadata: Metadata = {
  title: site.seo.title || site.name || undefined,
  description: site.seo.description || undefined,
  keywords: site.seo.keywords.length > 0 ? site.seo.keywords : undefined,
  icons: site.favicon ? { icon: site.favicon } : undefined,
  openGraph: {
    title: site.seo.openGraph.title || site.seo.title || site.name || undefined,
    description: site.seo.openGraph.description || site.seo.description || undefined,
    type: (site.seo.openGraph.type as "website") || "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
