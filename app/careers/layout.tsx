import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Careers - Join the Stafflink Team",
  description:
    "Join the Stafflink team and help us build the future of remote work. Explore open positions and apply today.",
  keywords: "careers, jobs, join stafflink, remote jobs, hiring",
  alternates: { canonical: `${BASE_URL}/careers` },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
