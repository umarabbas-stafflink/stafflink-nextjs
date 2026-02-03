"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Sparkles, Star } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";

const CALENDLY_URL =
  "https://calendly.com/hamzakarrar-mystafflink/30min?hide_gdpr_banner=1&primary_color=213781";

export default function ScheduleDemoPage() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (script.parentNode === document.body) {
        document.body.removeChild(script);
      }
    };
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(".gsap-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      tl.from(
        ".gsap-title",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.3"
      );

      tl.from(
        ".gsap-right-card",
        {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      );

      tl.from(
        ".gsap-testimonial",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      <StaffLinkHeader />

      <section ref={containerRef} className="pt-5 pb-12 lg:pt-10 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 md:pb-0">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="gsap-badge inline-flex items-center gap-2 px-4 py-2 bg-[#213781]/10 rounded-full border border-gray-200 shadow-sm mb-3 md:mb-6">
              <Sparkles className="w-4 h-4 text-[#213781]" />
              <span className="text-xs md:text-sm text-[#213781]">
                Meet with Our Founder
              </span>
            </div>
            <h1 className="gsap-title text-xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Schedule a{" "}
              <span className="text-[#213781]">Strategic Consultation</span>
            </h1>
          </div>

          {/* Main Content - Calendly Widget */}
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 pt-10 md:pt-0">
            <div
              className="gsap-right-card lg:col-span-5 overflow-hidden"
              style={{ marginTop: "-65px" }}
            >
              <div
                className="calendly-inline-widget"
                data-url={CALENDLY_URL}
                style={{ minWidth: "100%", height: "800px" }}
              />
            </div>
          </div>

          {/* Testimonial Section */}
          <div className="gsap-testimonial bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#213781]/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#213781]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Trusted by Industry Leaders
                </h3>
                <p className="text-gray-500 text-sm">
                  Join 500+ companies who&apos;ve transformed their teams
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 text-sm italic mb-4">
                &quot;Hamza&apos;s insights helped us hire 5 developers in 3
                weeks. Best decision we made this year.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <Image
                    src="/images/testimonials/amit.png"
                    alt="Amit Pannu"
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Amit Pannu
                  </p>
                  <p className="text-xs text-gray-500">CTO, Bonintel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
