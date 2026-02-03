"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const OutsourcingHeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const imageRef = useRef<HTMLDivElement>(null);
  const widget1Ref = useRef<HTMLDivElement>(null);
  const widget2Ref = useRef<HTMLDivElement>(null);
  const widget3Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });

      gsap.set(".hero-text", { y: 20, opacity: 0 });
      gsap.set(".hero-stat", { y: 15, opacity: 0 });
      if (imageRef.current) {
        gsap.set(imageRef.current, { scale: 0.95, opacity: 0 });
      }
      gsap.set([widget1Ref.current, widget2Ref.current, widget3Ref.current], {
        y: 20,
        opacity: 0,
        scale: 0.9,
      });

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

      if (imageRef.current) {
        tl.to(
          imageRef.current,
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );
      }

      tl.to(
        [widget1Ref.current, widget2Ref.current, widget3Ref.current],
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.5)",
        },
        "-=0.4"
      );

      if (widget1Ref.current) {
        gsap.to(widget1Ref.current, {
          y: "-=8",
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5,
        });
      }

      if (widget2Ref.current) {
        gsap.to(widget2Ref.current, {
          y: "-=6",
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });
      }

      if (widget3Ref.current) {
        gsap.to(widget3Ref.current, {
          y: "-=7",
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2.2,
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="max-w-xl mx-auto lg:mx-0">
            <div
              className="hero-text inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-6"
              style={{ backgroundColor: "#CFEADF" }}
            >
              <TrendingUp
                className="w-4 h-4 sm:w-5 sm:h-5"
                style={{ color: "#306657" }}
              />
              <span
                className="text-xs sm:text-sm font-medium"
                style={{ color: "#306657" }}
              >
                Outcome-Driven Outsourcing
              </span>
            </div>

            <h1 className="hero-text text-2xl md:text-3xl lg:text-5xl leading-[1.1] font-extrabold text-[#111827] mb-6 md:mb-12 lg:mb-20">
              Build <span style={{ color: "#306657" }}>Beyond Boundaries</span>
            </h1>

            <p className="hero-text text-sm md:text-base lg:text-lg text-[#6B7280] mb-8 md:mb-10 lg:mb-10 max-w-lg">
              Transform your vision into reality with dedicated teams that
              deliver complete projects from start to finish. We handle
              execution, you enjoy the results—on time, on budget, every time.
            </p>

            <div className="flex gap-4 md:gap-6 lg:gap-8">
              <div className="hero-stat bg-gray-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  500+
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Projects Delivered
                </p>
              </div>
              <div className="hero-stat bg-green-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  98%
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Retention Rate
                </p>
              </div>
              <div className="hero-stat bg-blue-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  95%
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Time Saved
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-full flex justify-center lg:justify-end mt-6 md:mt-8 lg:mt-0">
            <div className="relative w-full h-full max-h-[500px] sm:max-h-[600px] lg:max-h-[700px]">
              <div
                ref={imageRef}
                className="w-full h-full relative rounded-xl overflow-hidden"
              >
                <Image
                  src="/images/stafflink-services/image-3.png"
                  alt="Outsourcing Team"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              <div
                ref={widget1Ref}
                className="absolute top-2 right-1 sm:top-4 sm:-right-2 md:right-0 bg-white p-1.5 sm:p-3 rounded-lg sm:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 min-w-[90px] sm:min-w-[140px]"
              >
                <p className="text-black text-[8px] sm:text-xs font-medium mb-1 sm:mb-2">
                  Speed to hire
                </p>
                <div className="flex items-baseline gap-1.5 sm:gap-3">
                  <div className="flex flex-row items-center gap-0.5 sm:gap-1">
                    <span className="text-sm sm:text-lg text-gray-900 font-semibold">
                      150
                    </span>
                    <span className="text-[8px] sm:text-[11px] text-green-600 font-semibold uppercase">
                      filled
                    </span>
                  </div>
                  <div className="flex flex-row items-center gap-0.5 sm:gap-1">
                    <span className="text-sm sm:text-lg text-gray-900 font-semibold">
                      121
                    </span>
                    <span className="text-[8px] sm:text-[11px] text-blue-600 font-semibold uppercase">
                      open
                    </span>
                  </div>
                </div>
              </div>

              <div
                ref={widget2Ref}
                className="absolute top-[30%] left-2 sm:top-[30%] sm:-left-4 md:-left-12 bg-white p-1.5 sm:p-3 rounded-lg sm:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 min-w-[100px] sm:min-w-[140px]"
              >
                <div className="flex justify-between items-start mb-1 sm:mb-2">
                  <h4 className="text-[8px] sm:text-xs text-gray-900 font-medium">
                    Project Completed
                  </h4>
                </div>

                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <TrendingUp
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    style={{ color: "#306657" }}
                  />
                  <span
                    className="text-sm sm:text-lg font-bold"
                    style={{ color: "#306657" }}
                  >
                    21%
                  </span>
                </div>

                <div className="w-full h-4 sm:h-6">
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 30"
                    fill="none"
                  >
                    <path
                      d="M2 25 C 10 25, 15 15, 25 18 C 35 21, 40 10, 50 12 C 60 14, 65 5, 75 8 C 85 11, 90 2, 98 2"
                      stroke="#306657"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M2 25 C 10 25, 15 15, 25 18 C 35 21, 40 10, 50 12 C 60 14, 65 5, 75 8 C 85 11, 90 2, 98 2 L 98 30 L 2 30 Z"
                      fill="url(#gradientGreen)"
                      opacity="0.2"
                    />
                    <defs>
                      <linearGradient
                        id="gradientGreen"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#306657" />
                        <stop
                          offset="100%"
                          stopColor="#ffffff"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              <div
                ref={widget3Ref}
                className="absolute bottom-2 right-4 sm:-bottom-6 sm:right-10 bg-white p-1.5 sm:p-3 rounded-lg sm:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 w-[100px] h-[60px] sm:w-[160px] sm:h-[100px] flex items-end justify-center gap-1 sm:gap-2 pb-1 sm:pb-2"
              >
                <div className="flex flex-col items-center gap-0.5 sm:gap-1 w-full">
                  <div className="w-full flex justify-center items-end gap-1 sm:gap-2 h-[40px] sm:h-[60px]">
                    <div
                      className="w-2 sm:w-3 rounded-t-sm"
                      style={{ backgroundColor: "#306657", height: "40%" }}
                    />
                    <div
                      className="w-2 sm:w-3 bg-green-200 rounded-t-sm"
                      style={{ height: "80%" }}
                    />
                    <div
                      className="w-2 sm:w-3 bg-green-400 rounded-t-sm"
                      style={{ height: "60%" }}
                    />
                    <div
                      className="w-2 sm:w-3 bg-green-600 rounded-t-sm"
                      style={{ height: "50%" }}
                    />
                  </div>
                  <div className="w-full flex justify-center gap-1 sm:gap-2 border-t border-gray-100 pt-0.5 sm:pt-1">
                    <span className="text-[7px] sm:text-[9px] text-gray-800">EOT</span>
                    <span className="text-[7px] sm:text-[9px] text-gray-800">O-S</span>
                    <span className="text-[7px] sm:text-[9px] text-gray-800">A-B</span>
                    <span className="text-[7px] sm:text-[9px] text-gray-800">C-D</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-text flex mt-12 md:mt-16 justify-center">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#306657] text-white text-sm md:text-base lg:text-base font-medium rounded-full hover:bg-[#2a5a4a] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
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

export default OutsourcingHeroSection;
