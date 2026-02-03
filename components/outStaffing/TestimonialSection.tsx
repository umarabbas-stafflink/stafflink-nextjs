"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const TestimonialSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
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
      className="relative w-full bg-gray-50 py-12 sm:py-16 lg:py-28 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={cardRef}
          className="bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:py-12 lg:px-20 shadow-lg relative overflow-hidden"
        >
          <div className="hidden md:block quote-mark absolute top-20 left-4 sm:top-8 sm:left-8 text-6xl font-serif text-[#213781] leading-none z-0">
            "
          </div>

          <blockquote
            ref={quoteRef}
            className="text-lg text-gray-900 leading-relaxed mb-8 sm:mb-10 relative z-10 font-light"
          >
            Stafflink&apos;s out-staffing model transformed how we scale our
            engineering team. Within 2 weeks, we had 3 senior developers
            integrated and shipping features. The quality is outstanding, and
            the process couldn&apos;t be smoother.
          </blockquote>

          <div
            ref={authorRef}
            className="flex items-center gap-4 relative z-10"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-200 shadow-sm relative">
              <Image
                src="/images/out-staffing/tim-martin.png"
                alt="Tim Martin"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="text-base sm:text-sm text-gray-900 mb-0.5">
                Tim Martin
              </h4>
              <p className="text-sm text-[#6B7280] text-light">
                CTO, TechVision Inc
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
