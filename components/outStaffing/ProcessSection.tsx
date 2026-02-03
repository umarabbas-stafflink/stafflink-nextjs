"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Users,
  Rocket,
  Search,
  Video,
  Award,
  ArrowRight,
  Clock,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: "Discovery Call",
    description:
      "We learn about your needs. We explain our abilities. We decide together if we are a good fit.",
    icon: Users,
  },
  {
    id: 2,
    title: "Client Launch",
    description:
      "We analyze every aspect: Skills, Profile, and Cultural Fit to find your perfect match.",
    icon: Rocket,
  },
  {
    id: 3,
    title: "Candidate Search",
    description:
      "We combine local expertise and our proven system to find your perfect candidate match.",
    icon: Search,
  },
  {
    id: 4,
    title: "Screening & Interviews",
    description:
      "Simple 3 steps process: candidate video, our interview, then your final interview with our support.",
    icon: Video,
  },
  {
    id: 5,
    title: "Top-tier Talent Secured!",
    description:
      "Together, we choose your ideal candidate who's ready to deliver results.",
    icon: Award,
  },
];

export default function ProcessSection() {
  const router = useRouter();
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

      tl.from(".process-header-element", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      }).from(
        ".process-card",
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.2)",
        },
        "-=0.4"
      );

      tl.from(
        ".mobile-bento-item",
        {
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.6"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="bg-[#213781] py-10 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-10 md:mb-16 space-y-6">
          <div className="process-header-element inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Our Process</span>
          </div>

          <h2 className="process-header-element text-3xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            We Source Your Offshore Talent <br className="hidden md:block" />
            In 7 Days or Less
          </h2>

          <p className="process-header-element text-base md:text-lg text-blue-100/80 font-medium">
            Effortless Offshore Recruitment In Five Steps
          </p>

          <div className="process-header-element pt-2 md:pt-4">
            <button
              onClick={() => router.push("/schedule-demo")}
              className="bg-white text-[#213781] px-8 py-3.5 rounded-full font-semibold text-base hover:bg-blue-50 transition-colors inline-flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-5 gap-4 relative pt-6">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div key={step.id} className="process-card relative group">
                <div
                  className="absolute -top-5 -left-2 z-20 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg shadow-lg"
                  style={{
                    backgroundColor: "#213781",
                    border: "3px solid #ffffff",
                    color: "white",
                  }}
                >
                  {step.id}
                </div>

                <div className="bg-white rounded-2xl p-6 h-full min-h-[320px] flex flex-col hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                  <div className="mb-6 inline-flex p-3 rounded-xl bg-[#213781] text-white w-fit shadow-md">
                    <IconComponent className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-[#213781] text-xl font-semibold mb-4 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden grid grid-cols-2 gap-3">
          {steps.map((step, i) => {
            const IconComponent = step.icon;
            const isFull = i === 4;
            return (
              <div
                key={step.id}
                className={`mobile-bento-item relative p-5 rounded-[2rem] border border-white/10 flex flex-col justify-between ${
                  isFull ? "col-span-2 bg-white" : "bg-white/5"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div
                    className={`p-2 rounded-xl ${isFull ? "bg-blue-50 text-[#213781]" : "bg-white/10 text-white"}`}
                  >
                    <IconComponent size={18} />
                  </div>
                  <span
                    className={`text-[10px] font-bold ${isFull ? "text-gray-400" : "text-white/30"}`}
                  >
                    0{step.id}
                  </span>
                </div>

                <div>
                  <h3
                    className={`text-sm font-bold mb-1 ${isFull ? "text-[#213781] text-lg" : "text-white"}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-[10px] leading-tight ${isFull ? "text-gray-500 text-xs" : "text-white/40"}`}
                  >
                    {isFull
                      ? step.description
                      : step.description.split(".")[0] + "."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden md:block process-header-element text-center mt-12 md:mt-16 text-blue-200/60 text-[10px] md:text-sm font-medium">
          <p>
            No long-term commitments • Cancel anytime • 100% satisfaction
            guaranteed
          </p>
        </div>
      </div>
    </section>
  );
}
