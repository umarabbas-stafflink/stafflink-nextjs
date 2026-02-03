"use client";

import { useRef, useState } from "react";
import {
  Users,
  ClipboardCheck,
  Shield,
  Globe,
  Lock,
  Laptop,
  Briefcase,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Policy {
  id: number;
  title: string;
  description: string;
  icon: typeof Users;
}

const policies: Policy[] = [
  {
    id: 1,
    title: "People Controls",
    description:
      "Background checks, training programs, and HR policies for all team members.",
    icon: Users,
  },
  {
    id: 2,
    title: "Quality Controls",
    description:
      "Regular audits, compliance monitoring, and quality assurance processes.",
    icon: ClipboardCheck,
  },
  {
    id: 3,
    title: "Technological Controls",
    description:
      "Advanced security infrastructure with encryption and access controls.",
    icon: Shield,
  },
  {
    id: 4,
    title: "Global Infrastructure",
    description:
      "Secure cloud-based systems with redundancy and disaster recovery.",
    icon: Globe,
  },
  {
    id: 5,
    title: "Security Operations",
    description:
      "24/7 monitoring and incident response for all security threats.",
    icon: Lock,
  },
  {
    id: 6,
    title: "Endpoint Security",
    description:
      "Device management, encryption, and secure access protocols.",
    icon: Laptop,
  },
  {
    id: 7,
    title: "Secure Hiring",
    description:
      "End-to-end security in recruitment, onboarding, and employment.",
    icon: Briefcase,
  },
  {
    id: 8,
    title: "Data Controls",
    description:
      "Data classification, retention policies, and access management.",
    icon: FileText,
  },
  {
    id: 9,
    title: "HIPAA Controls",
    description:
      "Secure ePHI handling standards and BAA management for all users.",
    icon: Lock,
  },
];

export default function PoliciesProceduresSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      gsap.set(".policies-header", { y: 30, opacity: 0 });
      gsap.set(".gsap-policy-card", { y: 30, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".policies-header", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
      }).to(
        ".gsap-policy-card",
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.05 },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  const nextPolicy = () =>
    setActiveIdx((prev) => (prev + 1) % policies.length);
  const prevPolicy = () =>
    setActiveIdx((prev) => (prev - 1 + policies.length) % policies.length);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 lg:pt-28 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-8 lg:mb-16">
          <h2 className="policies-header text-2xl lg:text-[42px] font-bold text-[#0A0A44] mb-4">
            Security & Compliance
          </h2>
          <p className="policies-header text-xs lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Rigorous standards spanning HR policy and data encryption.
          </p>
        </div>

        <div className="block lg:hidden relative py-0">
          <div className="relative flex flex-col items-center">
            <div className="w-full min-h-[220px] bg-gradient-to-br from-blue-50 to-white rounded-[32px] border-2 border-blue-100 p-8 shadow-xl shadow-blue-900/5 relative z-10 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  {(() => {
                    const Icon = policies[activeIdx].icon;
                    return <Icon className="w-6 h-6 text-[#0A0A44]" />;
                  })()}
                </div>
                <h3 className="text-lg font-bold text-[#0A0A44]">
                  {policies[activeIdx].title}
                </h3>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                {policies[activeIdx].description}
              </p>
            </div>

            <div className="flex items-center gap-8 mt-8">
              <button
                onClick={prevPolicy}
                className="p-3 rounded-full bg-slate-50 border border-slate-200 text-slate-400 active:scale-95 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="text-sm font-bold text-slate-300 tracking-widest">
                <span className="text-blue-600">{activeIdx + 1}</span> /{" "}
                {policies.length}
              </div>
              <button
                onClick={nextPolicy}
                className="p-3 rounded-full bg-slate-50 border border-slate-200 text-slate-400 active:scale-95 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] aspect-square border border-blue-50 rounded-full -z-0 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] aspect-square border border-blue-50/50 rounded-full -z-0 pointer-events-none" />
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-6">
          {policies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <div
                key={policy.id}
                ref={(el) => {
                  if (el) cardRefs.current[index] = el;
                }}
                className="gsap-policy-card group p-6 border border-blue-100 rounded-2xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-blue-50 to-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-6 h-6 text-[#0A0A44] stroke-[2px]" />
                  <h3 className="text-lg font-semibold text-[#0A0A44]">
                    {policy.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#6B7280]">
                  {policy.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
