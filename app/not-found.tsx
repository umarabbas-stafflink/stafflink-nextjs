import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: "noindex, follow",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p>This page could not be found.</p>
      <Link href="/" className="text-brand hover:text-brand-hover underline">
        Return home
      </Link>
    </div>
  );
}
