/**
 * Root Layout – GST & Invoice Calculator
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "GST & Invoice Calculator | Professional Billing Tool",
  description:
    "Calculate GST (5%, 12%, 18%, 28%), generate professional invoices, and download PDF bills instantly. Built by Md Faizan.",
  keywords: ["GST calculator", "invoice generator", "billing tool", "India tax", "PDF invoice"],
  authors: [{ name: "Md Faizan", url: "mailto:mdfaizan35609@gmail.com" }],
  openGraph: {
    title: "GST & Invoice Calculator",
    description: "Professional GST billing and invoice generation tool",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
