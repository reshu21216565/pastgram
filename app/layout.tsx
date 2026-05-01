import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pastgram — Your ancestor is posting",
  description:
    "An interactive social-feed-style learning platform for India's UNESCO World Heritage sites.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#8B2E1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
