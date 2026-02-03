"use client";

import { useRef } from "react";
import { Shield, Users, Zap, Globe, TrendingUp, BarChart3 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level encryption, SOC 2 Type II, and ISO 27001 certified infrastructure.",
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    description:
      "Your dedicated success manager ensures seamless operations and support.",
  },
  {
    icon: Zap,
    title: "Rapid Scaling",
    description: "Scale from 1 to 100+ team members in days, not months.",
  },
  {
    icon: Globe,
    title: "Global Onboarding",
    description:
      "Hire talent from 150+ countries with full compliance coverage.",
  },
  {
    icon: TrendingUp,
    title: "Flexible Pricing",
    description:
      "Custom pricing models tailored to your enterprise needs and scale.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Real-time dashboards and insights to track team performance and ROI.",
  },
];

export default function EnterpriseScaleSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".enterprise-scale-card") as HTMLElement[];
      const header = containerRef.current?.querySelector(".enterprise-scale-header") as HTMLElement | null;
      const targets = [header, ...cards].filter((t): t is HTMLElement => t != null);

      gsap.set(targets, {
        opacity: 0,
        y: 30,
        filter: "blur(8px)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      if (header) {
        tl.to(header, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
        });
      }

      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.6"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-slate-50/50 py-6 md:py-12 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="enterprise-scale-header max-w-3xl mx-auto text-center mb-6 md:mb-12 lg:mb-16 opacity-0">
          <h2 className="text-lg md:text-2xl lg:text-4xl font-extrabold text-[#111827] mb-2 md:mb-4 tracking-tight">
            Built for Enterprise Scale
          </h2>
          <p className="text-slate-500 text-[11px] md:text-sm lg:text-lg leading-tight md:leading-normal">
            Everything you need to hire, manage, and empower your remote teams,
            all in one place.
          </p>
        </div>

        <div className="md:hidden">
          <div className="flex overflow-x-auto gap-3 pb-3 no-scrollbar snap-x snap-mandatory -mx-4 px-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="enterprise-scale-card flex-shrink-0 w-[280px] snap-center opacity-0"
                >
                  <div className="bg-white rounded-xl p-4 h-full shadow-sm border border-gray-100/50 active:scale-[0.98] transition-transform">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#35063E15] flex items-center justify-center flex-shrink-0">
                        <Icon
                          className="w-5 h-5 text-[#35063E]"
                          strokeWidth={1.8}
                        />
                      </div>
                      <h3 className="text-sm font-bold text-[#111827] tracking-tight leading-tight flex-1">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-[#4A5565] text-[11px] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="enterprise-scale-card opacity-0">
                <div className="group bg-white rounded-[24px] p-6 lg:p-8 h-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] border border-gray-100/50 transition-all duration-300">
                  <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-[20px] bg-[#35063E15] flex items-center justify-center mb-5 lg:mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Icon
                      className="w-7 h-7 lg:w-8 lg:h-8 text-[#35063E]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <h3 className="text-base lg:text-lg font-bold text-[#111827] mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[#4A5565] text-xs lg:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
