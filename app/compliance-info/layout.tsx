import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Compliance Information",
  description:
    "Learn about global compliance requirements and how Stafflink helps you navigate labor laws, tax regulations, and employment policies worldwide.",
  keywords:
    "compliance information, labor laws, employment compliance, global compliance, HR policies, employment regulations",
  alternates: { canonical: `${BASE_URL}/compliance-info` },
};

export default function ComplianceInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
