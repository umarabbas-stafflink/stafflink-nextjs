import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Schedule a Demo",
  description:
    "Schedule a strategic consultation with Stafflink to learn how we can help you hire, manage, and pay your global remote team.",
  keywords:
    "schedule demo, book consultation, Stafflink demo, talent platform demo",
  alternates: { canonical: `${BASE_URL}/schedule-demo` },
};

export default function ScheduleDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
