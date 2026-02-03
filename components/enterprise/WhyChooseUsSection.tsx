"use client";

import { useRef } from "react";
import { CheckCircle, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FeatureItemProps {
  title: string;
  description: string;
}

const FeatureItem = ({ title, description }: FeatureItemProps) => (
  <div className="feature-item bg-gray-50 rounded-xl p-3 md:bg-transparent md:p-0 flex flex-col md:flex-row md:items-start gap-2 md:gap-3">
    <div className="flex-shrink-0 mt-0 md:mt-1">
      <CheckCircle
        className="w-4 h-4 md:w-5 md:h-5 text-[#00A63E]"
        strokeWidth={2.5}
      />
    </div>
    <div className="flex-1">
      <h3 className="text-xs md:text-sm lg:text-base font-medium text-[#111827] mb-1 md:mb-0.5 leading-snug">
        {title}
      </h3>
      <p className="text-[#4B5563] text-[10px] md:text-xs lg:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

interface StatItemProps {
  number: string;
  description: string;
  isMobile?: boolean;
}

const StatItem = ({ number, description, isMobile = false }: StatItemProps) => {
  if (isMobile) {
    return (
      <div className="flex-shrink-0 w-[140px] snap-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
        <p className="text-2xl font-bold text-white mb-1 tracking-tight leading-none">
          {number}
        </p>
        <p className="text-[#E9D4FF] text-[10px] font-normal leading-tight">
          {description}
        </p>
      </div>
    );
  }
  return (
    <div>
      <p className="text-3xl md:text-4xl lg:text-4xl font-medium text-white mb-2 tracking-tight leading-none">
        {number}
      </p>
      <p className="text-[#E9D4FF] text-[10px] md:text-xs lg:text-xs font-normal">
        {description}
      </p>
    </div>
  );
};

export default function WhyChooseUsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      const animateTexts = containerRef.current?.querySelectorAll(".animate-text");
      if (animateTexts && animateTexts.length > 0) {
        tl.from(animateTexts, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        });
      }

      const featureItems = containerRef.current?.querySelectorAll(".feature-item");
      if (featureItems && featureItems.length > 0) {
        tl.from(
          featureItems,
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.2"
        );
      }

      if (rightCardRef.current) {
        tl.from(
          rightCardRef.current,
          {
            x: 40,
            y: 40,
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-6 md:py-12 lg:pb-28 lg:pt-0 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="md:hidden">
          <div ref={leftColRef} className="mb-6">
            <h2 className="animate-text text-xl font-bold text-[#35063E] tracking-tight mb-2 !leading-[1.2]">
              Why Leading Enterprises Choose StaffLink
            </h2>
            <p className="animate-text text-xs text-[#4A5565] leading-relaxed">
              Join Fortune 500 companies and fast-growing startups who trust
              Stafflink.
            </p>
          </div>

          <div ref={rightCardRef} className="mb-6">
            <div className="bg-gradient-to-br from-[#240A35] to-[#35063E] rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4A1D6E] rounded-full blur-[60px] opacity-30" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-white" strokeWidth={1.5} />
                  <h3 className="text-base font-medium text-white">
                    Success Metrics
                  </h3>
                </div>
                <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar snap-x snap-mandatory -mx-1 px-1">
                  <StatItem
                    number="75%"
                    description="Faster time-to-market"
                    isMobile={true}
                  />
                  <StatItem
                    number="60%"
                    description="Cost reduction"
                    isMobile={true}
                  />
                  <StatItem
                    number="150+"
                    description="Talents hired"
                    isMobile={true}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FeatureItem
              title="Top 3% Talent"
              description="Rigorous 5-stage vetting"
            />
            <FeatureItem
              title="Fast Hiring"
              description="48hr match, 7 days start"
            />
            <FeatureItem
              title="Risk-Free Trial"
              description="2-week guarantee"
            />
            <FeatureItem
              title="Full Compliance"
              description="Global legal coverage"
            />
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div ref={leftColRef} className="flex flex-col pt-2 lg:pr-8">
            <h2 className="animate-text text-2xl lg:text-4xl font-bold text-[#35063E] tracking-tight mb-4 !leading-[1.5]">
              Why Leading Enterprises Choose StaffLink
            </h2>
            <p className="animate-text text-sm lg:text-base text-[#4A5565] leading-relaxed mb-8 max-w-lg">
              Join Fortune 500 companies and fast-growing startups who trust
              Stafflink to build their distributed teams.
            </p>

            <div className="space-y-5">
              <FeatureItem
                title="Top 3% Talent Only"
                description="Every candidate goes through our rigorous 5-stage vetting process."
              />
              <FeatureItem
                title="Fast Time-to-Hire"
                description="Get matched with qualified candidates in 48 hours, start in under 7 days."
              />
              <FeatureItem
                title="Risk-Free Trial Period"
                description="2-week trial period with free replacement guarantee if not satisfied."
              />
              <FeatureItem
                title="Full Compliance Coverage"
                description="We handle all legal, payroll, tax, and benefits compliance globally."
              />
            </div>
          </div>

          <div ref={rightCardRef} className="lg:mt-0 h-full">
            <div className="bg-[#240A35] rounded-[32px] p-10 lg:p-12 text-white shadow-2xl shadow-[#240A35]/30 relative overflow-hidden h-full min-h-[500px] flex flex-col justify-center">
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-[#4A1D6E] rounded-full blur-[90px] opacity-40 pointer-events-none" />

              <div className="relative z-10">
                <div className="mb-10">
                  <div className="w-10 h-10 mb-4 text-white">
                    <Sparkles className="w-full h-full" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-medium tracking-tight">
                    Enterprise Success Story
                  </h3>
                </div>

                <div className="space-y-6">
                  <StatItem number="75%" description="Faster time-to-market" />
                  <StatItem
                    number="60%"
                    description="Cost reduction vs local hiring"
                  />
                  <div className="w-full h-px bg-white/10 my-8" />
                  <StatItem
                    number="150+"
                    description="Talents hired in 6 months"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
