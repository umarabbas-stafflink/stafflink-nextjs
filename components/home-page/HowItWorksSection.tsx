"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: 1, title: "Tell us what you need", description: "Share your hiring needs to help us screen the top 2% candidates from our talent network." },
  { number: 2, title: "Interview Our Talent", description: "We'll connect you with hand picked, pre screened candidates perfectly aligned with your requirements." },
  { number: 3, title: "Onboard Your Hire", description: "Welcome your new remote hire to the team, while we've got everything else covered." },
];

export default function HowItWorksSection({ bgColor = "#213781", accentColor = "#213781" }: { bgColor?: string; accentColor?: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: containerRef.current, start: "top 60%", end: "bottom center", toggleActions: "play none none reverse" },
        });
        tl.from(".gsap-header", { y: 30, opacity: 0, duration: 0.4, ease: "power3.out" });
        tl.from([".gsap-track-line", ".gsap-static-circle"], { opacity: 0, scale: 0.8, duration: 0.4, stagger: 0.05, ease: "power2.out" }, "-=0.2");
        tl.fromTo(".gsap-tracer", { left: "100px", top: "-100px", xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 }, { left: "0%", top: "50%", opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.2)" });
        tl.to(".gsap-tracer", { left: "16.666%", duration: 0.35, ease: "power2.inOut" });
        tl.to(".gsap-number-1", { autoAlpha: 1, duration: 0.15 }, "<");
        tl.from(".gsap-text-1", { y: 20, opacity: 0, duration: 0.25 }, "<0.1");
        tl.to(".gsap-tracer", { left: "50%", duration: 0.4, ease: "power2.inOut" });
        tl.to(".gsap-number-2", { autoAlpha: 1, duration: 0.15 }, "<0.1");
        tl.from(".gsap-text-2", { y: 20, opacity: 0, duration: 0.25 }, "<0.1");
        tl.to(".gsap-tracer", { left: "83.333%", duration: 0.4, ease: "power2.inOut" });
        tl.to(".gsap-number-3", { autoAlpha: 1, duration: 0.15 }, "<0.1");
        tl.from(".gsap-text-3", { y: 20, opacity: 0, duration: 0.25 }, "<0.1");
        tl.to(".gsap-tracer", { left: "110%", opacity: 0, duration: 0.35, ease: "power1.in" });
        tl.from(".gsap-cta", { y: 20, opacity: 0, duration: 0.3 }, "-=0.1");
      });
      mm.add("(max-width: 767px)", () => {
        const tlMobile = gsap.timeline({
          scrollTrigger: { trigger: containerRef.current, start: "top 70%", end: "bottom 90%", toggleActions: "play none none reverse" },
        });
        tlMobile.from(".gsap-header", { y: 30, opacity: 0, duration: 0.5, ease: "power3.out" });
        steps.forEach((_, index) => {
          if (index === 0) {
            tlMobile.from(`.gsap-m-circle-${index + 1}`, { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(1.7)" }, "-=0.2");
            tlMobile.from(`.gsap-m-text-${index + 1}`, { x: 20, opacity: 0, duration: 0.4 }, "<0.1");
          } else {
            tlMobile.to(`.gsap-m-line-${index - 1}`, { height: "calc(100% + 40px)", duration: 0.5, ease: "power1.inOut" });
            tlMobile.from(`.gsap-m-circle-${index + 1}`, { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(1.7)" }, "-=0.1");
            tlMobile.from(`.gsap-m-text-${index + 1}`, { x: 20, opacity: 0, duration: 0.4 }, "<0.1");
          }
        });
        tlMobile.from(".gsap-cta", { y: 20, opacity: 0, duration: 0.4 });
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative py-12 md:py-16 lg:pt-28 overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-6 lg:px-8">
        <div className="gsap-header text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-3xl lg:text-5xl font-bold text-[#E2E8FF] mb-4">It&apos;s Super Easy To Hire With Stafflink</h2>
          <p className="text-gray-300 text-sm md:text-base max-w-3xl mx-auto">From screening to onboarding, we help you hire remote talent without the usual delays.</p>
        </div>
        <div className="hidden md:block relative mb-12 lg:mb-10">
          <div className="absolute top-[28px] left-0 right-0 h-24 -translate-y-1/2 z-0">
            <div className="gsap-track-line absolute top-1/2 left-0 right-0 h-[2px] bg-[#E2E8FF]/20 -translate-y-1/2" />
            <div className="gsap-static-circle absolute top-1/2 left-[16.666%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#E2E8FF] z-10 shadow-lg shadow-blue-900/40" />
            <div className="gsap-static-circle absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#E2E8FF] z-10 shadow-lg shadow-blue-900/40" />
            <div className="gsap-static-circle absolute top-1/2 left-[83.333%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#E2E8FF] z-10 shadow-lg shadow-blue-900/40" />
            <div className="gsap-tracer absolute w-20 h-20 rounded-full bg-gradient-to-br from-[#d95d39] to-[#c44926] shadow-xl shadow-orange-500/30 z-20" />
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-20 pointer-events-none z-30">
              <span className="gsap-number gsap-number-1 opacity-0 absolute left-[16.666%] -translate-x-1/2 top-1/2 -translate-y-1/2 text-2xl font-bold" style={{ color: accentColor }}>1</span>
              <span className="gsap-number gsap-number-2 opacity-0 absolute left-[50%] -translate-x-1/2 top-1/2 -translate-y-1/2 text-2xl font-bold" style={{ color: accentColor }}>2</span>
              <span className="gsap-number gsap-number-3 opacity-0 absolute left-[83.333%] -translate-x-1/2 top-1/2 -translate-y-1/2 text-2xl font-bold" style={{ color: accentColor }}>3</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 relative z-10">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 mb-6" />
                <div className={`gsap-text-${index + 1} px-6`}>
                  <h3 className="text-[#E2E8FF] text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="md:hidden relative pb-12">
          <div className="flex flex-col gap-10">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex items-start gap-6 z-10">
                {index < steps.length - 1 && (
                  <div className="absolute left-[22.5px] top-[48px] w-[3px] h-[calc(100%+40px)] bg-[#E2E8FF]/20 -z-10">
                    <div className={`gsap-m-line-${index} w-full bg-[#9e9fda] h-0`} />
                  </div>
                )}
                <div className={`gsap-m-circle-${index + 1} relative z-20 flex-shrink-0 w-12 h-12 rounded-full bg-[#E2E8FF] shadow-lg shadow-blue-900/30 flex items-center justify-center border-4 border-[#213781]`}>
                  <span className="text-lg font-bold" style={{ color: accentColor }}>{step.number}</span>
                </div>
                <div className={`gsap-m-text-${index + 1} flex-1 pt-1`}>
                  <h3 className="text-[#E2E8FF] text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gsap-cta flex items-center justify-center mt-4 md:mt-0">
          <button onClick={() => router.push("/schedule-demo")} className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-white text-base font-medium rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 min-w-[200px] shadow-xl shadow-blue-900/20" style={{ color: accentColor }}>
            Talk to an Expert
          </button>
        </div>
      </div>
    </section>
  );
}
