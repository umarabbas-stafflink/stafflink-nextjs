"use client";

import { useRef } from "react";
import Image from "next/image";
import { Scale } from "lucide-react";
import CheckIcon from "@/components/home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  "Employment contract compliance with local laws",
  "Working hours, overtime, and leave regulations",
  "Minimum wage and compensation requirements",
  "Termination and severance compliance",
  "Health & safety regulatory adherence",
];

export default function NavigateLaborLawsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sectionTrigger = {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".labor-badge", { scale: 0.8, opacity: 0 });
      gsap.set(".labor-header", { y: 30, opacity: 0 });
      gsap.set(".labor-text", { y: 30, opacity: 0 });
      gsap.set(".labor-feature", { x: -20, opacity: 0 });
      gsap.set(imageRef.current, { scale: 0.95, opacity: 0, x: -30 });
      gsap.set(overlayRef.current, { y: 20, opacity: 0, scale: 0.9 });

      gsap
        .timeline({ scrollTrigger: sectionTrigger })
        .to(".labor-badge", {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
        })
        .to(
          ".labor-header",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          ".labor-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .to(
          ".labor-feature",
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.5"
        )
        .to(
          imageRef.current,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          overlayRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        );

      gsap.to(overlayRef.current, {
        y: "-=6",
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2.5,
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <div className="relative order-2 lg:order-1 h-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full">
              <div ref={imageRef} className="relative w-full h-full min-h-[300px]">
                <Image
                  src="/images/complaince-info/navigate-complex-labor.png"
                  alt="Navigate complex labor laws"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlayRef}
                className="absolute bottom-6 left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100 max-w-[220px] md:max-w-[250px]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Scale className="w-5 h-5 text-[#213781]" />
                  <span className="text-sm text-[#111827] font-semibold">
                    Legal Coverage
                  </span>
                </div>
                <p className="text-xl md:text-2xl lg:text-2xl text-[#213781] mb-3 font-bold">
                  15+ Countries
                </p>
                <p
                  className="text-[10px] md:text-xs lg:text-xs leading-relaxed"
                  style={{ color: "#6B7280" }}
                >
                  All Labor Laws • Fully Compliant
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between order-1 lg:order-2 lg:pl-8">
            <div>
              <div
                className="labor-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full w-fit mb-6"
                style={{ backgroundColor: "#D0DBFF" }}
              >
                <span className="text-xs" style={{ color: "#213781" }}>
                  Labor Law Expertise
                </span>
              </div>

              <h2 className="labor-header font-semibold text-2xl md:text-3xl lg:text-4xl text-[#111827] leading-tight mb-6">
                Navigate complex labor laws across all jurisdictions
              </h2>

              <p className="labor-text text-sm md:text-base lg:text-lg text-[#6B7280] leading-relaxed mb-8">
                Employment laws vary dramatically by country. Our experts ensure
                you&apos;re compliant with working hours, overtime, leave policies,
                termination procedures, and all statutory requirements.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="labor-feature flex items-start gap-1"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#213781" size={18} />
                  </div>
                  <p className="text-sm md:text-base lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
