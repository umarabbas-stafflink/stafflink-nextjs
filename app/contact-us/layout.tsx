import type { Metadata } from "next";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Stafflink. Contact our team for questions about hiring remote talent, out-staffing, employer of record, or compliance.",
  keywords: "contact Stafflink, get in touch, support, remote hiring contact",
  alternates: { canonical: `${BASE_URL}/contact-us` },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
