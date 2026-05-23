import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NexaKit — AI Tools, Templates & Systems for Builders",
    template: "%s | NexaKit",
  },
  description:
    "Premium AI prompt packs, developer templates, resume systems, and productivity kits. Built for students and developers who want to move fast.",
  keywords: [
    "AI prompt packs", "developer templates", "resume templates",
    "GitHub portfolio", "student productivity", "digital products",
    "coding tools", "CS student resources",
  ],
  authors: [{ name: "NexaKit" }],
  creator: "NexaKit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexakit.com",
    siteName: "NexaKit",
    title: "NexaKit — AI Tools, Templates & Systems for Builders",
    description: "Premium AI prompt packs, developer templates, and productivity kits.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NexaKit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaKit — AI Tools for Builders",
    description: "Premium AI prompt packs, templates & systems.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://nexakit.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
