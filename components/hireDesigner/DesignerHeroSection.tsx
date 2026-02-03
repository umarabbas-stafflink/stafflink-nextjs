"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const bottomTalents = [
  {
    name: "Sara Chen",
    role: "UI/UX Designer",
    company: "DesignLab",
    image: "/images/users/designer/people-9.jpg",
    location: "San Francisco, CA",
    skill: "Product Design",
  },
  {
    name: "Mark Jones",
    role: "Graphic Designer",
    company: "ArtSpace",
    image: "/images/users/designer/people-4.jpg",
    location: "New York, NY",
    skill: "Brand Identity",
  },
  {
    name: "Jess Kim",
    role: "Motion Designer",
    company: "MotionLab",
    image: "/images/users/designer/people-5.jpg",
    location: "Los Angeles, CA",
    skill: "Animation",
  },
  {
    name: "Dan Park",
    role: "Web Designer",
    company: "WebCraft",
    image: "/images/users/designer/people-6.jpg",
    location: "Seattle, WA",
    skill: "Web Design",
  },
];

export default function DesignerHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const floatingContentRef = useRef<HTMLDivElement>(null);

  const [currentTalentIndex, setCurrentTalentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentTalent = bottomTalents[currentTalentIndex];

  const animateTransition = useCallback(
    (newIndex: number) => {
      if (isAnimating || newIndex === currentTalentIndex) return;
      setIsAnimating(true);

      const tl = gsap.timeline({
        onComplete: () => {
          setCurrentTalentIndex(newIndex);
        },
      });

      tl.set(overlayRef.current, { transformOrigin: "bottom", scaleY: 0 })
        .to(overlayRef.current, {
          scaleY: 1,
          duration: 0.4,
          ease: "power3.inOut",
        })
        .to(
          floatingContentRef.current,
          {
            opacity: 0,
            y: 15,
            duration: 0.3,
            ease: "power2.in",
          },
          "<"
        );
    },
    [isAnimating, currentTalentIndex]
  );

  const handleNext = useCallback(() => {
    const nextIndex = (currentTalentIndex + 1) % bottomTalents.length;
    animateTransition(nextIndex);
  }, [currentTalentIndex, animateTransition]);

  const handlePrevious = useCallback(() => {
    const prevIndex =
      (currentTalentIndex - 1 + bottomTalents.length) % bottomTalents.length;
    animateTransition(prevIndex);
  }, [currentTalentIndex, animateTransition]);

  useEffect(() => {
    if (isAnimating) return;
    const autoPlayInterval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(autoPlayInterval);
  }, [isAnimating, handleNext]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });
      gsap.set(".designer-hero-text", { y: 30, opacity: 0 });
      gsap.set(imageRef.current, { scale: 1.1, opacity: 0 });
      gsap.set(floatingCardRef.current, { y: 30, opacity: 0, scale: 0.9 });

      tl.to(".designer-hero-text", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      })
        .to(
          imageRef.current,
          { scale: 1, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          floatingCardRef.current,
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" },
          "-=0.4"
        );

      gsap.to(floatingCardRef.current, {
        y: "-=8",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
    },
    { scope: containerRef }
  );

  useGSAP(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    tl.set(overlayRef.current, { transformOrigin: "top" })
      .set(imageRef.current, { scale: 1.1 })
      .to(overlayRef.current, {
        scaleY: 0,
        duration: 0.5,
        ease: "power3.inOut",
      })
      .to(
        imageRef.current,
        {
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        "<"
      )
      .set(floatingContentRef.current, { y: -15 })
      .to(
        floatingContentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "back.out(1.4)",
        },
        "-=0.3"
      );
  }, [currentTalentIndex]);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#003731] py-12 md:py-16 lg:py-20 lg:pt-16 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center mb-8 md:mb-10 lg:mb-12">
          <div className="max-w-xl mx-auto lg:mx-0">
            <h1 className="designer-hero-text text-2xl md:text-3xl lg:text-5xl !leading-[1.2] md:!leading-[1.3] lg:!leading-[60px] font-extrabold text-white mb-3 md:mb-4 lg:mb-6">
              <span className="block lg:hidden">Hire Creative Designers</span>
              <span className="block lg:hidden">to Elevate Your Brand</span>
              <span className="hidden lg:block">Hire Creative</span>
              <span className="hidden lg:block">Designers to</span>
              <span className="hidden lg:block">Elevate Your</span>
              <span className="hidden lg:block">Brand</span>
            </h1>

            <p className="designer-hero-text text-sm md:text-base lg:text-lg font-roboto text-white/90 mb-5 md:mb-6 lg:mb-6 max-w-lg font-light">
              Build exceptional products with top-tier designers. UI/UX experts,
              visual designers, and creative specialists delivering stunning
              designs at reduced costs.
            </p>

            <div className="designer-hero-text mb-6 md:mb-8">
              <button
                onClick={() => router.push("/schedule-demo")}
                className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-20 lg:py-3.5 bg-white text-[#003731] text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg hover:bg-gray-50 transition-all duration-300 hover:scale-105"
              >
                Hire Now
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end mt-6 md:mt-8 lg:mt-0">
            <div className="relative w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[500px] aspect-[4/4] lg:aspect-square lg:max-h-[422px] lg:h-[422px] overflow-hidden bg-gray-100 shadow-2xl rounded-[26px] group">
              <div
                ref={overlayRef}
                className="absolute inset-0 bg-[#F3F4F6] z-10 pointer-events-none"
                style={{ transform: "scaleY(0)" }}
              />

              <div ref={imageRef} className="relative w-full h-full">
                <Image
                  src={currentTalent.image}
                  alt={currentTalent.name}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <button
                onClick={handlePrevious}
                disabled={isAnimating}
                className="absolute left-2 md:left-3 lg:left-3 top-1/2 -translate-y-1/2 w-7 h-7 md:w-8 md:h-8 lg:w-8 lg:h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:scale-105 transition-all shadow-md z-20 disabled:opacity-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 md:w-[18px] md:h-[18px] lg:w-[18px] lg:h-[18px]" />
              </button>
              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="absolute right-2 md:right-3 lg:right-3 top-1/2 -translate-y-1/2 w-7 h-7 md:w-8 md:h-8 lg:w-8 lg:h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:scale-105 transition-all shadow-md z-20 disabled:opacity-50 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 md:w-[18px] md:h-[18px] lg:w-[18px] lg:h-[18px]" />
              </button>
            </div>

            <div
              ref={floatingCardRef}
              className="absolute top-2 right-2 md:top-4 md:right-0 lg:top-4 lg:right-4 bg-white/90 backdrop-blur-md p-1 md:p-2 lg:p-2 rounded-lg shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] border border-white/40 w-[110px] md:w-[138px] lg:w-[148px] z-30"
            >
              <div ref={floatingContentRef}>
                <div className="flex gap-1 md:gap-1.5 mb-1 md:mb-1.5">
                  <div className="relative w-5 h-5 md:w-7 md:h-7 rounded-full overflow-hidden border border-white shadow-sm flex-shrink-0">
                    <Image
                      src={currentTalent.image}
                      alt={currentTalent.name}
                      fill
                      className="object-cover object-[center_30%]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-medium text-gray-900 text-[8px] md:text-[10px] leading-tight">
                      {currentTalent.name}
                    </h5>
                    <div className="flex items-center gap-0.5 text-[#003731] text-[7px] md:text-[9px] mt-0.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="6"
                        height="6"
                        viewBox="0 0 12 12"
                        fill="none"
                        className="md:w-2 md:h-2"
                      >
                        <g clipPath="url(#clip0_504_3150)">
                          <path
                            d="M10.8775 4.9889C11.1053 6.10708 10.9429 7.26956 10.4174 8.28251C9.89189 9.29545 9.03499 10.0976 7.98962 10.5552C6.94424 11.0129 5.77358 11.0983 4.67285 10.7972C3.57212 10.4962 2.60787 9.82689 1.94089 8.90095C1.2739 7.97501 0.944513 6.8484 1.00764 5.709C1.07078 4.5696 1.52261 3.48627 2.2878 2.63968C3.053 1.7931 4.08529 1.23442 5.21254 1.05683C6.33979 0.879233 7.49385 1.09345 8.48227 1.66376"
                            stroke="#003731"
                            strokeWidth="0.997744"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4.48828 5.48769L5.98497 6.98438L10.9739 1.99542"
                            stroke="#003731"
                            strokeWidth="0.997744"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_504_3150">
                            <rect
                              width="11.9735"
                              height="11.9735"
                              fill="white"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      <span>Verified</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <div className="px-1 py-0.5 md:px-1.5 bg-green-50 rounded text-[7px] md:text-[9px] text-green-700 font-medium w-fit border border-green-100">
                    {currentTalent.skill}
                  </div>
                  <div className="flex items-center gap-0.5 text-[7px] md:text-[9px] text-gray-500">
                    <MapPin size={6} className="md:w-2 md:h-2" />
                    {currentTalent.location}
                  </div>
                </div>

                <div className="mt-1 pt-1 md:mt-1.5 md:pt-1.5 border-t border-gray-100 flex items-center">
                  <span className="text-[7px] md:text-[8px] text-gray-400 uppercase tracking-wide">
                    Ex-
                  </span>
                  <span className="text-[8px] md:text-[9px] text-gray-900 font-medium">
                    {currentTalent.company}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
