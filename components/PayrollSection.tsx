"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CheckIcon from "./home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  "Automated local compliance",
  "Payroll in 150+ countries",
  "Real-time time tracking",
  "Secure document storage",
];

export default function PayrollSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveFeature((prev) => (prev + 1) % features.length),
      1000,
    );
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
      tl.from(".gsap-content", { y: 30, opacity: 0, duration: 0.8 });
      tl.from(
        ".gsap-visual-card",
        { scale: 0.9, opacity: 0, duration: 1 },
        "-=0.5",
      );
      gsap.to(".gsap-float", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative py-12 md:py-28 overflow-hidden bg-[#F8F9FF]"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200/40 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="gsap-content order-2 lg:order-1">
            <h2 className="text-2xl md:text-5xl text-center md:text-left md:font-bold text-gray-900 mb-6 leading-tight">
              Manage payroll <br className="hidden md:block" /> & compliance
            </h2>
            <ul className="hidden md:flex flex-col gap-4 mb-10">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border-l-4 border-[#213781]"
                >
                  <CheckIcon color="#213781" size={18} />
                  <span className="font-medium text-gray-700">{f}</span>
                </li>
              ))}
            </ul>
            <div className="md:hidden mb-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckIcon color="#10B981" size={16} />
                </div>
                <div className="h-6 overflow-hidden relative w-full">
                  {features.map((f, i) => (
                    <p
                      key={i}
                      className={`absolute inset-0 transition-all duration-500 font-medium text-gray-700 text-sm flex items-center ${i === activeFeature ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                      {f}
                    </p>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-blue-100 w-full">
                <div
                  className="h-full bg-[#213781] transition-all duration-300"
                  style={{
                    width: `${((activeFeature + 1) / features.length) * 100}%`,
                  }}
                />
              </div>
            </div>
            <button
              onClick={() => router.push("/compliance")}
              className="w-full md:w-auto px-10 py-4 bg-[#213781] text-white rounded-full shadow-xl"
            >
              Explore Solutions
            </button>
          </div>
          <div className="gsap-visual-card order-1 lg:order-2 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden bg-white aspect-[4/3] md:aspect-auto shadow-2xl border border-gray-100">
              <img
                src="/images/home/payroll.png"
                alt="Payroll"
                className="w-full h-full object-cover opacity-80 md:opacity-100"
              />
              <div className="gsap-float absolute top-4 right-2 md:top-6 md:right-4">
                <div className="bg-[#213781] p-3 md:p-4 rounded-2xl md:rounded-3xl shadow-2xl text-center backdrop-blur-sm bg-opacity-95 border border-white/10">
                  <span className="text-[8px] md:text-[10px] text-white/60 uppercase tracking-widest block mb-0.5 md:mb-1">
                    Total Payroll
                  </span>
                  <span className="text-lg md:text-2xl text-white font-black tracking-tighter">
                    $90,397.49
                  </span>
                  <div className="mt-1.5 md:mt-2 flex justify-center gap-0.5 md:gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-0.5 h-0.5 md:w-1 md:h-1 bg-green-400 rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center md:hidden">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Global Dashboard 2.0
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
