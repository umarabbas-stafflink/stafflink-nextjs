"use client";

import { useRef } from "react";
import { Globe, Zap, Shield, Users } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  value: string;
  valueLabel: string;
  label: string;
  sublabel: string;
}

const stats: Stat[] = [
  {
    icon: Globe,
    value: "15",
    valueLabel: "COUNTRIES",
    label: "Global Coverage",
    sublabel: "Process payroll in 15+ countries with local compliance",
  },
  {
    icon: Zap,
    value: "99.9%",
    valueLabel: "ACCURACY",
    label: "Fast Processing",
    sublabel: "Average payroll processing accuracy rate",
  },
  {
    icon: Shield,
    value: "256-bit",
    valueLabel: "ENCRYPTION",
    label: "Bank Security",
    sublabel: "Enterprise-grade encryption for all data",
  },
  {
    icon: Users,
    value: "10K+",
    valueLabel: "EMPLOYEES",
    label: "Scale Teams",
    sublabel: "Scale your team without limitations",
  },
];

interface MobileUltraThinListProps {
  stats: Stat[];
}

const MobileUltraThinList = ({ stats: s }: MobileUltraThinListProps) => (
  <div className="flex flex-col border-t border-gray-800/50">
    {s.map((stat, idx) => {
      const Icon = stat.icon;
      return (
        <div
          key={idx}
          className="gsap-stat-card flex items-center justify-between py-4 border-b border-gray-800/50"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#51A2FF]" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-white leading-none mb-1">
                {stat.label}
              </p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
                {stat.valueLabel}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-[#51A2FF] leading-none">
              {stat.value}
            </p>
          </div>
        </div>
      );
    })}
  </div>
);

interface DesktopGridProps {
  stats: Stat[];
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

const DesktopGrid = ({ stats: s, cardRefs }: DesktopGridProps) => (
  <div className="grid grid-cols-4 gap-6">
    {s.map((stat, idx) => {
      const IconComponent = stat.icon;
      return (
        <div
          key={idx}
          ref={(el) => { if (el) cardRefs.current[idx] = el; }}
          className="gsap-stat-card rounded-2xl p-6 text-left border border-gray-700/50 hover:border-gray-600 transition-colors duration-300"
          style={{
            background: "linear-gradient(135deg, #1A1F2E 0%, #0F1318 100%)",
          }}
        >
          <div
            className="w-14 h-14 mb-5 rounded-xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(43, 127, 255, 0.2) 0%, rgba(173, 70, 255, 0.2) 100%)",
            }}
          >
            <IconComponent className="w-7 h-7 text-[#51A2FF]" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {stat.label}
          </h3>
          <p className="text-sm mb-6 text-gray-400">{stat.sublabel}</p>
          <div className="border-t border-gray-700/50 mb-4" />
          <p className="text-4xl font-bold mb-1 text-[#51A2FF]">{stat.value}</p>
          <p className="text-xs font-medium tracking-wider text-gray-500">
            {stat.valueLabel}
          </p>
        </div>
      );
    })}
  </div>
);

const WorldwidePayrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(".worldwide-header", { y: 20, opacity: 0 });
      gsap.set(".gsap-stat-card", { x: -20, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.to(".worldwide-header", {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
      }).to(
        ".gsap-stat-card",
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#0A0F1E] py-8 md:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E] via-[#111827] to-[#0A0F1E] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-left md:text-center mb-6 md:mb-16">
          <p className="worldwide-header text-[10px] md:text-sm text-[#51A2FF] font-bold uppercase tracking-[0.2em] mb-1">
            STATS
          </p>
          <h2 className="worldwide-header text-xl md:text-5xl font-bold text-white">
            Platform <span className="text-[#51A2FF]">Metrics</span>
          </h2>
        </div>

        <div className="block md:hidden">
          <MobileUltraThinList stats={stats} />
        </div>
        <div className="hidden md:block">
          <DesktopGrid stats={stats} cardRefs={cardRefs} />
        </div>
      </div>
    </section>
  );
};

export default WorldwidePayrollSection;
