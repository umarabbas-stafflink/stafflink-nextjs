"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Flag, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const card1Talents = [
  {
    name: "Adam Lee",
    role: "Senior React Developer",
    company: "Google",
    image: "/images/hero/talent/adam.png",
    location: "San Francisco, CA",
    skill: "Frontend Architecture",
    status: "Verified Expert",
    statusColor: "bg-green-500",
    position: { top: "10%", left: "15%" },
  },
  {
    name: "Emily Johnson",
    role: "UI/UX Designer",
    company: "Apple",
    image: "/images/hero/talent/emily.png",
    location: "Cupertino, CA",
    skill: "Product Design",
    status: "Classified",
    statusColor: "bg-green-400",
    position: { top: "15%", right: "20%" },
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    company: "Amazon",
    image: "/images/hero/talent/david.png",
    location: "Seattle, WA",
    skill: "Cloud Infrastructure",
    status: "Signed",
    statusColor: "bg-green-400",
    position: { bottom: "20%", left: "25%" },
  },
];

export default function OutStaffingHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });

      gsap.set(".hero-text", { y: 20, opacity: 0 });
      gsap.set(".hero-stat", { y: 15, opacity: 0 });
      gsap.set(imageRef.current, { scale: 0.95, opacity: 0 });
      gsap.set(cardRefs.current, { y: 20, opacity: 0, scale: 0.9 });

      tl.to(".hero-text", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      })
        .to(
          ".hero-stat",
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.3",
        )
        .to(
          imageRef.current,
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6",
        )
        .to(
          cardRefs.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.5)",
          },
          "-=0.4",
        );

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        gsap.to(card, {
          y: "-=8",
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5 + index * 0.3,
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white flex flex-col justify-start py-6 sm:py-16 lg:py-20 lg:pt-20 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center mb-8 sm:mb-10 lg:mb-12">
          <div className="max-w-xl mx-auto lg:mx-0">
            <div className="hero-text mb-3 sm:mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3ECFF] rounded-lg">
                <Flag className="w-4 h-4 text-[#213781]" />
                <span className="text-sm sm:text-base font-medium text-[#213781]">
                  Premium Out-staffing Solutions
                </span>
              </div>
            </div>

            <h1 className="hero-text text-3xl leading-8 sm:text-4xl lg:text-5xl font-extrabold text-[#111827] mb-3 sm:mb-4 lg:mb-16 flex flex-col gap-2 leading-[1.1]">
              <span>
                Hire <span className="text-[#213781]">Top Talent,</span>
              </span>
              <span>Instantly</span>
              <span>Integrated</span>
            </h1>

            <p className="hero-text text-sm sm:text-base lg:text-lg font-roboto text-[#191919] mb-5 sm:mb-6 lg:mb-6 max-w-lg">
              Hire pre-vetted developers, designers, and marketers who
              seamlessly integrate with your team. No overhead, no hassle—just
              world-class talent ready to deliver from day one.
            </p>

            <div className="flex gap-4 sm:gap-6 lg:gap-8 w-full">
              <div className="hero-stat bg-gray-100 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 flex-1 max-w-[200px] sm:max-w-[220px] lg:max-w-[240px]">
                <p className="text-2xl sm:text-3xl lg:text-3xl font-medium text-[#111827] mb-1">
                  3%
                </p>
                <p className="text-[10px] sm:text-xs lg:text-sm text-[#4A4A4A]">
                  Acceptance Rate
                </p>
              </div>
              <div className="hero-stat bg-green-100 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 flex-1 max-w-[200px] sm:max-w-[220px] lg:max-w-[240px]">
                <p className="text-2xl sm:text-3xl lg:text-3xl font-medium text-[#111827] mb-1">
                  48h
                </p>
                <p className="text-[10px] sm:text-xs lg:text-sm text-[#4A4A4A]">
                  Time to Hire
                </p>
              </div>
              <div className="hero-stat bg-blue-100 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 flex-1 max-w-[200px] sm:max-w-[220px] lg:max-w-[240px]">
                <p className="text-2xl sm:text-3xl lg:text-3xl font-medium text-[#111827] mb-1">
                  98%
                </p>
                <p className="text-[10px] sm:text-xs lg:text-sm text-[#4A4A4A]">
                  Success Rate
                </p>
              </div>
            </div>
          </div>

          <div
            ref={imageRef}
            className="relative h-full flex justify-center lg:justify-end mt-6 sm:mt-8 lg:mt-0 min-h-[400px]"
          >
            <div className="relative w-full h-full max-h-[400px] sm:max-h-[480px] md:max-h-[550px] lg:max-h-[600px]">
              <img
                src="/images/stafflink-services/image-1.png"
                alt="World Map"
                className="w-full h-full object-contain"
              />
              {card1Talents.map((talent, index) => (
                <div
                  key={index}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="absolute bg-white rounded-lg p-1.5 sm:p-2 shadow-md border border-gray-100 min-w-[90px] sm:min-w-[100px] lg:min-w-[110px] z-10"
                  style={{
                    top: talent.position.top as string | undefined,
                    left: talent.position.left as string | undefined,
                    right: talent.position.right as string | undefined,
                    bottom: talent.position.bottom as string | undefined,
                  }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full overflow-hidden border border-gray-100 mb-1">
                      <img
                        src={talent.image}
                        alt={talent.name}
                        className={`w-full h-full object-cover ${
                          talent.name === "Adam Lee"
                            ? "object-[center_30%]"
                            : "object-top"
                        }`}
                      />
                    </div>
                    <h4 className="text-[10px] sm:text-[11px] lg:text-xs text-gray-900 mb-0.5 leading-tight">
                      {talent.name}
                    </h4>
                    <div
                      className={`${talent.statusColor} text-white text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full flex items-center gap-0.5`}
                    >
                      <span className="font-medium leading-tight">
                        {talent.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="hero-text">
            <button
              onClick={() => router.push("/schedule-demo")}
              className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5" />
              Build Your Dream Team
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
