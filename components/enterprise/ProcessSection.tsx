"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Award,
  Search,
  Video,
  Rocket,
  ArrowRight,
  Clock,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: typeof Users;
}

const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Discovery Call",
    description:
      "We understand your enterprise needs, team requirements, and objectives. We align on goals and timelines.",
    icon: Users,
  },
  {
    id: 2,
    title: "Team Design",
    description:
      "We craft the perfect team structure with roles, skills, and seniority levels tailored to your goals.",
    icon: Award,
  },
  {
    id: 3,
    title: "Talent Matching",
    description:
      "AI-powered matching combined with human expertise to find candidates who fit technically and culturally.",
    icon: Search,
  },
  {
    id: 4,
    title: "Team Interviews",
    description:
      "Meet your shortlisted candidates. We facilitate interviews and provide full support throughout the process.",
    icon: Video,
  },
  {
    id: 5,
    title: "Launch & Deliver",
    description:
      "Your team is assembled and ready to deliver results. Enjoy dedicated support and satisfaction guarantee.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set(".process-header-element", { y: 30, opacity: 0 });
      gsap.set(".cta-button", { scale: 0.8, opacity: 0 });
      gsap.set(".process-card", { y: 50, opacity: 0 });
      gsap.set(".process-footer", { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".process-header-element", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      })
        .to(
          ".cta-button",
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        )
        .to(
          ".process-card",
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .to(".process-footer", {
          opacity: 1,
          duration: 0.5,
        });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full py-6 md:py-12 lg:py-28 px-4 md:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundColor: "#4A1D6E" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-6 md:mb-12">
          <div className="process-header-element inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white text-[10px] md:text-xs font-medium mb-4 md:mb-6">
            <Clock className="w-3 h-3 md:w-3.5 md:h-3.5" />
            <span>Our Process</span>
          </div>

          <h2 className="process-header-element text-lg md:text-2xl lg:text-5xl font-bold text-white mb-3 md:mb-4 leading-tight">
            We Build Your Enterprise Team
            <br className="hidden md:block" /> In 7 Days or Less
          </h2>

          <p className="process-header-element text-[#D8C5E5] text-xs md:text-sm lg:text-lg opacity-90 mb-6 md:mb-8 font-light">
            Effortless Enterprise Team Assembly In Five Steps
          </p>

          <button
            onClick={() => router.push("/schedule-demo")}
            className="cta-button group inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-4 bg-white text-[#4A1D6E] text-xs md:text-sm lg:text-base font-medium rounded-full shadow-lg hover:bg-gray-50 hover:shadow-xl hover:scale-105 transition-all duration-300 active:scale-95"
          >
            Get Started
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="md:hidden w-full">
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar snap-x snap-mandatory -mx-4 px-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className="process-card flex-shrink-0 w-[280px] snap-center bg-white rounded-xl p-4 flex flex-col items-start relative group active:scale-[0.98] transition-transform duration-300 shadow-lg"
                >
                  <div className="absolute -top-3 -left-2 w-8 h-8 bg-[#4A1D6E] rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-[#5d3280] shadow-md z-20">
                    {step.id}
                  </div>
                  <div
                    className="w-10 h-10 flex items-center justify-center mb-4 transition-transform duration-300"
                    style={{
                      borderRadius: "12px",
                      background: "#35063E",
                      boxShadow:
                        "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
                    }}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[#4A1D6E] font-bold text-sm mb-3 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-[10px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-6 gap-y-10 w-full relative z-10 pt-4">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="process-card bg-white rounded-2xl p-6 flex flex-col items-start relative group hover:-translate-y-2 transition-transform duration-300 shadow-xl"
              >
                <div className="absolute -top-5 -left-2 w-10 h-10 bg-[#4A1D6E] rounded-full flex items-center justify-center text-white font-bold text-lg border-[3px] border-[#5d3280] shadow-md z-20">
                  {step.id}
                </div>
                <div
                  className="w-12 h-12 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    borderRadius: "16.4px",
                    background: "#35063E",
                    boxShadow:
                      "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
                  }}
                >
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-[#4A1D6E] font-bold text-lg lg:text-lg mb-6">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-xs lg:text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="process-footer mt-8 md:mt-16 text-center">
          <p className="text-white/60 text-[9px] md:text-[10px] lg:text-xs tracking-wide">
            No long-term commitments • Cancel anytime • 100% satisfaction
            guaranteed
          </p>
        </div>
      </div>
    </section>
  );
}
