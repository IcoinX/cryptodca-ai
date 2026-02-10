import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CryptoDCA AI - Automated Dollar Cost Averaging on Base",
  description: "Automate your crypto investments with dollar-cost averaging on Base network. Set up recurring buys, track your portfolio, and let AI optimize your strategy.",
  keywords: ["crypto", "DCA", "dollar cost averaging", "Base", "Ethereum", "DeFi", "automated trading"],
  openGraph: {
    title: "CryptoDCA AI",
    description: "Automated Dollar Cost Averaging on Base Network",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
