"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  User,
  CheckCircle,
  Target,
  Code2,
  Palette,
  Megaphone,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface TalentCardProps {
  icon: typeof Target;
  name: string;
  role: string;
  previous: string;
  delayClass: string;
}

const TalentCard = ({
  icon: Icon,
  name,
  role,
  previous,
  delayClass,
}: TalentCardProps) => (
  <div
    className={`talent-card ${delayClass} bg-white rounded-xl md:rounded-2xl p-3 md:p-4 flex items-start gap-2 md:gap-3 relative overflow-hidden shadow-sm`}
  >
    <div className="relative z-10 flex-shrink-0">
      <div className="w-8 h-8 md:w-10 md:h-10 bg-[#F3E8FF] rounded-full flex items-center justify-center">
        <Icon className="w-4 h-4 md:w-5 md:h-5 text-[#35063E]" strokeWidth={2} />
      </div>
    </div>
    <div className="relative z-10 flex-1 min-w-0">
      <h5 className="text-[#111827] font-medium text-[13px] md:text-[15px] leading-tight mb-0.5">
        {name}
      </h5>
      <div className="flex items-center gap-1 mb-1 md:mb-1.5">
        <CheckCircle
          className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#00A63E] fill-[#00A63E]"
          stroke="white"
          strokeWidth={3}
        />
        <span className="text-[#00A63E] text-[10px] md:text-[11px] tracking-tight">
          Verified Expert
        </span>
      </div>
      <p className="text-[#374151] text-[12px] md:text-[13px] font-medium leading-snug">
        {role}
      </p>
      <p className="text-[#6B7280] text-[10px] md:text-[11px] mt-0.5">
        Previously at <span className="text-[#4B5563]">{previous}</span>
      </p>
    </div>
  </div>
);

