"use client";

import { useRef, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const hiringSteps = [
  {
    id: "1",
    title: "Application & Background Check",
    description:
      "We review skills, experience, communication, and verify all details.",
  },
  {
    id: "2",
    title: "Behavior & Culture Fit",
    description:
      "We assess attitude, reliability, and alignment with global work culture.",
  },
  {
    id: "3",
    title: "Technical Skill Validation",
    description:
      "Role-specific evaluations to confirm real-world technical capability.",
  },
  {
    id: "4",
    title: "Live Technical Interview",
    description:
      "Advanced assessment plus a live interview to test expertise and problem-solving.",
  },
  {
    id: "5",
    title: "Final Approval & Talent Pool",
    description:
      "Only top candidates are approved and added to our ready-to-hire talent pool.",
  },
];

export default function HiringProcessSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useLayoutEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth >= 1024);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  useGSAP(
    () => {
      const header = containerRef.current?.querySelector(".header-content");
      const steps = gsap.utils.toArray(".hiring-step") as HTMLElement[];

      if (header) {
        gsap.set(header, { y: 40, opacity: 0 });
      }

      steps.forEach((step) => {
        const dot = step.querySelector(".step-dot");
        const connector = step.querySelector(".connector-line");
        const card = step.querySelector(".step-card");
        const curve = step.querySelector(".connecting-curve");

        if (dot) gsap.set(dot, { scale: 0, opacity: 0 });
        if (connector) gsap.set(connector, { scaleX: 0, opacity: 0 });
        if (card) gsap.set(card, { x: -30, opacity: 0 });
        if (curve) gsap.set(curve, { strokeDashoffset: 100, opacity: 0 });
      });

      if (header) {
        gsap.to(header, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
        });
      }

      steps.forEach((step) => {
        const dot = step.querySelector(".step-dot");
        const connector = step.querySelector(".connector-line");
        const card = step.querySelector(".step-card");
        const curve = step.querySelector(".connecting-curve");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: step,
            start: "top bottom-=50",
            end: "bottom center",
            toggleActions: "play none none none",
          },
        });

        if (dot) {
          tl.to(dot, {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
          });
        }
        if (connector) {
          tl.to(
            connector,
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.3,
              ease: "power1.out",
            },
            "-=0.2"
          );
        }
        if (card) {
          tl.to(
            card,
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.2"
          );
        }

        if (curve) {
          tl.to(
            curve,
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power1.inOut",
            },
            "-=0.4"
          );
        }
      });
    },
    { scope: containerRef, dependencies: [isDesktop] }
  );

  const INDENT_SIZE = 2;
  const MAX_INDENT = 8;

  return (
    <section
      ref={containerRef}
      className="relative py-12 md:py-20 lg:py-32 overflow-x-hidden overflow-y-visible"
      style={{
        background:
          "linear-gradient(180deg, #FAF5FF 0%, #EFF6FF 50%, #FAF5FF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 relative">
            <div className="lg:sticky lg:top-32 header-content">
              <span className="block text-[#4A0856] font-bold tracking-widest text-lg uppercase mb-4">
                STAFFLINK
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-5xl font-extrabold text-[#1a0b2e] mb-6 leading-[1.1]">
                Only the <span className="text-[#5b21b6]">Top 3%</span> <br />{" "}
                Make It Through
              </h2>
              <p className="text-slate-600 text-sm md:text-base lg:text-lg leading-relaxed md:mb-10">
                We&apos;ve consolidated our software ecosystem to build a
                well-integrated, scalable custom IP that helps us move faster.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 relative pt-12 lg:pt-0 pl-2 lg:pl-0 pr-2">
            <div className="flex flex-col gap-6">
              {hiringSteps.map((step, index) => {
                const indent = isDesktop
                  ? Math.min(index * INDENT_SIZE, MAX_INDENT)
                  : 0;

                return (
                  <div
                    key={step.id}
                    className="hiring-step relative flex items-center"
                    style={{ marginLeft: `${indent}rem` }}
                  >
                    <div className="step-dot shrink-0 relative z-20 w-4 h-4 rounded-full bg-[#A855F7] shadow-[0_0_0_4px_white] shadow-purple-100" />

                    <div className="connector-line shrink-0 h-[2px] w-8 md:w-12 bg-[#E9D5FF] origin-left" />

                    <div
                      className="step-card relative z-10 p-5 flex items-start gap-4 w-full max-w-md hover:-translate-y-1 transition-all duration-300"
                      style={{
                        borderRadius: "16px",
                        border: "1.212px solid #F3F4F6",
                        background: "#FFF",
                        boxShadow:
                          "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
                      }}
                    >
                      <div className="shrink-0 w-10 h-10 border border-[#E9D4FF] rounded-xl bg-[#F3E8FF] flex items-center justify-center text-[#4A0856] text-lg">
                        {step.id}
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg lg:text-lg font-medium text-[#35063E] mb-1">
                          {step.title}
                        </h3>
                        <p className="text-[#6B7280] text-xs md:text-xs lg:text-xs">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {index !== hiringSteps.length - 1 && isDesktop && (
                      <svg
                        className="connecting-curve absolute pointer-events-none overflow-visible"
                        style={{
                          left: "0.5rem",
                          top: "1rem",
                          width: `${Math.min(INDENT_SIZE, MAX_INDENT)}rem`,
                          height: "100%",
                          zIndex: 0,
                        }}
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M 0,0 C 0,50 100,50 100,100"
                          fill="none"
                          stroke="#E9D5FF"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-12 md:mt-16 lg:mt-20">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#35063E] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-xl shadow-purple-900/20 hover:scale-105 transition-all duration-300"
          >
            See Our Elite Talent
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
