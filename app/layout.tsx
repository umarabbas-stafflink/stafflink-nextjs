import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const BASE_URL = "https://mystafflink.co";
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/logo/staff-link-logo.png`;

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const viewport: Viewport = {
  themeColor: "#213781",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Stafflink - World's First Smart, On-Demand Talent Platform | Democratizing Opportunity",
    template: "%s | Stafflink",
  },
  description:
    "Stafflink is the world's first smart, on-demand talent platform making it easy to hire, manage, and pay your global team. We simplify remote work, so you can focus on growing your business.",
  keywords: [
    "Stafflink",
    "talent platform",
    "remote hiring",
    "global talent",
    "remote work",
    "talent marketplace",
    "hire developers",
    "hire designers",
    "payroll management",
    "time tracking",
    "remote team management",
    "global workforce",
    "on-demand talent",
  ],
  authors: [{ name: "Stafflink" }],
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Stafflink",
    locale: "en_US",
    title: "Stafflink - World's First Smart, On-Demand Talent Platform",
    description:
      "Stafflink is the world's first smart, on-demand talent platform making it easy to hire, manage, and pay your global team. We simplify remote work, so you can focus on growing your business.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Stafflink" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stafflink - World's First Smart, On-Demand Talent Platform",
    description:
      "Stafflink is the world's first smart, on-demand talent platform making it easy to hire, manage, and pay your global team. We simplify remote work, so you can focus on growing your business.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Stafflink",
  url: BASE_URL,
  logo: DEFAULT_OG_IMAGE,
  description:
    "Stafflink is the world's first smart, on-demand talent platform making it easy to hire, manage, and pay your global team.",
  sameAs: [] as string[],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${roboto.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-79JZMPYL8D"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-79JZMPYL8D');
          `}
        </Script>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
