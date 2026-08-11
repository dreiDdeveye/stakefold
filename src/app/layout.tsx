import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stakefold — Onchain staking, simplified",
  description:
    "An independent, non-custodial staking prototype for Robinhood Chain Testnet. STF and test rewards have no monetary value.",
  applicationName: "Stakefold",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Stakefold — Onchain staking, simplified",
    description: "A testnet-only, non-custodial staking prototype built for Robinhood Chain Testnet.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
