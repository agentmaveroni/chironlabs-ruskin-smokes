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
  title: "Ruskin Smokes | Ruskin's Premier Smoke Shop",
  description:
    "Ruskin Smokes — Ruskin, FL's premier smoke shop. Vapes, Delta-8, Delta-9, CBD, hookah, premium glass pipes, rolling papers & accessories. Open Mon–Sat 9am–9pm, Sun 10am–8pm. 2406 E College Ave #1, Ruskin, FL 33570.",
  keywords: [
    "smoke shop Ruskin FL",
    "vape shop Ruskin",
    "delta 8 Ruskin FL",
    "CBD Ruskin Florida",
    "hookah Ruskin",
    "glass pipes Ruskin FL",
    "Ruskin Smokes",
    "smoke shop near me",
  ],
  openGraph: {
    title: "Ruskin Smokes | Ruskin's Premier Smoke Shop",
    description:
      "Vapes, Delta-8, Delta-9, CBD, hookah, premium glass & accessories in Ruskin, FL. Open Mon–Sat 9am–9pm, Sun 10am–8pm.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
