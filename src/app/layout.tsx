import type { Metadata, Viewport } from "next";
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
  title: {
    default: "AlphaSignal — Understand the market. Instantly.",
    template: "%s · AlphaSignal",
  },
  description:
    "Event intelligence for traders. Every important market event — explained with impact, history, and honest confidence.",
  metadataBase: new URL("https://alphasignal.ai"),
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-bg-base font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
