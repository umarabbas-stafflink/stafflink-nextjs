"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crown, ShieldCheck, Wallet, GraduationCap, BadgeDollarSign, HeartHandshake } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { top: { title: "Top-tier Talent", description: "All talent goes through rigorous technical and soft skill assessments.", icon: Crown }, bottom: { title: "Risk Free Hiring", description: "Get matched with qualified candidates within 48 hours.", icon: ShieldCheck } },
  { top: { title: "Payroll & Benefits", description: "Access talent from 150+ countries across all time zones.", icon: Wallet }, bottom: { title: "Access Trained Talent", description: "Your account manager ensures smooth hiring and onboarding.", icon: GraduationCap } },
  { top: { title: "Compliance You Trust", description: "Try for 2 weeks. Not satisfied? We'll find you someone new.", icon: HeartHandshake }, bottom: { title: "Cost Effective Hiring", description: "We handle all payroll, taxes, and legal requirements.", icon: BadgeDollarSign } },
];

export default function WhyHireSection({ ctaColor = "#213781", headingColor = "#4A1D6E", heading = "Why Hire With Stafflink", description = "We connect you with bilingual, Vetted Talent, and industry-trained professionals ready to deliver results from day one." }: { ctaColor?: string; headingColor?: string; heading?: string; description?: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top 80%", end: "bottom center", toggleActions: "play none none reverse" },
      });
      tl.from(".gsap-header", { y: 30, opacity: 0, duration: 0.6, ease: "power2.out" });
      tl.from(".gsap-h-line", { scaleX: 0, opacity: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.4");
      tl.from(".gsap-end-dot", { scale: 0, opacity: 0, duration: 0.3 }, "-=0.2");
      tl.from(".gsap-center-dot", { scale: 0, opacity: 0, duration: 0.35, stagger: 0.05 }, "-=0.6");
      tl.from(".gsap-v-line", { scaleY: 0, opacity: 0, duration: 0.5 }, "-=0.35");
      tl.from(".gsap-tip-dot", { scale: 0, opacity: 0, duration: 0.3, stagger: 0.03 }, "-=0.5");
      tl.from(".gsap-text", { y: 20, opacity: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, "-=0.25");
      tl.from(".gsap-cta", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative bg-white py-12 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="gsap-header text-center mb-12 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{heading}</h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">{description}</p>
        </div>
        <div className="hidden md:block relative mb-20 h-[420px]">
          <div className="gsap-h-line absolute top-1/2 left-0 right-0 h-[2px] bg-purple-100 -translate-y-1/2 z-0" />
          <div className="gsap-end-dot absolute top-1/2 left-0 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-100 bg-white z-10" />
          <div className="gsap-end-dot absolute top-1/2 right-0 w-4 h-4 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-100 bg-white z-10" />
          {[{ left: "33.333%", id: "v1" }, { left: "66.666%", id: "v2" }].map((v) => (
            <div key={v.id} className="absolute top-0 bottom-0" style={{ left: v.left }}>
              <div className="gsap-tip-dot absolute top-0 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-purple-200 bg-white z-10" />
              <div className="gsap-v-line absolute top-[10px] bottom-1/2 -translate-x-1/2 w-[2px] bg-purple-100 origin-bottom" />
              <div className="gsap-center-dot absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#A3E6C5] border-4 border-white shadow-lg z-20" />
              <div className="gsap-v-line absolute top-1/2 bottom-[10px] -translate-x-1/2 w-[2px] bg-purple-100 origin-top" />
              <div className="gsap-tip-dot absolute bottom-0 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-purple-200 bg-white z-10" />
            </div>
          ))}
          <div className="absolute top-0 left-0 right-0">
            <div className="grid grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={i} className="gsap-text text-center px-6 pt-6">
                  <h3 className="text-xl lg:text-2xl mb-4 font-bold" style={{ color: headingColor }}>{f.top.title}</h3>
                  <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm mx-auto">{f.top.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <div className="grid grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={i} className="gsap-text text-center px-6 pb-6">
                  <h3 className="text-xl lg:text-2xl mb-4 font-bold" style={{ color: headingColor }}>{f.bottom.title}</h3>
                  <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm mx-auto">{f.bottom.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden grid grid-cols-2 gap-4 mb-10">
          {features.flatMap((feature, i) => [
            <div key={`top-${i}`} className="gsap-text flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-purple-50 shadow-sm aspect-square text-center">
              <div className="mb-4 p-3 bg-purple-50 rounded-2xl">
                <feature.top.icon className="w-8 h-8 md:w-10 md:h-10 text-[#A294F9]" />
              </div>
              <h3 className="text-lg font-bold leading-tight" style={{ color: headingColor }}>{feature.top.title}</h3>
            </div>,
            <div key={`bot-${i}`} className="gsap-text flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-purple-50 shadow-sm aspect-square text-center">
              <div className="mb-4 p-3 bg-purple-50 rounded-2xl">
                <feature.bottom.icon className="w-8 h-8 md:w-10 md:h-10 text-[#A294F9]" />
              </div>
              <h3 className="text-lg font-bold leading-tight" style={{ color: headingColor }}>{feature.bottom.title}</h3>
            </div>,
          ])}
        </div>
        <div className="gsap-cta text-center">
          <button onClick={() => router.push("/schedule-demo")} className="inline-flex items-center gap-2 px-10 py-4 text-white text-base font-medium rounded-full transition-all duration-300 shadow-lg hover:scale-105" style={{ backgroundColor: ctaColor, boxShadow: `0 20px 25px -5px ${ctaColor}30` }}>
            Hire Now
          </button>
        </div>
      </div>
    </section>
  );
}
