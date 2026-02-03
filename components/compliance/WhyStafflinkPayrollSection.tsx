"use client";

import { useRef } from "react";
import { Layers, Cpu, Globe } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Card {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const cards: Card[] = [
  {
    icon: Layers,
    title: "100% payroll consolidation",
    description:
      "All your payroll data aggregated into one platform—no more switching or duplicate entry.",
  },
  {
    icon: Cpu,
    title: "100% integrated payroll",
    description:
      "End-to-day flow from time-sheets and data with no third-party integration costs.",
  },
  {
    icon: Globe,
    title: "15+ countries covered",
    description:
      "Fully compliant in multiple regions with local tax and statutory requirements handled.",
  },
];

interface MobileLayoutProps {
  cards: Card[];
}

const MobileLayout = ({ cards: c }: MobileLayoutProps) => (
  <div className="flex flex-col gap-5">
    {c.map((card, idx) => {
      const Icon = card.icon;
      return (
        <div
          key={idx}
          className="gsap-payroll-card flex items-start gap-5 p-5 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm"
        >
          <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#213781] mb-1 leading-tight">
              {card.title}
            </h3>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              {card.description}
            </p>
          </div>
        </div>
      );
    })}
  </div>
);

interface DesktopLayoutProps {
  cards: Card[];
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

const DesktopLayout = ({ cards: c, cardRefs }: DesktopLayoutProps) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {c.map((card, idx) => {
      const IconComponent = card.icon;
      return (
        <div
          key={idx}
          ref={(el) => { if (el) cardRefs.current[idx] = el; }}
          className="gsap-payroll-card rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#EFF6FF] flex items-center justify-center">
            <IconComponent className="w-8 h-8 text-[#213781]" />
          </div>
          <h3 className="text-lg md:text-xl lg:text-xl font-semibold text-[#213781] mb-3">
            {card.title}
          </h3>
          <p className="text-gray-600 text-xs md:text-sm lg:text-sm leading-relaxed">
            {card.description}
          </p>
        </div>
      );
    })}
  </div>
);

const WhyStafflinkPayrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(".payroll-header", { y: 30, opacity: 0 });
      gsap.set(".gsap-payroll-card", { y: 40, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.to(".payroll-header", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      }).to(
        ".gsap-payroll-card",
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
        },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="payroll-header text-2xl md:text-3xl lg:text-5xl font-bold text-[#111827]">
            Why Stafflink Payroll?
          </h2>
        </div>

        <div className="block md:hidden">
          <MobileLayout cards={cards} />
        </div>
        <div className="hidden md:block">
          <DesktopLayout cards={cards} cardRefs={cardRefs} />
        </div>
      </div>
    </section>
  );
};

export default WhyStafflinkPayrollSection;
