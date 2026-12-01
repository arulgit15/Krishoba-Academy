import type { Metadata, Viewport } from "next";
import {
  Noto_Sans_Tamil,
  Plus_Jakarta_Sans,
  Source_Serif_4,
} from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { getSiteSettings } from "@/lib/content/repository";
import { getBaseDomain } from "@/lib/seo/schema";
import "@/styles/globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-tamil",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF8F2",
};

export function generateMetadata(): Metadata {
  const site = getSiteSettings();
  const baseUrl = getBaseDomain(site);
  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
  const bingVerification =
    process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${site.academyName} | TNPSC & Tamil Nadu Competitive Exam Coaching`,
      template: `%s | ${site.academyName}`,
    },
    description: `${site.academyName} — Structured preparation for TNPSC Group I, II, IIA, IV & VAO, TNUSRB SI/Police, and TET/TRB with verified TNPSC job updates.`,
    openGraph: {
      siteName: site.academyName,
      locale: "en_IN",
      type: "website",
    },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [
        {
          url: "/icons/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
      shortcut: ["/favicon.ico"],
    },
    verification: {
      google: googleVerification,
      other: bingVerification ? { "msvalidate.01": bingVerification } : undefined,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${plusJakarta.variable} ${notoSansTamil.variable}`}
    >
      <body className="min-h-screen bg-ivory text-ink antialiased">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
