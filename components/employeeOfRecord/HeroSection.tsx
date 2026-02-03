"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Lock, Settings, Globe } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DashboardWidget from "@/components/home-page/DashboardWidget";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const imageRef2 = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });

      gsap.set(".hero-text", { y: 20, opacity: 0 });
      gsap.set(".hero-stat", { y: 15, opacity: 0 });
      if (imageRef2.current) {
        gsap.set(imageRef2.current, { scale: 0.95, opacity: 0 });
      }

      tl.to(".hero-text", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      }).to(
        ".hero-stat",
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
        "-=0.3"
      );

      if (imageRef2.current) {
        tl.to(
          imageRef2.current,
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:py-20 lg:pt-20 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-start mb-8 md:mb-10 lg:mb-12">
          <div className="max-w-xl mx-auto lg:mx-0 flex flex-col h-full">
            <div
              className="hero-text w-fit inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-6"
              style={{ backgroundColor: "rgba(74, 29, 110, 0.1)" }}
            >
              <Globe className="w-4 h-4 md:w-5 md:h-5 text-[#4A1D6E]" />
              <span className="text-xs md:text-sm lg:text-sm text-[#4A1D6E] font-medium">
                Compliant Employer of Record
              </span>
            </div>

            <h1 className="hero-text text-2xl md:text-3xl lg:text-5xl leading-[1.1] font-extrabold text-[#111827] mb-6 md:mb-8 lg:mb-16">
              Hire Globally,
              <br />
              <span className="text-[#4A1D6E] leading-[1.5]">
                Stay Compliant
              </span>
            </h1>

            <p className="hero-text text-sm md:text-base lg:text-lg text-[#191919] mb-8 md:mb-10 lg:mb-12 max-w-lg">
              Expand internationally without setting up legal entities. We act
              as your Employer of Record, handling payroll, compliance,
              benefits, and all employment legalities—so you can focus on
              building your global team.
            </p>

            <div className="flex gap-4 md:gap-6 lg:gap-8 w-full mb-8 md:mb-10 lg:mb-12">
              <div className="hero-stat bg-gray-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  15+
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Countries
                </p>
              </div>
              <div className="hero-stat bg-green-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  100%
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Compliant
                </p>
              </div>
              <div className="hero-stat bg-blue-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  24/7
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Support
                </p>
              </div>
            </div>
          </div>

          <div
            ref={imageRef2}
            className="relative h-full flex justify-center lg:justify-end"
          >
            <div className="w-full relative max-w-md animate-float rounded-2xl p-4 lg:p-6 bg-[#d3d3d333]">
              <DashboardWidget />
              <div className="hidden md:block absolute -left-20 bottom-5 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 z-20 min-w-[200px] animate-float-delayed">
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-4 h-4 text-gray-600" />
                  <h3 className="text-sm text-gray-900">
                    Local laws and taxes
                  </h3>
                </div>
                <button className="w-full cursor-default bg-[#213781] hover:bg-[#1a2b6d] text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2">
                  <Settings className="w-4 h-4" />
                  See more
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-text mt-auto flex justify-center">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#4A1D6E] text-white text-sm md:text-base lg:text-base font-medium rounded-full hover:bg-[#3a1758] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            style={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <MessageCircle className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5" />
            Build Your Dream Team
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
