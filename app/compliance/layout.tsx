import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Payroll & Compliance Management",
  description:
    "Streamline payroll and compliance for your global team with Stafflink. Automated payroll processing, tax compliance, and regulatory adherence across 15+ countries.",
  keywords:
    "payroll management, compliance, global payroll, tax compliance, payroll automation, HR compliance",
  alternates: { canonical: `${BASE_URL}/compliance` },
};

export default function ComplianceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
