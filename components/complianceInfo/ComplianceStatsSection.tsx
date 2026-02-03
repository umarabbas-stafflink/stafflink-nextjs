"use client";

import { useRef, useState } from "react";
import { Users, Globe, Shield, Headphones } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  id: string;
  icon: typeof Globe;
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  {
    id: "countries",
    icon: Globe,
    value: 15,
    suffix: "+",
    label: "Countries Covered",
  },
  {
    id: "violations",
    icon: Shield,
    value: 0,
    suffix: "",
    label: "Compliance Violations",
  },
  {
    id: "satisfaction",
    icon: Users,
    value: 100,
    suffix: "%",
    label: "Client Satisfaction",
  },
  {
    id: "support",
    icon: Headphones,
    value: 24,
    suffix: "/7",
    label: "Global Support",
  },
];

export default function ComplianceStatsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [countingStats, setCountingStats] = useState({
    countries: 0,
    violations: 0,
    satisfaction: 0,
    support: 0,
  });

  const countUp = (
    target: number,
    duration: number,
    key: "countries" | "violations" | "satisfaction" | "support"
  ) => {
    let startTime: number | undefined;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * target);
      setCountingStats((prev) => ({ ...prev, [key]: current }));
      if (progress < 1) requestAnimationFrame(animate);
      else setCountingStats((prev) => ({ ...prev, [key]: target }));
    };
    requestAnimationFrame(animate);
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.set(".stats-title", { y: 30, opacity: 0 });
      gsap.set(statsRef.current.filter(Boolean), {
        y: 40,
        opacity: 0,
        scale: 0.9,
      });

      tl.to(".stats-title", {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      });

      tl.to(
        statsRef.current.filter(Boolean),
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          onStart: () => {
            countUp(15, 500, "countries");
            countUp(0, 100, "violations");
            countUp(100, 600, "satisfaction");
            countUp(24, 500, "support");
          },
        },
        "-=0.4"
      );

      statsRef.current.slice(0, 4).forEach((stat, index) => {
        if (!stat) return;
        const iconElement = stat.querySelector(".stat-icon");
        if (iconElement) {
          gsap.to(iconElement, {
            y: gsap.utils.random(-5, -8),
            duration: gsap.utils.random(2.5, 3.5),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.3,
          });
        }
      });
    },
    { scope: containerRef }
  );

  const formatStat = (stat: Stat) => {
    if (stat.id === "violations") return "Zero";
    return `${countingStats[stat.id as keyof typeof countingStats]}${stat.suffix}`;
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:pt-28 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="stats-title text-center font-bold text-2xl md:text-3xl lg:text-4xl text-[#111827] mb-12 md:mb-16 lg:mb-20">
          Trusted by Companies Worldwide
        </h2>

        <div className="hidden lg:grid grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                ref={(el) => {
                  if (el) statsRef.current[index] = el;
                }}
                className="flex flex-col items-center text-center opacity-0"
              >
                <div
                  className="w-24 h-24 flex items-center justify-center mb-6 shadow-sm"
                  style={{
                    borderRadius: "40004600px",
                    background: "rgba(33, 55, 129, 0.10)",
                  }}
                >
                  <IconComponent
                    className="stat-icon w-12 h-12"
                    style={{ color: "#213781" }}
                  />
                </div>
                <div className="text-4xl mb-3" style={{ color: "#213781" }}>
                  {formatStat(stat)}
                </div>
                <p className="text-sm text-[#6B7280]">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                ref={(el) => {
                  if (el) statsRef.current[index + 4] = el;
                }}
                className="bg-gray-50 rounded-3xl p-6 border border-gray-100 flex flex-col justify-between h-40 shadow-sm opacity-0"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-white rounded-xl shadow-sm">
                    <IconComponent size={18} style={{ color: "#213781" }} />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#213781] tracking-tighter">
                    {formatStat(stat)}
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    {stat.label.split(" ")[0]} {stat.label.split(" ")[1]}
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
