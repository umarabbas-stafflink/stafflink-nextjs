import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Hire Remote Designers",
  description:
    "Hire talented remote designers through Stafflink. Access 10,000+ Vetted Talent including UI/UX designers, graphic designers, and web designers skilled in Figma, Adobe, and more.",
  keywords:
    "hire designers, remote designers, UI designers, UX designers, graphic designers, web designers",
  alternates: { canonical: `${BASE_URL}/hire-designer` },
};

export default function HireDesignerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
