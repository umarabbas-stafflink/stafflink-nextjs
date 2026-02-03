"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Shield,
  FileCheck,
  Globe,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const complianceData = [
  {
    id: 1,
    title: "HIPAA",
    fullTitle: "HIPAA Compliance",
    description:
      "We are fully HIPAA-compliant, ensuring all healthcare-related data is handled with the highest confidentiality.",
    icon: Shield,
  },
  {
    id: 2,
    title: "SOC 2",
    fullTitle: "SOC 2 Type II",
    description:
      "Our SOC 2 Type II certification shows our commitment to top security and data integrity standards.",
    icon: FileCheck,
  },
  {
    id: 3,
    title: "ISO",
    fullTitle: "ISO 27001: 9001",
    description:
      "We take data security seriously. As an ISO 27001-certified company, we follow globally recognized standards.",
    icon: Globe,
  },
  {
    id: 4,
    title: "GDPR",
    fullTitle: "GDPR Compliance",
    description:
      "We fully comply with GDPR, upholding the highest data privacy and security standards.",
    icon: Lock,
  },
];

export default function ComplianceSection({
  accentColor = "#213781",
  accentColorHover = "#1a2b6b",
  iconBgColor = "#EFF6FF",
}: {
  accentColor?: string;
  accentColorHover?: string;
  iconBgColor?: string;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".compliance-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      tl.from(
        ".compliance-card",
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          clearProps: "all",
        },
        "-=0.4"
      );

      tl.from(
        ".mobile-trust-hub",
        { scale: 0.95, opacity: 0, duration: 0.6 },
        "-=0.6"
      );

      if (buttonRef.current) {
        gsap.set(buttonRef.current, { opacity: 1 });
        tl.from(
          buttonRef.current,
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="bg-[#FAFAFA] py-10 md:py-20 lg:py-28 overflow-hidden relative"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-blue-100/30 blur-[100px] rounded-full -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="compliance-header text-3xl md:text-5xl font-bold text-[#0F172A] tracking-tight mb-4 md:mb-6 leading-tight">
            Compliance That <br className="hidden md:block" />
            <span style={{ color: accentColor }}>Builds Confidence</span>
          </h2>
          <p className="compliance-header text-sm md:text-lg text-gray-500 font-medium">
            Over 500 businesses trust Stafflink with their remote hiring needs.
          </p>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-8 mb-16">
          {complianceData.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="compliance-card group bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-12px_rgba(33,55,129,0.1)] transition-all duration-300 flex flex-row gap-6 items-start"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = accentColor + "20";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                }}
              >
                <div className="shrink-0">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300"
                    style={{ backgroundColor: iconBgColor, color: accentColor }}
                  >
                    <IconComponent className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3 transition-colors">
                    {item.fullTitle}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden mobile-trust-hub mb-10">
          <div className="flex p-1 bg-gray-200/50 rounded-2xl mb-6">
            {complianceData.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(i)}
                className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${
                  activeTab === i
                    ? "bg-white text-[#213781] shadow-sm scale-100"
                    : "text-gray-400 scale-95"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 text-center animate-in fade-in zoom-in duration-500">
            {(() => {
              const IconComponent = complianceData[activeTab].icon;
              return (
                <div
                  className="inline-flex w-16 h-16 rounded-2xl items-center justify-center mb-6"
                  style={{ backgroundColor: iconBgColor, color: accentColor }}
                >
                  <IconComponent size={32} strokeWidth={1.5} />
                </div>
              );
            })()}
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {complianceData[activeTab].fullTitle}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {complianceData[activeTab].description}
            </p>
            <div className="flex justify-center items-center gap-2 text-[10px] font-bold text-green-500 uppercase tracking-widest">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Verified Standard
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-8 md:mt-12">
          <button
            ref={buttonRef}
            onClick={() => router.push("/compliance-info")}
            className="group relative inline-flex items-center gap-2 px-10 py-4 text-white font-medium rounded-full shadow-lg transition-all duration-300 overflow-hidden z-10"
            style={{ backgroundColor: accentColor, opacity: 1 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = accentColorHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = accentColor;
            }}
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
            <ShieldCheck className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Trust Page</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
          </button>
        </div>
      </div>
    </section>
  );
}
