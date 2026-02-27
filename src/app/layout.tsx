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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://indoor-explorer.vercel.app"
  ),
  title: {
    default: "Indoor Explorer — Explore 3D Spaces in Your Browser",
    template: "%s | Indoor Explorer",
  },
  description:
    "Walk through cozy 3D indoor spaces in your browser. Explore furnished living rooms, bedrooms, and more in this interactive WebGL experience. No install required.",
  keywords: ["3D", "indoor", "explorer", "WebGL", "interactive", "virtual tour"],
  authors: [{ name: "Indoor Explorer" }],
  creator: "Indoor Explorer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Indoor Explorer",
    title: "Indoor Explorer — Explore 3D Spaces in Your Browser",
    description:
      "Walk through cozy 3D indoor spaces in your browser. Explore furnished rooms in this interactive WebGL experience.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Indoor Explorer — 3D interactive indoor space exploration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indoor Explorer — Explore 3D Spaces in Your Browser",
    description:
      "Walk through cozy 3D indoor spaces in your browser. Interactive WebGL experience.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
