"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CheckIcon from "@/components/home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  "Portfolio-reviewed by industry experts",
  "Proven track record with global brands",
  "Strong communication and collaboration skills",
  "Up-to-date with latest design trends and tools",
];

export default function DesignerCollaborateSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom center",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".gsap-text-content > *", {
        x: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      tl.from(
        ".gsap-image-container",
        {
          scale: 0.9,
          opacity: 0,
          duration: 1.2,
          ease: "power2.out",
        },
        "-=1.0"
      );

      tl.from(
        ".gsap-designer-img",
        {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.8"
      );

      tl.from(
        ".gsap-floating-badge",
        {
          y: 20,
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      );

      gsap.to(".gsap-floating-badge", {
        y: "-=15",
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative py-12 md:py-16 lg:py-28 overflow-hidden"
      style={{ backgroundColor: "#CFEADF4D" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="gsap-image-container relative bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl shadow-gray-200 flex items-center justify-center border border-gray-200">
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&crop=center"
                  alt="Designers collaborating"
                  fill
                  className="gsap-designer-img object-contain"
                  unoptimized
                />
              </div>

              <div className="gsap-floating-badge absolute bottom-6 right-6 md:bottom-10 md:right-10 z-20">
                <div className="relative overflow-hidden rounded-2xl bg-white max-w-[200px] shadow-xl shadow-gray-300/50">
                  <div className="relative px-5 py-4 text-center flex flex-col justify-center items-center">
                    <p
                      className="text-2xl md:text-3xl lg:text-3xl font-bold leading-tight mb-1"
                      style={{ color: "#306657" }}
                    >
                      3,000+
                    </p>
                    <p className="text-xs md:text-sm lg:text-sm text-gray-600 font-medium">
                      Creative Designers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="gsap-text-content order-1 lg:order-2">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: "#CFEADF" }}
            >
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: "#306657" }}
              />
              <span
                className="text-sm font-medium"
                style={{ color: "#306657" }}
              >
                Creative Excellence
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
              <span className="text-gray-900">Collaborate with World-</span>
              <br />
              <span style={{ color: "#306657" }}>Class Designers</span>
            </h2>

            <p className="text-[#6B7280] text-sm md:text-base lg:text-base mb-10 leading-relaxed">
              Our designers don&apos;t just create beautiful visuals—they craft
              experiences that resonate with your audience and drive real
              business results. Every designer in our network has been
              rigorously vetted for creativity, technical skills, and ability to
              deliver exceptional work on time.
            </p>

            <ul className="space-y-4 mb-12">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-0.5 shrink-0">
                    <CheckIcon color="#306657" size={20} />
                  </div>
                  <span className="text-[#111827] text-sm md:text-base lg:text-base font-medium">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                onClick={() => router.push("/schedule-demo")}
                className="inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 text-white text-sm md:text-base lg:text-base rounded-full hover:opacity-90 transition-all duration-300 shadow-xl hover:scale-105 font-medium"
                style={{ backgroundColor: "#306657" }}
              >
                Find Your Designer
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
