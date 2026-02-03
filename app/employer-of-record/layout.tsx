import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Employer of Record (EOR) Services",
  description:
    "Simplify global hiring with Stafflink's Employer of Record services. Hire Vetted Talent in 180+ countries while we handle compliance, payroll, and legal requirements.",
  keywords:
    "employer of record, EOR services, global hiring, international payroll, compliance management",
  alternates: { canonical: `${BASE_URL}/employer-of-record` },
};

export default function EmployerOfRecordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
