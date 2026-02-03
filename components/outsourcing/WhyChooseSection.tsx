"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Target,
  Zap,
  Shield,
  TrendingUp,
  BarChart3,
  Scale,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Target, title: "Deliver results, not just talent" },
  { icon: Zap, title: "Launch teams fast across time zones" },
  { icon: Shield, title: "Stay compliant with built-in classification" },
  { icon: TrendingUp, title: "Improve ROI with committed teams" },
  {
    icon: BarChart3,
    title: "Track spend, performance, and progress in one place",
  },
  { icon: Scale, title: "Scale with ease, reduce risk, and save" },
];

const WhyChooseSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(".gsap-fade-up", { y: 30, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".gsap-fade-up", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });

      if (typeof window !== "undefined" && window.innerWidth > 1024) {
        gsap.to(cardRefs.current, {
          y: -5,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.2,
        });
      }
    },
    { scope: containerRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const cards = cardRefs.current;
    if (!cards) return;
    cards.forEach((card) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-16 lg:py-28 overflow-hidden bg-[#0A0A0A] text-white"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="gsap-fade-up text-center mb-16 lg:mb-24">
          <h2 className="text-3xl lg:text-[44px] font-bold tracking-tight">
            Why enterprises choose <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#05DF72] to-[#00BC7D] relative">
              Stafflink outsourcing
              <svg
                className="absolute w-full h-2 -bottom-2 left-0 opacity-40"
                viewBox="0 0 200 9"
                fill="none"
              >
                <path
                  d="M2 7C25 9 78 7 200 2"
                  stroke="#05DF72"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                ref={(el) => { cardRefs.current[index] = el; }}
                className="group relative bg-[#121212] rounded-2xl p-8 border border-white/5 transition-all duration-300 h-[280px] overflow-hidden hover:border-[#05DF72]/30"
                style={{ "--mouse-x": "0px", "--mouse-y": "0px" } as React.CSSProperties}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(5, 223, 114, 0.06), transparent 40%)`,
                  }}
                />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#05DF72]/10 transition-colors">
                    <Icon className="w-7 h-7 text-[#05DF72] transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-200 leading-snug group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                  <ArrowRight className="w-5 h-5 text-[#05DF72]" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {features.slice(0, 4).map((f, i) => (
              <div
                key={i}
                className="gsap-fade-up bg-[#121212] p-6 rounded-[2rem] border border-white/10 flex flex-col justify-between h-[180px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#05DF72]/10 flex items-center justify-center">
                  <f.icon size={20} className="text-[#05DF72]" />
                </div>
                <h3 className="text-[13px] font-bold text-gray-300 leading-tight pr-2">
                  {f.title}
                </h3>
              </div>
            ))}
          </div>

          {features.slice(4).map((f, i) => (
            <div
              key={i}
              className="gsap-fade-up bg-gradient-to-br from-[#121212] to-[#0A0A0A] p-6 rounded-[2rem] border border-white/10 flex items-center gap-5"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center">
                <f.icon size={22} className="text-[#05DF72]" />
              </div>
              <h3 className="text-sm font-semibold text-gray-300 pr-4">
                {f.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="gsap-fade-up text-center mt-12 lg:mt-20">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 text-white font-bold rounded-full border border-[#05DF72]/50 hover:bg-[#05DF72]/10 hover:shadow-[0_0_20px_rgba(5,223,114,0.3)] transition-all"
          >
            Start your journey <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
