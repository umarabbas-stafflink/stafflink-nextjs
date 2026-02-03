"use client";

import { useRef, useState } from "react";
import { Users, Award, Globe, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProvenResultsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [countingStats, setCountingStats] = useState({
    developers: 0,
    clients: 0,
    countries: 0,
    retention: 0,
  });

  const stats = [
    {
      id: "developers" as const,
      icon: Users,
      value: 10000,
      suffix: "+",
      label: "Developers Placed",
    },
    {
      id: "clients" as const,
      icon: Award,
      value: 500,
      suffix: "+",
      label: "Happy Clients",
    },
    {
      id: "countries" as const,
      icon: Globe,
      value: 15,
      suffix: "+",
      label: "Countries Covered",
    },
    {
      id: "retention" as const,
      icon: TrendingUp,
      value: 98,
      suffix: "%",
      label: "Client Retention",
    },
  ];

  const countUp = (
    target: number,
    duration: number,
    key: keyof typeof countingStats
  ) => {
    let startTime: number;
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

      tl.to(".results-title", {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      });

      tl.to(
        statsRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          onStart: () => {
            countUp(10000, 800, "developers");
            countUp(500, 600, "clients");
            countUp(15, 500, "countries");
            countUp(98, 600, "retention");
          },
        },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-10 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="results-title opacity-0 text-center text-3xl md:text-5xl font-bold text-[#111827] mb-6 lg:mb-20">
          Proven Results That Speak for Themselves
        </h2>

        <div className="hidden lg:grid grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                ref={(el) => { statsRef.current[index] = el; }}
                className="flex flex-col items-center text-center opacity-0"
              >
                <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-6 shadow-sm">
                  <IconComponent className="stat-icon w-12 h-12 text-[#213781]" />
                </div>
                <div className="text-5xl font-bold text-[#213781] mb-3">
                  {countingStats[stat.id].toLocaleString()}
                  {stat.suffix}
                </div>
                <p className="text-gray-500 font-medium">{stat.label}</p>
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
                ref={(el) => { statsRef.current[index + 4] = el; }}
                className="bg-gray-50 rounded-3xl p-6 border border-gray-100 flex flex-col justify-between h-40 shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-white rounded-xl shadow-sm">
                    <IconComponent size={18} className="text-[#213781]" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#213781] tracking-tighter">
                    {countingStats[stat.id].toLocaleString()}
                    {stat.suffix}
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
};

export default ProvenResultsSection;
