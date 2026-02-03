import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Outsourcing Services",
  description:
    "Outsource your projects to expert remote teams through Stafflink. Access skilled professionals for development, design, and marketing projects.",
  keywords:
    "outsourcing, remote outsourcing, project outsourcing, offshore development, remote teams",
  alternates: { canonical: `${BASE_URL}/outsourcing` },
};

export default function OutsourcingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