export default function EnterpriseHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });
      gsap.set(".hero-fade", { y: 20, opacity: 0 });
      gsap.set(".right-panel", { scale: 0.95, opacity: 0 });
      gsap.set(".connector-line", { height: 0 });
      gsap.set(".user-avatar", { scale: 0, opacity: 0 });
      gsap.set(".managed-badge", { opacity: 0, y: -5 });
      gsap.set(".talent-card", { y: 15, opacity: 0 });

      tl.to(".hero-fade", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      })
        .to(
          ".right-panel",
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.4"
        )
        .to(
          ".user-avatar",
          { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
          "-=0.4"
        )
        .to(".connector-line.top", { height: "0.75rem", duration: 0.2 }, "-=0.1")
        .to(".managed-badge", { opacity: 1, y: 0, duration: 0.3 }, "<")
        .to(".connector-line.bottom", { height: "2.5rem", duration: 0.3 }, ">")
        .to(
          ".talent-card",
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.1"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[600px] md:min-h-screen lg:min-h-[750px] flex items-center justify-center overflow-hidden py-8 md:py-12 lg:py-0"
      style={{
        background:
          "linear-gradient(135deg, #35063E 0%, #150830 50%, #0A0A44 100%)",
      }}
    >
      <div className="absolute top-0 left-0 w-[500px] h-[300px] bg-[#6A7282] rounded-full blur-[120px] opacity-20 mix-blend-screen pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-8 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-4 md:pt-10 lg:pt-0">
            <div className="hero-fade inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white/90 text-[11px] md:text-[13px] font-medium mb-4 md:mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:w-[14px] md:h-[14px]"
              >
                <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                <path d="M9 22v-4h6v4" />
                <path d="M8 6h.01" />
                <path d="M16 6h.01" />
                <path d="M12 6h.01" />
                <path d="M12 10h.01" />
                <path d="M12 14h.01" />
                <path d="M16 10h.01" />
                <path d="M16 14h.01" />
                <path d="M8 10h.01" />
                <path d="M8 14h.01" />
              </svg>
              <span className="hidden sm:inline">Enterprise Team Solutions</span>
              <span className="sm:hidden">Enterprise</span>
            </div>

            <h1 className="hero-fade text-xl md:text-2xl lg:text-[60px] font-bold text-white tracking-tight leading-[1.2] md:leading-[1.1] mb-4 md:mb-6">
              Hire a World-Class Team, Tailored to
              <br className="hidden lg:block" /> Your Needs
            </h1>

            <p className="hero-fade text-xs md:text-sm lg:text-base text-[#F3E8FF] mb-6 md:mb-8 max-w-xl font-light leading-relaxed">
              Work with the top 3% of talent to achieve your business goals.
              Leading companies and startups turn to Stafflink to build
              high-performing teams.
            </p>

            <button
              onClick={() => router.push("/schedule-demo")}
              className="hero-fade group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-4 bg-white text-[#35063E] text-xs md:text-sm lg:text-base font-medium rounded-full transition-all duration-300 hover:bg-gray-50 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
            >
              <span>Hire a Team Today</span>
              <ArrowRight
                className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2.5}
              />
            </button>
          </div>

          <div className="flex justify-center lg:justify-end mt-4 md:mt-8 lg:mt-0">
            <div className="right-panel relative w-full max-w-[580px] backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-[32px] p-4 md:p-6 lg:p-8 shadow-2xl">
              <div className="flex flex-col items-center mb-0 relative z-20">
                <div className="user-avatar w-[56px] h-[56px] md:w-[72px] md:h-[72px] bg-[#F3E8FF] rounded-full flex items-center justify-center border-[4px] md:border-[5px] border-[#251b45] shadow-lg relative z-10">
                  <User
                    className="w-6 h-6 md:w-8 md:h-8 text-[#191919]"
                    strokeWidth={2}
                  />
                </div>
                <div className="connector-line top w-[2px] bg-[#3D3466]" />
                <div className="managed-badge px-2.5 py-0.5 md:px-3 md:py-1 bg-[#1e153a] rounded-full border border-white/10 text-white text-[10px] md:text-[11px] font-medium tracking-wide shadow-lg z-10">
                  Managed by You
                </div>
                <div className="connector-line bottom w-[2px] bg-[#3D3466] absolute top-full left-1/2 -translate-x-1/2 -mt-4 -z-0" />
              </div>

              <div className="md:grid md:grid-cols-2 md:gap-4 mt-6 md:mt-8">
                <div className="md:hidden flex overflow-x-auto gap-3 pb-2 no-scrollbar snap-x snap-mandatory -mx-4 px-4">
                  <div className="flex-shrink-0 w-[280px] snap-center">
                    <TalentCard
                      delayClass="card-1"
                      icon={Target}
                      name="Sarah Johnson"
                      role="Product Manager"
                      previous="Google"
                    />
                  </div>
                  <div className="flex-shrink-0 w-[280px] snap-center">
                    <TalentCard
                      delayClass="card-2"
                      icon={Code2}
                      name="Alex Chen"
                      role="Full-Stack Developer"
                      previous="Microsoft"
                    />
                  </div>
                  <div className="flex-shrink-0 w-[280px] snap-center">
                    <TalentCard
                      delayClass="card-3"
                      icon={Palette}
                      name="Maria Garcia"
                      role="UX/UI Designer"
                      previous="Apple"
                    />
                  </div>
                  <div className="flex-shrink-0 w-[280px] snap-center">
                    <TalentCard
                      delayClass="card-4"
                      icon={Megaphone}
                      name="David Park"
                      role="Marketing Lead"
                      previous="Meta"
                    />
                  </div>
                </div>

                <div className="hidden md:contents">
                  <TalentCard
                    delayClass="card-1"
                    icon={Target}
                    name="Sarah Johnson"
                    role="Product Manager"
                    previous="Google"
                  />
                  <TalentCard
                    delayClass="card-2"
                    icon={Code2}
                    name="Alex Chen"
                    role="Full-Stack Developer"
                    previous="Microsoft"
                  />
                  <TalentCard
                    delayClass="card-3"
                    icon={Palette}
                    name="Maria Garcia"
                    role="UX/UI Designer"
                    previous="Apple"
                  />
                  <TalentCard
                    delayClass="card-4"
                    icon={Megaphone}
                    name="David Park"
                    role="Marketing Lead"
                    previous="Meta"
                  />
                </div>
              </div>

              <div className="hero-fade text-center mt-4 md:mt-6">
                <p className="text-white/50 text-[10px] md:text-xs font-medium tracking-wide">
                  Assemble your team from 10,000+ Vetted Talent
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
