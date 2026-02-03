"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EnterpriseTestimonialSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const authorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.set(cardRef.current, { y: 50, opacity: 0, scale: 0.95 });
      gsap.set(".quote-mark", { scale: 0, opacity: 0, rotation: -180 });
      gsap.set(quoteRef.current, { y: 20, opacity: 0 });
      gsap.set(authorRef.current, { y: 15, opacity: 0 });

      tl.to(cardRef.current, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
      });

      tl.to(
        ".quote-mark",
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      );

      tl.to(
        quoteRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        },
        "-=0.4"
      );

      tl.to(
        authorRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full pb-20 md:py-16 lg:pt-0 lg:pb-40 overflow-hidden"
      style={{ backgroundColor: "#F9FAFB" }}
    >
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
        <div
          ref={cardRef}
          className="bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:py-12 lg:px-20 shadow-lg relative overflow-hidden"
        >
          <div className="hidden md:block quote-mark absolute top-20 left-4 md:top-8 md:left-8 text-6xl font-serif text-[#35063E] leading-none z-0">
            "
          </div>

          <blockquote
            ref={quoteRef}
            className="text-sm md:text-base lg:text-lg text-gray-900 leading-relaxed mb-8 md:mb-10 lg:mb-10 relative z-10 font-light"
          >
            Stafflink has been instrumental in helping us scale our engineering
            team across multiple countries. Their rigorous vetting process
            ensures we only work with top-tier talent, and their compliance
            support has been invaluable. We've reduced our hiring time by 75%
            while maintaining the highest quality standards.
          </blockquote>

          <div
            ref={authorRef}
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-200 shadow-sm relative">
              <Image
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces&auto=format"
                alt="Michael Anderson"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <h4 className="text-sm md:text-base lg:text-base text-gray-900 mb-0.5 font-semibold">
                Michael Anderson
              </h4>
              <p className="text-xs md:text-sm lg:text-sm text-[#6B7280]">
                Head of Talent Acquisition, TechCorp
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
