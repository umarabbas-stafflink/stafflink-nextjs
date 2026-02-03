"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: 1, title: "Tell us what you need", description: "Share your requirements for developers, designers, or marketing professionals." },
  { number: 2, title: "We match you with talent", description: "Get matched with Vetted Talent from our global talent pool of 10,000+ professionals." },
  { number: 3, title: "Interview and select", description: "Review profiles, conduct interviews, and choose the perfect fit." },
  { number: 4, title: "Start working", description: "Onboard and start collaborating within 48 hours." },
];

const dotItems = Array.from({ length: 36 });

export default function HiringStepsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const q = gsap.utils.selector(containerRef);
      const header = q(".gsap-header");
      const dots = q(".gsap-dot");
      const cards = q(".gsap-step-card");
      const cta = q(".gsap-cta");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top 80%", end: "bottom center", toggleActions: "play none none reverse", invalidateOnRefresh: true },
      });
      tl.from(header, { y: 30, autoAlpha: 0, duration: 1.0, ease: "power2.out" });
      tl.from(cards, { y: 40, autoAlpha: 0, duration: 1.0, stagger: 0.15, ease: "power2.out" }, "-=0.8");
      tl.from(dots, { scale: 0.5, autoAlpha: 0, duration: 1.5, stagger: { amount: 1.0, grid: [6, 6], from: "random" }, ease: "sine.out" }, "<");
      tl.from(cta, { y: 20, autoAlpha: 0, duration: 0.8, ease: "power2.out" }, "-=0.5");
      const mobileLine = q(".gsap-mobile-line");
      if (mobileLine.length) {
        gsap.from(mobileLine, { scaleY: 0, transformOrigin: "top", duration: 1, scrollTrigger: { trigger: containerRef.current, start: "top 70%", toggleActions: "play none none reverse" } });
      }
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative py-12 md:py-16 lg:py-28 overflow-hidden bg-gradient-to-br from-blue-50/30 via-gray-50 to-purple-50/20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#213781]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4A1D6E]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-10 right-4 md:right-10 grid grid-cols-6 gap-3 opacity-20 z-0">
        {dotItems.map((_, i) => (
          <div key={`tr-${i}`} className="gsap-dot w-2 h-2 rounded-full bg-[#213781] invisible" />
        ))}
      </div>
      <div className="absolute bottom-10 left-4 md:left-10 grid grid-cols-6 gap-3 opacity-20 z-0">
        {dotItems.map((_, i) => (
          <div key={`bl-${i}`} className="gsap-dot w-2 h-2 rounded-full bg-[#213781] invisible" />
        ))}
      </div>
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="gsap-header text-center mb-12 md:mb-16 lg:mb-20 invisible">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-4">It&apos;s this simple</h2>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-2xl mx-auto">Four easy steps to building your dream team</p>
        </div>
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {steps.map((step) => (
            <div key={step.number} className="gsap-step-card group invisible">
              <div className="relative bg-white rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 h-full border border-gray-200 overflow-hidden">
                <div className="flex items-start gap-5 text-left relative z-10">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#213781] flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-white text-xl font-bold">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#213781] transition-colors duration-300">{step.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base lg:text-base leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="md:hidden relative mb-12 px-2">
          <div className="gsap-mobile-line absolute left-[19px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#213781] to-[#4A1D6E]/20" />
          <div className="space-y-8 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#213781] flex items-center justify-center ring-4 ring-white shadow-lg">
                  <span className="text-white font-bold text-sm">{step.number}</span>
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gsap-cta text-center invisible">
          <button onClick={() => router.push("/schedule-demo")} className="inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full hover:bg-[#1a2b6d] transition-all duration-300 shadow-lg shadow-blue-900/20 hover:scale-105 hover:shadow-xl hover:shadow-blue-900/30">
            Learn More <ArrowRight size={18} className="md:hidden" />
          </button>
        </div>
      </div>
    </section>
  );
}
