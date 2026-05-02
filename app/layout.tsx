import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

const SITE_TITLE = "Commercial Intelligence OS — Energy Services";
const SITE_DESCRIPTION =
  "AI-native prototype that converts public tender, award, and competitor signals into structured commercial intelligence: bid/no-bid logic, win/loss memory, executive briefs, and sales actions.";

// Override at deploy time via NEXT_PUBLIC_SITE_URL or hardcode the Vercel URL.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://commercial-intelligence-os.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · Commercial Intelligence OS",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Commercial Intelligence OS",
  authors: [{ name: "Commercial Intelligence OS · prototype" }],
  keywords: [
    "AI",
    "commercial intelligence",
    "tender intelligence",
    "energy services",
    "oilfield services",
    "win/loss memory",
    "executive briefing",
    "competitor radar",
  ],
  openGraph: {
    type: "website",
    siteName: "Commercial Intelligence OS",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050d1f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main" className="max-w-7xl mx-auto px-6 py-8 md:py-10 lg:py-12">
          {children}
        </main>
        <footer className="border-t border-graphite-800 mt-16 py-6 px-6 text-center text-xs text-slate-500">
          <p>
            Public-source demo prototype · Not for confidential bid use ·{" "}
            <span className="text-slate-400">
              Human approval required for any operational decision
            </span>
          </p>
        </footer>
      </body>
    </html>
  );
}
