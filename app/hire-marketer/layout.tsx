import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Hire Remote Marketers",
  description:
    "Hire expert remote marketers through Stafflink. Access 10,000+ Vetted Talent including digital marketers, SEO specialists, content marketers, and social media experts.",
  keywords:
    "hire marketers, remote marketers, digital marketers, SEO specialists, content marketers, social media marketers",
  alternates: { canonical: `${BASE_URL}/hire-marketer` },
};

export default function HireMarketerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
