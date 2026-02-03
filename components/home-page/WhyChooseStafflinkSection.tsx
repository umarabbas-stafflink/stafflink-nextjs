"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Clock, Users, Plus, Minus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: Shield,
    title: "Fully compliant",
    description:
      "We handle all legal requirements, tax compliance, and employment regulations across 150+ countries.",
    theme: {
      bg: "from-[#213781] to-[#1a2b6d]",
      titleColor: "text-[#213781]",
      border: "border-[#213781]/20",
    },
  },
  {
    icon: Clock,
    title: "24/7 support",
    description:
      "Our dedicated team is always available to help you with any questions or issues.",
    theme: {
      bg: "from-[#4A1D6E] to-[#3d1857]",
      titleColor: "text-[#4A1D6E]",
      border: "border-[#4A1D6E]/20",
    },
  },
  {
    icon: Users,
    title: "Seamless onboarding",
    description:
      "Get your new team members up and running quickly with our streamlined onboarding process.",
    theme: {
      bg: "from-emerald-600 to-teal-700",
      titleColor: "text-emerald-700",
      border: "border-emerald-600/20",
    },
  },
];

export default function WhyChooseStafflinkSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const q = gsap.utils.selector(containerRef);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(q(".gsap-header"), { y: 40, opacity: 0, duration: 1.0, ease: "power3.out" });

      tl.from(q(".gsap-benefit-card"), {
        y: 50,
        opacity: 0,
        scale: 0.9,
        duration: 1.0,
        stagger: 0.2,
        ease: "power3.out",
      }, "-=0.6");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative bg-white pb-12 pt-2 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="gsap-header text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Why companies choose Stafflink
          </h2>
          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto">
            We make global hiring simple, compliant, and hassle-free
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="gsap-benefit-card group relative">
                <div
                  className={`relative bg-white rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border-2 ${benefit.theme.border} overflow-hidden h-full`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.theme.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
                  />
                  <div
                    className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.theme.bg} flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg`}
                  >
                    <IconComponent className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="relative z-10">
                    <h3
                      className={`text-2xl font-bold ${benefit.theme.titleColor} mb-4 group-hover:text-white transition-colors duration-500`}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      className={`text-gray-700 text-base leading-relaxed group-hover:text-white/90 transition-colors duration-500`}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-4">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={index}
                onClick={() => setExpandedIndex(index)}
                className={`relative overflow-hidden transition-all duration-500 ease-in-out rounded-[2rem] border-2 ${benefit.theme.border} ${isExpanded ? "bg-white shadow-xl scale-[1.02]" : "bg-gray-50"}`}
              >
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${benefit.theme.bg} flex items-center justify-center shadow-md`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3
                      className={`font-bold text-lg ${isExpanded ? benefit.theme.titleColor : "text-gray-900"}`}
                    >
                      {benefit.title}
                    </h3>
                  </div>
                  <div
                    className={`transition-transform duration-500 ${isExpanded ? "rotate-0" : "rotate-180"}`}
                  >
                    {isExpanded ? (
                      <Minus size={20} className={benefit.theme.titleColor} />
                    ) : (
                      <Plus size={20} className="text-gray-400" />
                    )}
                  </div>
                </div>

                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="px-6 pb-8 pl-[4.5rem]">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
