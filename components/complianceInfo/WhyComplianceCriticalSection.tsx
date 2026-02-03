"use client";

import { useRef } from "react";
import Image from "next/image";
import CheckIcon from "@/components/home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  "Expert knowledge of local labor laws and regulations",
  "GDPR, CCPA, and global data protection compliance",
  "Employment contract review and legal compliance",
  "Regular audits and compliance monitoring",
  "Real-time regulatory updates and alerts",
  "Dedicated compliance specialists available 24/7",
];

export default function WhyComplianceCriticalSection() {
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

      gsap.set(".compliance-header", { y: 30, opacity: 0 });
      gsap.set(".compliance-text", { y: 30, opacity: 0 });
      gsap.set(".compliance-feature", { x: -20, opacity: 0 });
      gsap.set(imageRef.current, { scale: 0.95, opacity: 0, x: 30 });
      gsap.set(overlayRef.current, { y: 20, opacity: 0, scale: 0.9 });

      gsap
        .timeline({ scrollTrigger: sectionTrigger })
        .to(".compliance-header", {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        })
        .to(
          ".compliance-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          ".compliance-feature",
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
        y: "-=8",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:pb-20 lg:pt-0"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <h2 className="compliance-header text-xl md:text-3xl lg:text-4xl font-semibold text-[#111827] leading-tight mb-3 md:mb-4">
              Why Compliance is Critical
            </h2>
            <p className="compliance-text text-xs md:text-base lg:text-base font-normal text-[#6B7280] leading-relaxed mb-4 md:mb-8">
              Operating globally without proper compliance can lead to severe
              penalties, legal issues, and reputational damage. A single
              violation can cost millions in fines and damage your brand
              forever.
            </p>
            <p className="compliance-text text-xs md:text-base lg:text-base font-normal text-[#6B7280] leading-relaxed mb-4 md:mb-8">
              Stafflink provides comprehensive compliance management across all
              employment regulations, data protection laws, and
              industry-specific requirements in 15+ countries.
            </p>
            <div className="space-y-3 md:space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="compliance-feature flex items-start gap-2 md:gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#0A0A44" size={16} />
                  </div>
                  <p className="text-xs md:text-sm lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[250px] md:h-full">
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl h-full">
              <div ref={imageRef} className="relative w-full h-full">
                <Image
                  src="/images/complaince-info/why-compliance-critical.png"
                  alt="Compliance critical"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlayRef}
                className="absolute bottom-3 left-3 md:bottom-6 md:left-6 bg-[#213781] rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg md:shadow-xl max-w-[180px] md:max-w-[220px] lg:max-w-[250px]"
              >
                <p className="text-xl md:text-2xl lg:text-3xl text-white font-semibold mb-0.5 md:mb-1 leading-tight">
                  Zero
                </p>
                <p className="text-[9px] md:text-[10px] lg:text-xs text-white">
                  Compliance Violations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
