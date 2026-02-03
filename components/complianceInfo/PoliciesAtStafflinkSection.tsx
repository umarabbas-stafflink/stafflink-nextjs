"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Policy {
  id: number;
  title: string;
  description: string;
}

const policies: Policy[] = [
  {
    id: 1,
    title: "Acceptable Use Policy",
    description:
      "Provides standards for our platforms to maintain integrity and security.",
  },
  {
    id: 2,
    title: "Access Control Policy",
    description:
      "Restricts sensitive data via role-mapping based on business needs.",
  },
  {
    id: 3,
    title: "Employment Policy",
    description:
      "Safeguards assets, ensuring trust integrity and reliability.",
  },
  {
    id: 4,
    title: "Data Retention Policy",
    description:
      "Protects sensitive data storage through secure backups and cloud infrastructure.",
  },
  {
    id: 5,
    title: "Security Controls Policy",
    description:
      "Governed by security policies data, ensuring ISO implementation compliance.",
  },
  {
    id: 6,
    title: "Terms of Service",
    description:
      "Understanding your rights while ensuring compliance & protecting both parties.",
  },
];

export default function PoliciesAtStafflinkSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.set(".policies-header", { y: 30, opacity: 0 });
      gsap.set(".gsap-policy-card", { y: 30, opacity: 0 });

      tl.to(".policies-header", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
      }).to(
        ".gsap-policy-card",
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
        "-=0.4"
      );

      if (typeof window !== "undefined" && window.innerWidth < 768) {
        policies.forEach((_, i) => {
          gsap.to(`.roadmap-item-${i}`, {
            scrollTrigger: {
              trigger: `.roadmap-item-${i}`,
              start: "top 60%",
              end: "bottom 40%",
              toggleActions: "play reverse play reverse",
            },
            borderColor: "#2563eb",
            backgroundColor: "#f8fafc",
            scale: 1.02,
            duration: 0.3,
          });
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="policies-header text-2xl lg:text-[42px] font-bold text-[#0A0A44] mb-4">
            Policies At Stafflink
          </h2>
          <p className="policies-header text-sm lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Transparency and compliance built into every layer of our
            infrastructure.
          </p>
        </div>

        <div className="block md:hidden relative">
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-slate-100 z-0" />

          <div className="flex flex-col gap-6 relative z-10">
            {policies.map((policy, idx) => (
              <div
                key={policy.id}
                className={`roadmap-item-${idx} flex gap-4 p-4 rounded-2xl border border-transparent transition-all duration-300`}
              >
                <div className="shrink-0 w-5 h-5 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center z-10 mt-1 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#0A0A44] mb-1">
                    {policy.title}
                  </h3>
                  <p className="text-[11px] text-[#6B7280] leading-relaxed mb-3">
                    {policy.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                    View Policy <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {policies.map((policy, index) => (
            <div
              key={policy.id}
              ref={(el) => {
                if (el) cardRefs.current[index] = el;
              }}
              className="gsap-policy-card group flex flex-col justify-between p-6 rounded-2xl border border-gray-200 bg-white hover:border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0A0A44] mb-3">
                  {policy.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6B7280] mb-6">
                  {policy.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[#0A0A44] font-semibold text-sm cursor-pointer group-hover:text-blue-600 transition-colors">
                <span>View Policy</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
