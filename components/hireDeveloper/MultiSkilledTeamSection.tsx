"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, string> = {
  HTML5: "html5",
  Java: "java",
  Flutter: "flutter",
  "React.js": "react",
  Magento: "magento",
  Angular: "angular",
  Swift: "swfit",
  Android: "andoird",
};

const technologies = [
  { name: "HTML5", icon: "HTML5" },
  { name: "Java", icon: "Java" },
  { name: "Flutter", icon: "Flutter" },
  { name: "React.js", icon: "React.js" },
  { name: "Magento", icon: "Magento" },
  { name: "Angular", icon: "Angular" },
  { name: "Swift", icon: "Swift" },
  { name: "Android", icon: "Android" },
];

const duplicatedTechs = [...technologies, ...technologies];

export default function MultiSkilledTeamSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
      tl.from(".multi-skilled-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-white py-12 md:py-16 lg:py-28 overflow-hidden"
    >
      <div>
        <div className="multi-skilled-header text-center mb-4">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-semibold text-gray-900">
            Build a Multi-Skilled Team
          </h2>
        </div>

        <div className="relative group">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-hidden">
            <div
              className="flex items-center gap-5 md:gap-20 animate-marquee py-[20px] md:py-[50px]"
              style={{ animation: "marquee 40s linear infinite" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.animationPlayState = "paused";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.animationPlayState = "running";
              }}
            >
              {duplicatedTechs.map((tech, index) => {
                const iconPath = iconMap[tech.name]
                  ? `/images/skills/${iconMap[tech.name]}.png`
                  : null;
                return (
                  <div
                    key={`${tech.name}-${index}`}
                    className="flex-shrink-0 w-20 h-20 md:w-28 md:h-28 flex flex-col items-center gap-2 justify-center transition-transform hover:scale-110"
                    style={{
                      borderRadius: "24px",
                      background: "#FFF",
                      boxShadow: "16px 16px 16px 0 rgba(0, 0, 0, 0.25)",
                    }}
                  >
                    {iconPath && (
                      <Image
                        src={iconPath}
                        alt={tech.name}
                        width={64}
                        height={64}
                        className="w-10 h-10 md:w-16 md:h-16 object-contain"
                      />
                    )}
                    <span className="text-[#213781] text-[10px] md:text-sm">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
