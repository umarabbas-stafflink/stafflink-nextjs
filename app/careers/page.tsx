"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";

const BAMBOOHR_SCRIPT_SRC = "https://stafflink.bamboohr.com/js/embed.js";

export default function CareersPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const pathname = usePathname();
  const [renderKey, setRenderKey] = useState(0);

  useEffect(() => {
    setRenderKey((prev) => prev + 1);

    const timer = setTimeout(() => {
      const div = containerRef.current;
      if (!div) return;

      const existingScript = document.querySelector(
        `script[src="${BAMBOOHR_SCRIPT_SRC}"]`
      );
      if (existingScript) {
        existingScript.remove();
      }

      const script = document.createElement("script");
      script.src = BAMBOOHR_SCRIPT_SRC;
      script.type = "text/javascript";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      scriptRef.current = script;
    }, 300);

    return () => {
      clearTimeout(timer);
      if (scriptRef.current?.parentNode === document.body) {
        document.body.removeChild(scriptRef.current);
        scriptRef.current = null;
      }
    };
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white">
      <StaffLinkHeader />

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Join the Stafflink Team
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Help us build the future of remote work. Explore open positions
              and find your next opportunity.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8">
            <div
              ref={containerRef}
              key={renderKey}
              id="BambooHR"
              data-domain="stafflink.bamboohr.com"
              data-version="1.0.0"
              data-departmentId=""
              style={{ minHeight: "600px", width: "100%" }}
            />
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
