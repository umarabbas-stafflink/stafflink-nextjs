"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Shield, FileCheck, Lock, Globe, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Service {
  id: number;
  title: string;
  fullTitle: string;
  description: string;
  fullDescription: string;
  icon: typeof Shield;
}

const services: Service[] = [
  {
    id: 1,
    title: "Employment Law",
    fullTitle: "Employment Law Compliance",
    description:
      "We are fully compliant, ensuring all contracts and hiring practices are handled with confidentiality.",
    fullDescription:
      "We are fully compliant, ensuring all contracts and hiring practices are handled with the highest confidentiality.",
    icon: Shield,
  },
  {
    id: 2,
    title: "SOC 2 Type II",
    fullTitle: "SOC 2 Type II",
    description:
      "Comprehensive security measures and internal controls to secure your employee and company data.",
    fullDescription:
      "Comprehensive security measures and internal controls to secure your employee and company data.",
    icon: FileCheck,
  },
  {
    id: 3,
    title: "ISO 27001",
    fullTitle: "ISO 27001: 2022",
    description:
      "ISO-certified data security. An en-route process to Globally recognized standard.",
    fullDescription:
      "ISO-certified data security. An en-route process to Globally recognized standard.",
    icon: Lock,
  },
  {
    id: 4,
    title: "GDPR Compliance",
    fullTitle: "GDPR Compliance",
    description:
      "Full GDPR compliance, upholding the highest privacy and security standards.",
    fullDescription:
      "Full GDPR compliance, upholding the highest privacy and security standards.",
    icon: Globe,
  },
];

export default function ComplianceConfidenceSection() {
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".confidence-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
      });

      tl.from(
        ".confidence-card",
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
        },
        "-=0.4"
      );

      tl.from(
        ".mobile-security-card",
        {
          x: 50,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.6"
      );

      if (buttonRef.current) {
        tl.from(
          buttonRef.current,
          { scale: 0.8, opacity: 0, duration: 0.6, ease: "back.out(1.7)" },
          "-=0.2"
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="bg-[#213781] py-16 lg:py-28 overflow-hidden relative"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-blue-300/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="confidence-header text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 md:mb-6">
            Compliance That Builds Confidence
          </h2>
          <p className="confidence-header text-sm md:text-lg text-white/80 font-medium">
            Our SOC 2 guarantee from Trust Labs with Fully secured hiring
            process
          </p>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-8 mb-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="confidence-card flex gap-4 group bg-[#EFF6FF] rounded-2xl p-8 border border-white/20 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "#FFFFFF40")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#FFFFFF20")
                }
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 bg-white text-[#213781] group-hover:bg-[#213781] group-hover:text-white">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#111827] mb-3 group-hover:text-[#213781] transition-colors">
                    {service.fullTitle}
                  </h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {service.fullDescription}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden">
          <div className="flex overflow-x-auto gap-4 no-scrollbar pb-10 snap-x snap-mandatory px-1">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className="mobile-security-card flex-shrink-0 w-[85%] snap-center bg-white rounded-3xl p-6 shadow-2xl border border-white/10"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#213781]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-[#111827]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Certified Standard
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center gap-1.5 -mt-4 mb-8">
            {services.map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-blue-300/30"
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <button
            ref={buttonRef}
            onClick={() => router.push("/schedule-demo")}
            className="group relative inline-flex items-center gap-2 px-10 py-4 text-[#213781] text-base font-medium rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 overflow-hidden z-10"
            style={{ backgroundColor: "#FFFFFF" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#F3F4F6")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#FFFFFF")
            }
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
            <span className="relative z-10">Book a Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
          </button>
        </div>
      </div>
    </section>
  );
}
