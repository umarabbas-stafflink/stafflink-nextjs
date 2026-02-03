"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const bottomTalents = [
  { name: "Adam Lee", role: "Senior React Developer", company: "Google", image: "/images/hero/talent/adam.png", location: "San Francisco, CA", skill: "Frontend Architecture" },
  { name: "Michael Rodriguez", role: "Full Stack Engineer", company: "Microsoft", image: "/images/hero/talent/micheal.png", location: "Seattle, WA", skill: "Full Stack Development" },
  { name: "Emily Johnson", role: "UI/UX Designer", company: "Apple", image: "/images/hero/talent/emily.png", location: "Cupertino, CA", skill: "Product Design" },
  { name: "David Kim", role: "DevOps Engineer", company: "Amazon", image: "/images/hero/talent/david.png", location: "Seattle, WA", skill: "Cloud Infrastructure" },
  { name: "Alex Thompson", role: "Data Scientist", company: "Meta", image: "/images/hero/talent/james.png", location: "Los Gatos, CA", skill: "Machine Learning" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const imageRef = useRef<HTMLImageElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const floatingContentRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollWheelRef = useRef<HTMLDivElement>(null);

  const [currentTalentIndex, setCurrentTalentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentTalent = bottomTalents[currentTalentIndex];

  const animateTransition = (newIndex: number) => {
    if (isAnimating || newIndex === currentTalentIndex) return;
    setIsAnimating(true);
    const tl = gsap.timeline({ onComplete: () => setCurrentTalentIndex(newIndex) });
    tl.to(imageRef.current, { opacity: 0, scale: 0.95, filter: "blur(4px)", duration: 0.3, ease: "power2.in" })
      .to(floatingContentRef.current, { opacity: 0, y: 10, duration: 0.2, ease: "power2.in" }, "<");
  };

  const handleNext = () => animateTransition((currentTalentIndex + 1) % bottomTalents.length);
  const handlePrevious = () => animateTransition((currentTalentIndex - 1 + bottomTalents.length) % bottomTalents.length);
  const handleTalentClick = (index: number) => animateTransition(index);

  useEffect(() => {
    if (isAnimating) return;
    const id = setInterval(handleNext, 4000);
    return () => clearInterval(id);
  }, [currentTalentIndex, isAnimating]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });
      gsap.set(".hero-text", { y: 20, opacity: 0 });
      gsap.set(".hero-stat", { y: 15, opacity: 0 });
      gsap.set(".bottom-card", { y: 30, opacity: 0 });
      gsap.set(".scroll-indicator", { opacity: 0, y: 20 });
      gsap.set(imageRef.current, { scale: 0.95, opacity: 0 });
      gsap.set(floatingCardRef.current, { y: 20, opacity: 0, scale: 0.9 });

      tl.to(".hero-text", { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" })
        .to(".hero-stat", { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }, "-=0.3")
        .to(imageRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .to(floatingCardRef.current, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" }, "-=0.4")
        .to(".bottom-card", { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "-=0.2")
        .to(".scroll-indicator", { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.4");

      gsap.to(floatingCardRef.current, { y: "-=8", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5 });
      if (scrollWheelRef.current) {
        gsap.to(scrollWheelRef.current, { y: 12, opacity: 0, duration: 1.5, repeat: -1, ease: "power1.inOut" });
      }
    },
    { scope: containerRef }
  );

  useGSAP(() => {
    if (imageRef.current) {
      const tl = gsap.timeline({ onComplete: () => setIsAnimating(false) });
      tl.set(imageRef.current, { scale: 1.05, filter: "blur(0px)" })
        .set(floatingContentRef.current, { y: -10 })
        .to(imageRef.current, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" })
        .to(floatingContentRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" }, "-=0.3");
    }
    const card = cardRefs.current[currentTalentIndex];
    const container = scrollContainerRef.current;
    if (card && container) {
      const targetScroll = card.offsetLeft - container.offsetWidth / 2 + card.offsetWidth / 2;
      container.scrollTo({ left: targetScroll, behavior: "smooth" });
    }
  }, [currentTalentIndex]);

  return (
    <section ref={containerRef} className="relative w-full bg-white flex flex-col justify-start py-12 md:py-16 lg:py-20 lg:pt-10 lg:pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center mb-8 md:mb-10 lg:mb-12">
          <div className="max-w-xl mx-auto lg:mx-0">
            <h4 className="hero-text text-[#213781] font-bold text-sm md:text-base lg:text-lg mb-2 uppercase">Remote Staffing Partner</h4>
            <h1 className="hero-text text-2xl md:text-3xl lg:text-5xl leading-[1.1] font-extrabold text-[#111827] mb-3 md:mb-4 lg:mb-4">
              Hire Top <span className="text-[#213781]">3%</span> Talent<br />In Record Time
            </h1>
            <p className="hero-text text-sm md:text-base lg:text-lg text-[#191919] mb-5 md:mb-6 lg:mb-6 max-w-lg">
              One solution built for Enterprise, SMBs & Startups to source, contract, manage, and pay contingent talent.
              <span className="block mt-2 md:mt-3 font-medium text-[#111827]">Globally. Compliantly. Effortlessly.</span>
            </p>
            <div className="hero-text mb-6 md:mb-8">
              <button
                onClick={() => router.push("/schedule-demo")}
                className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
              >
                Hire Top Talent
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="flex gap-4 md:gap-6 lg:gap-12">
              <div className="hero-stat">
                <p className="text-lg md:text-xl lg:text-2xl text-[#213781] mb-0.5">10,000+</p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">Vetted Talent</p>
              </div>
              <div className="hero-stat">
                <p className="text-lg md:text-xl lg:text-2xl text-[#213781] mb-0.5">98%</p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">Success Rate</p>
              </div>
              <div className="hero-stat">
                <p className="text-lg md:text-xl lg:text-2xl text-[#213781] mb-0.5">48 hours</p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">Avg. Match</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end mt-6 md:mt-8 lg:mt-0">
            <div className="relative w-full max-w-[350px] md:max-w-[400px] lg:max-w-[500px] aspect-[4/4] lg:aspect-square lg:max-h-[422px] lg:h-[422px] overflow-hidden bg-gray-100 shadow-2xl rounded-sm">
              <img
                ref={imageRef}
                src={currentTalent.image}
                alt={currentTalent.name}
                className={`w-full h-full object-cover ${currentTalent.name === "Adam Lee" ? "object-[center_30%]" : "object-top"}`}
              />
              <button onClick={handlePrevious} disabled={isAnimating} className="absolute left-2 md:left-3 lg:left-3 top-1/2 -translate-y-1/2 w-7 h-7 md:w-8 lg:w-8 lg:h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:scale-105 transition-all shadow-md z-10 disabled:opacity-50 cursor-pointer">
                <ChevronLeft className="w-4 h-4 md:w-[18px] md:h-[18px] lg:w-[18px] lg:h-[18px]" />
              </button>
              <button onClick={handleNext} disabled={isAnimating} className="absolute right-2 md:right-3 lg:right-3 top-1/2 -translate-y-1/2 w-7 h-7 md:w-8 lg:w-8 lg:h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:scale-105 transition-all shadow-md z-10 disabled:opacity-50 cursor-pointer">
                <ChevronRight className="w-4 h-4 md:w-[18px] md:h-[18px] lg:w-[18px] lg:h-[18px]" />
              </button>
            </div>
            <div
              ref={floatingCardRef}
              className="absolute top-2 right-2 md:top-4 md:right-0 lg:top-4 lg:right-4 bg-white/80 backdrop-blur-sm p-1 md:p-2 lg:p-2 rounded-lg shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] border border-white/40 max-w-[110px] md:max-w-[160px] lg:max-w-[180px]"
            >
              <div ref={floatingContentRef}>
                <div className="flex gap-1 md:gap-1.5 mb-1 md:mb-1.5">
                  <div className="w-5 h-5 md:w-7 md:h-7 rounded-full overflow-hidden border border-white shadow-sm flex-shrink-0">
                    <img src={currentTalent.image} alt={currentTalent.name} className="w-full h-full object-cover object-[center_30%]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-medium text-gray-900 text-[8px] md:text-[10px] leading-tight">{currentTalent.name}</h5>
                    <div className="flex items-center gap-0.5 text-[#213781] text-[7px] md:text-[9px] mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 12 12" fill="none" className="md:w-2 md:h-2">
                        <path d="M10.8775 4.9889C11.1053 6.10708 10.9429 7.26956 10.4174 8.28251C9.89189 9.29545 9.03499 10.0976 7.98962 10.5552C6.94424 11.0129 5.77358 11.0983 4.67285 10.7972C3.57212 10.4962 2.60787 9.82689 1.94089 8.90095C1.2739 7.97501 0.944513 6.8484 1.00764 5.709C1.07078 4.5696 1.52261 3.48627 2.2878 2.63968C3.053 1.7931 4.08529 1.23442 5.21254 1.05683C6.33979 0.879233 7.49385 1.09345 8.48227 1.66376" stroke="#213781" strokeWidth="0.997744" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4.48828 5.48769L5.98497 6.98438L10.9739 1.99542" stroke="#213781" strokeWidth="0.997744" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="px-1 py-0.5 md:px-1.5 bg-gray-50 rounded text-[7px] md:text-[9px] text-gray-600 font-medium w-fit border border-gray-100">{currentTalent.skill}</div>
                  <div className="flex items-center gap-0.5 text-[7px] md:text-[9px] text-gray-500">
                    <MapPin size={6} className="md:w-2 md:h-2" />
                    {currentTalent.location}
                  </div>
                </div>
                <div className="mt-1 pt-1 md:mt-1.5 md:pt-1.5 border-t border-gray-100 flex items-center">
                  <span className="text-[7px] md:text-[8px] text-gray-400 uppercase tracking-wide">Ex-</span>
                  <span className="text-[8px] md:text-[9px] text-gray-900 font-medium">{currentTalent.company}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center mb-4 md:mb-6 lg:mb-6">
          <div ref={scrollContainerRef} className="w-full md:overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            <div className="flex gap-2 md:gap-3 lg:gap-3 min-w-max lg:min-w-0 lg:justify-between p-1 px-1">
              {bottomTalents.map((talent, index) => (
                <div
                  key={index}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  onClick={() => handleTalentClick(index)}
                  className={`bottom-card group flex items-center gap-2 md:gap-3 lg:gap-3 bg-white rounded-xl p-2 md:p-3 lg:p-3 pr-4 md:pr-6 lg:pr-6 min-w-[200px] md:min-w-[220px] lg:min-w-[240px] transition-all duration-300 cursor-pointer ${
                    currentTalentIndex === index ? "ring-2 ring-[#213781] ring-offset-1 scale-[1.02]" : "hover:-translate-y-0.5"
                  }`}
                  style={{
                    border: currentTalentIndex === index ? "1px solid rgba(33, 55, 129, 0.3)" : "1px solid rgba(53, 6, 62, 0.1)",
                    boxShadow: "0 3.42px 5.13px 0 rgba(0, 0, 0, 0.05)",
                  }}
                >
                  <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 group-hover:scale-105 transition-transform">
                    <img src={talent.image} alt={talent.name} className="w-full h-full object-cover object-[center_30%]" />
                  </div>
                  <div>
                    <h5 className={`text-xs md:text-sm lg:text-sm font-medium transition-colors ${currentTalentIndex === index ? "text-[#213781]" : "text-[#191919]"}`}>{talent.name}</h5>
                    <p className="text-[10px] md:text-[11px] lg:text-[11px] text-[#4A4A4A] mb-0.5">{talent.role}</p>
                    <p className="text-[9px] md:text-[10px] lg:text-[10px] text-[#4A4A4A]">Ex- <span className="font-medium text-gray-600">{talent.company}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-indicator flex justify-center mt-4 md:mt-6 lg:mt-0">
          <div className="w-[22px] h-[36px] md:w-[26px] md:h-[42px] lg:w-[26px] lg:h-[42px] rounded-full border-2 border-[#B8C7FA] flex justify-center p-1">
            <div ref={scrollWheelRef} className="w-[5px] h-[8px] md:w-[6px] md:h-[10px] lg:w-[6px] lg:h-[10px] bg-[#213781] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
