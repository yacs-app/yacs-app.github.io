import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.longName}`, template: `%s · ${site.name}` },
  description: site.tagline,
  icons: { icon: "/favicon.png", apple: "/logo-512.png" },
  openGraph: { title: site.name, description: site.tagline, images: ["/logo-512.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1213" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <GoogleTagManager gtmId="GTM-KVMJMS4X" />
      <body className="min-h-dvh font-sans">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
