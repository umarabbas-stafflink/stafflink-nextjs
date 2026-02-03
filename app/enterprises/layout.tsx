import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Enterprise Solutions",
  description:
    "Scale your business with Stafflink's enterprise solutions. Access 10,000+ Vetted Talent, manage large remote teams, streamline hiring, and ensure compliance at scale.",
  keywords:
    "enterprise solutions, enterprise hiring, large team management, enterprise remote work, scalable talent platform",
  alternates: { canonical: `${BASE_URL}/enterprises` },
};

export default function EnterprisesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
