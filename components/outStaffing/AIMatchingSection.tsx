"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Eye, ThumbsUp, Circle } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const developers = [
  {
    name: "James Chen",
    level: "SENIOR",
    levelBg: "bg-green-500",
    experience: "Experience in React, TypeScript",
    highlighted: ["React", "TypeScript"],
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces",
  },
  {
    name: "Micheal Torres",
    level: "MID-LEVEL",
    levelBg: "bg-green-400",
    experience: "Experience in Next.js, Redux",
    highlighted: ["Next.js", "Redux"],
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop&crop=faces",
  },
  {
    name: "Antun Novak",
    level: "SENIOR",
    levelBg: "bg-green-500",
    experience: "Experience in Node.js, REST APIs",
    highlighted: ["Node.js", "REST APIs"],
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
  },
];

const searchingProfiles = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=200&h=200&fit=crop&crop=faces",
];

export default function AIMatchingSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const searchingRef = useRef<HTMLDivElement>(null);
  const profileContainerRef = useRef<HTMLDivElement>(null);
  const developersCardRef = useRef<HTMLDivElement>(null);
  const developerItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const step6Ref = useRef<HTMLDivElement>(null);
  const statRefs = useRef<HTMLSpanElement[]>([]);

  const addToStatRefs = (el: HTMLSpanElement | null) => {
    if (el && !statRefs.current.includes(el)) {
      statRefs.current.push(el);
    }
  };

  useGSAP(
    () => {
      gsap.set(step1Ref.current, { y: 30, opacity: 0 });
      gsap.set(step2Ref.current, { scale: 0.8, opacity: 0 });
      gsap.set(step3Ref.current, { y: 20, opacity: 0 });
      gsap.set(searchingRef.current, { opacity: 0 });
      gsap.set(".profile-avatar-wrapper", { scale: 0, opacity: 0 });
      gsap.set(developersCardRef.current, { y: 40, opacity: 0, scale: 0.98 });
      gsap.set(developerItemsRef.current, { x: -20, opacity: 0 });
      gsap.set(step6Ref.current, { scale: 0, opacity: 0, rotation: -45 });
      gsap.set(".stat-number", { innerText: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          once: true,
        },
        delay: 0.5,
        defaults: { ease: "power3.out" },
      });

      tl.to(step1Ref.current, { y: 0, opacity: 1, duration: 0.5 })
        .to(
          step2Ref.current,
          { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.2)" },
          "-=0.2"
        )
        .to(
          ".review-ring",
          { scale: 1.5, opacity: 0, duration: 0.8, repeat: 1 },
          "<"
        )
        .to(step3Ref.current, { y: 0, opacity: 1, duration: 0.5 }, "-=1.2")
        .to(searchingRef.current, { opacity: 1, duration: 0.4 }, "-=0.2")
        .to(
          ".profile-avatar-wrapper",
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: "back.out(1.5)",
          },
          "-=0.2"
        )
        .to(
          developersCardRef.current,
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.1"
        )
        .to(
          developerItemsRef.current,
          {
            x: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.4,
          },
          "-=0.4"
        )
        .to(
          step6Ref.current,
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.6)",
          },
          "-=0.1"
        );

      statRefs.current.forEach((stat, index) => {
        const targets = [50, 70, 98];
        gsap.to(stat, {
          innerText: targets[index],
          duration: 2.5,
          delay: 1,
          snap: { innerText: 1 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#213781] py-10 md:py-24 overflow-hidden text-white"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Smart AI Talent Matching in Seconds
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="relative pl-8 sm:pl-12">
            <div className="absolute left-4 sm:left-5 top-4 bottom-10 w-0.5 bg-white" />

            <div ref={step1Ref} className="relative mb-8 opacity-0">
              <div className="absolute -left-8 lg:-left-12 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#1e2756] overflow-hidden shadow-lg z-10">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=faces"
                  alt="Client"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white text-gray-900 p-5 rounded-2xl rounded-tl-none shadow-xl max-w-md relative">
                <p className="text-xs font-medium text-[#155DFC] mb-1">Client</p>
                <p className="text-sm sm:text-sm">
                  Send me the top 3 developers with experience in{" "}
                  <span className="font-medium text-[#213781]">React</span> and{" "}
                  <span className="font-medium text-[#213781]">TypeScript</span>.
                </p>
              </div>
            </div>

            <div
              ref={step2Ref}
              className="relative mb-8 flex items-center gap-4 opacity-0"
            >
              <div className="absolute -left-8 lg:-left-12 w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-full flex items-center justify-center z-10 shadow-lg shadow-blue-500/50">
                <Eye className="w-5 h-5 text-white" />
                <div className="review-ring absolute inset-0 rounded-full border border-blue-400 opacity-0" />
              </div>
              <span className="text-sm text-blue-200 ml-2">Review</span>
            </div>

            <div ref={step3Ref} className="relative mb-6 opacity-0">
              <div className="bg-white p-2 rounded-xl rounded-bl-none inline-flex items-center gap-2 mb-3 shadow-lg max-w-[140px]">
                <Sparkles className="w-4 h-4 text-[#4A1D6E] fill-purple-100" />
                <span className="text-xs text-[#4A1D6E] font-medium">
                  StaffLink AI
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-sm">
                <p className="text-sm text-white/90">
                  Absolutely! Sending you a list of relevant candidates now.
                </p>
              </div>
            </div>

            <div ref={searchingRef} className="space-y-3 mb-6 opacity-0">
              <p className="text-[#8EC5FF] text-xs flex items-center gap-1">
                Searching Our Top 3% Talent Pool
                <span className="inline-flex overflow-hidden w-6">
                  <span className="animate-loading-dots">...</span>
                </span>
              </p>

              <div ref={profileContainerRef} className="flex gap-2">
                {searchingProfiles.map((profile, index) => (
                  <div
                    key={index}
                    className="profile-avatar-wrapper w-10 h-10 rounded-full overflow-hidden border-2 border-white/30 shadow-md"
                  >
                    <img
                      src={profile}
                      alt={`Talent ${index + 1}`}
                      className="profile-avatar-inner w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div
              ref={developersCardRef}
              className="bg-white rounded-2xl p-5 shadow-xl border border-gray-100 mb-10 opacity-0 will-change-transform"
            >
              <h3 className="text-base font-medium text-gray-900 mb-4">
                Our Top Tier Developers
              </h3>

              <div className="space-y-3">
                {developers.map((dev, index) => (
                  <div
                    key={index}
                    ref={(el) => {
                      developerItemsRef.current[index] = el;
                    }}
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-[#213781]/30 hover:bg-blue-50/50 transition-all duration-300 group will-change-transform"
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-gray-200 group-hover:border-[#213781] transition-colors">
                      <img
                        src={dev.image}
                        alt={dev.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-gray-900 text-sm">{dev.name}</span>
                        <span
                          className={`${dev.levelBg} text-white text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wide`}
                        >
                          {dev.level}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 truncate">
                        Exp: {dev.experience}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center">
                        <Circle className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              ref={step6Ref}
              className="relative flex items-center gap-4 opacity-0"
            >
              <div className="absolute -left-8 lg:-left-12 w-8 h-8 sm:w-10 sm:h-10 bg-[#00A63E] rounded-2xl flex items-center justify-center z-10 shadow-lg shadow-green-500/30">
                <ThumbsUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-[#B9F8CF] ml-2">Approved</span>
            </div>
          </div>

          <div className="flex flex-col justify-center h-full pt-10 lg:pt-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-8 w-fit backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#FFDF20]" />
              <span className="text-xs text-white">
                Build Your Dream Offshore Team Today
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              You Think of Them. <br />
              <span className="text-[#8EC5FF]">We Find Them.</span>
            </h2>

            <p className="text-base text-[#DBEAFE] mb-8 max-w-xl font-light">
              Transform your team with top talent from our global network,
              hand-picked and pre-vetted to fit your needs -{" "}
              <span className="font-medium text-white">
                70% less than traditional hiring costs
              </span>
              . Our offshore recruitment merges smart AI with real human insight
              to help you scale your team the right way.
            </p>

            <div className="mb-14">
              <button
                onClick={() => router.push("/schedule-demo")}
                className="inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-white text-[#1e2756] text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg hover:bg-gray-50 hover:scale-105 transition-all duration-300"
              >
                Start Hiring Today
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Vetted Talent", suffix: "K+" },
                { label: "Cost Savings", suffix: "%" },
                { label: "Success Rate", suffix: "%" },
              ].map((item, idx) => (
                <div key={idx}>
                  <p className="text-3xl text-center text-white mb-1 flex items-baseline">
                    <span ref={addToStatRefs} className="stat-number">
                      0
                    </span>
                    {item.suffix}
                  </p>
                  <p className="text-sm text-blue-200">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
