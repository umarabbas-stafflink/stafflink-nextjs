"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  Shield,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const leftStats = [
  { label: "Countries", value: "15+" },
  { label: "Compliant", value: "100%" },
  { label: "Support", value: "24/7" },
];

export default function ComplianceHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2 });
      gsap.set(".hero-badge", { y: 20, opacity: 0 });
      gsap.set(".hero-title", { y: 30, opacity: 0 });
      gsap.set(".hero-desc", { y: 20, opacity: 0 });
      gsap.set(".stat-card", { y: 20, opacity: 0 });
      gsap.set(".hero-btn", { y: 20, opacity: 0 });
      gsap.set(imageWrapperRef.current, { scale: 0.95, opacity: 0 });
      gsap.set(".float-card-top", { y: 10, opacity: 0 });
      gsap.set(".float-card-bottom", { y: 10, opacity: 0 });

      tl.to(".hero-badge", {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      })
        .to(
          ".hero-title",
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        )
        .to(
          ".hero-desc",
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .to(
          ".stat-card",
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.2)",
          },
          "-=0.4"
        )
        .to(
          ".hero-btn",
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.3"
        );

      tl.to(
        imageWrapperRef.current,
        { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.8"
      )
        .to(
          ".float-card-top",
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .to(
          ".float-card-bottom",
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.5"
        );

      gsap.to(".float-card-top", {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".float-card-bottom", {
        y: 8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen lg:min-h-[800px] flex items-center justify-center overflow-hidden py-12 md:py-16 lg:py-16 px-4 md:px-6 lg:px-8"
      style={{
        background: "linear-gradient(180deg, #213781 0%, #0A0A44 100%)",
      }}
    >
      <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        <div className="flex flex-col items-start text-left">
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 mb-8 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span className="text-xs text-white tracking-wide">
              100% Regulatory Compliance
            </span>
          </div>

          <h1 className="hero-title text-3xl md:text-4xl lg:text-7xl font-semibold text-white !leading-[1.2] mb-6">
            Global <br />
            Compliance <br />
            Solutions
          </h1>

          <p className="hero-desc font-light text-sm md:text-base lg:text-base text-white/90 leading-relaxed max-w-xl mb-10">
            Navigate complex global employment regulations with confidence.
            We ensure 100% compliance with labor laws, data protection, and
            regulatory requirements across 15+ countries.
          </p>

          <div className="flex flex-wrap gap-4 mb-10 w-full">
            {leftStats.map((stat, index) => (
              <div
                key={index}
                className="stat-card flex-1 min-w-[100px] bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-md"
              >
                <div className="text-2xl md:text-3xl lg:text-3xl font-medium text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] md:text-xs lg:text-xs text-[#FFFFFFB2]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => router.push("/schedule-demo")}
            className="hero-btn group inline-flex items-center gap-3 bg-white text-[#213781] px-8 py-4 md:px-10 md:py-4 lg:px-6 lg:pr-4 lg:py-4 rounded-full text-sm md:text-base lg:text-sm font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Consult Compliance Expert</span>
            <ArrowRight className="w-5 h-5 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="relative flex justify-center lg:justify-end mt-10 lg:mt-0 perspective-1000">
          <div
            ref={imageWrapperRef}
            className="relative w-full max-w-[600px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/complaince-info/hero.png"
              alt="Global Compliance Architecture"
              fill
              className="object-cover"
            />

            <div className="float-card-top absolute top-6 left-6 bg-white rounded-xl p-3.5 shadow-lg flex items-center gap-3 max-w-[220px] z-20">
              <div className="w-10 h-10 rounded-full bg-[#213781] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <div>
                <div className="text-[#111827] font-medium text-xs leading-tight">
                  Certified Compliant
                </div>
                <div className="text-gray-500 text-xs mt-0.5">
                  All Jurisdictions
                </div>
              </div>
            </div>

            <div className="float-card-bottom absolute bottom-6 right-6 bg-white rounded-xl p-3 shadow-lg z-20 w-fit">
              <div className="flex items-center gap-1 mb-1">
                <CheckCircle2 className="w-4 h-4 text-[#111827]" />
                <span className="text-[#111827] text-xs">Zero Violations</span>
              </div>
              <div className="text-[#213781] font-medium text-lg">
                Since 2020
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
