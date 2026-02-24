import type { Metadata } from "next";
import { playfairDisplay, inter, jetbrainsMono, greatVibes } from "@/lib/fonts";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deleite Infinity | Premium Interior Design in Bengaluru",
  description:
    "Deleite Infinity designs, builds, and delivers home interiors in Bengaluru. From 1 BHK flats to villas — one team, one timeline, zero surprises.",
  openGraph: {
    title: "Deleite Infinity | Premium Interior Design in Bengaluru",
    description:
      "Deleite Infinity designs, builds, and delivers home interiors in Bengaluru. From 1 BHK flats to villas — one team, one timeline, zero surprises.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deleite Infinity | Premium Interior Design in Bengaluru",
    description:
      "Deleite Infinity designs, builds, and delivers home interiors in Bengaluru. From 1 BHK flats to villas — one team, one timeline, zero surprises.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable} ${greatVibes.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
