import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Hire Remote Developers",
  description:
    "Hire skilled remote developers through Stafflink. Access 10,000+ Vetted Talent in various technologies including React, Node.js, Python, and more.",
  keywords:
    "hire developers, remote developers, freelance developers, software developers, web developers, full stack developers",
  alternates: { canonical: `${BASE_URL}/hire-developer` },
};

export default function HireDeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
