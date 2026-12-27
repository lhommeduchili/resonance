import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { SITE_URL, PUBLIC_COPY } from "@/lib/seo/public";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PUBLIC_COPY.en.title,
  description: PUBLIC_COPY.en.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-region="global">
      <body className={`${geistMono.variable} antialiased bg-background text-foreground selection:bg-highlight selection:text-background`}>
        {/* Electron Title Bar Drag Region Overlay */}
        <div style={{ WebkitAppRegion: 'drag' } as React.CSSProperties} className="fixed top-0 left-0 right-0 h-[38px] z-50 cursor-default" />

        {children}
      </body>
    </html>
  );
}
