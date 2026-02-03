"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Clock, Zap, Globe, User } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ColorKey = "green" | "yellow" | "blue";

function CandidateRow({
  name,
  role,
  status,
  color,
}: {
  name: string;
  role: string;
  status: string;
  color: ColorKey;
}) {
  const colors: Record<ColorKey, string> = {
    green: "bg-green-500/10 text-green-400 border-green-500/20",
    yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };
  return (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
          <User className="w-4 h-4 text-gray-400" />
        </div>
        <div>
          <p className="text-xs font-medium text-white">{name}</p>
          <p className="text-[10px] text-gray-500">{role}</p>
        </div>
      </div>
      <span className={`text-[10px] px-2 py-1 rounded-md border ${colors[color] ?? colors.green}`}>
        {status}
      </span>
    </div>
  );
}

export default function StafflinkAdvantagesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const listTlRef = useRef<gsap.core.Timeline | null>(null);

  const handleExplorePlatform = () => {
    router.push("/contact-us");
  };

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      gsap.set(container.querySelectorAll(".gsap-header-text"), { opacity: 1, y: 0 });
      gsap.set(container.querySelectorAll(".bento-card"), { opacity: 1, y: 0 });

      listTlRef.current?.kill();

      // 1) Header Animation
      gsap.from(container.querySelectorAll(".gsap-header-text"), {
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "top 30%",
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
        },
        y: 50,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out",
      });

      // 2) Desktop Bento Grid Animation
      gsap.from(container.querySelectorAll(".bento-card"), {
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          end: "bottom 40%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
      });

      // 3) Talent List Animation (Desktop)
      const list = container.querySelector(".talent-list");
      if (list) {
        listTlRef.current = gsap.timeline({ repeat: -1, defaults: { ease: "linear" } });
        const items = list.querySelectorAll(":scope > *");
        const itemHeight = (items[0] as HTMLElement)?.getBoundingClientRect().height ?? 48;
        listTlRef.current.to(list, { y: -(itemHeight * 5), duration: 10 });
      }

      // 4) Timer Ring (Spinning circle)
      const ring = container.querySelector(".timer-ring");
      if (ring) {
        gsap.to(ring, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "linear",
          transformOrigin: "center center",
        });
      }

      // 5) Mobile Ticker Animation
      const mobileList = container.querySelector(".talent-list-mobile");
      if (mobileList) {
        gsap.to(mobileList, {
          y: "-50%",
          duration: 15,
          repeat: -1,
          ease: "linear",
        });
      }

      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-[#050505] py-10 lg:py-28 text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute -right-1/4 top-0 h-full w-3/4 opacity-30"
          viewBox="0 0 600 800"
          fill="none"
          preserveAspectRatio="xMinYMin slice"
        >
          <path
            d="M600 0H300C300 0 100 200 100 400C100 600 300 800 300 800H600V0Z"
            fill="url(#gradient-wave)"
          />
          <defs>
            <linearGradient
              id="gradient-wave"
              x1="100"
              y1="0"
              x2="600"
              y2="800"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4A1D6E" />
              <stop offset="50%" stopColor="#213781" />
              <stop offset="100%" stopColor="#1a1a2e" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#4A1D6E]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#213781]/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start mb-16 gap-4 md:gap-8">
          <div className="gsap-header-text max-w-2xl">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-2">
              The Stafflink
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Advantage
            </h2>
          </div>
          <div className="gsap-header-text max-w-lg">
            <p className="text-gray-400 text-sm md:text-lg leading-relaxed">
              Hiring top talent isn&apos;t just about finding resumes—it&apos;s about vetting skills,
              cultural fit, and availability. We handle the heavy lifting so you don&apos;t have to.
            </p>
          </div>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* CARD 1: VIDEO */}
          <div className="bento-card group relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl hover:border-white/20 transition-all duration-700 hover:shadow-[0_0_50px_-12px_rgba(30,58,138,0.5)] min-h-[400px]">
            <div className="absolute inset-0 w-full h-full z-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out"
              >
                <source src="/videos/flags-video.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute bottom-0 left-0 p-8 z-10 w-full transform group-hover:-translate-y-2 transition-transform duration-700 ease-out">
              <h3 className="text-5xl text-white mb-2">50K+</h3>
              <p className="text-xl text-white font-medium mb-1">vetted professionals</p>
              <p className="text-sm text-white">worldwide ready to join your team</p>
            </div>
          </div>

          {/* CARD 2: TALENT MATCHING */}
          <div
            className="bento-card group relative bg-[#111] rounded-[32px] p-8 border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.05)] min-h-[400px]"
            onMouseEnter={() => listTlRef.current?.pause()}
            onMouseLeave={() => listTlRef.current?.play()}
          >
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="absolute top-0 left-0 right-0 h-[180px] overflow-hidden mask-gradient-b">
                <div className="talent-list flex flex-col gap-3">
                  <CandidateRow
                    name="Sarah Chen"
                    role="React Developer"
                    status="Available"
                    color="green"
                  />
                  <CandidateRow
                    name="Alex Kumar"
                    role="UI/UX Designer"
                    status="Available"
                    color="green"
                  />
                  <CandidateRow
                    name="Mike Johnson"
                    role="Marketing Lead"
                    status="Hiring"
                    color="yellow"
                  />
                  <CandidateRow
                    name="Emma Wilson"
                    role="Product Manager"
                    status="Available"
                    color="green"
                  />
                  <CandidateRow
                    name="David Lee"
                    role="DevOps Engineer"
                    status="Interviewing"
                    color="blue"
                  />
                  <CandidateRow
                    name="Sarah Chen"
                    role="React Developer"
                    status="Available"
                    color="green"
                  />
                </div>
              </div>
              <div className="mt-auto pt-6 relative z-20 bg-[#111] group-hover:bg-[#161616] transition-colors duration-500 rounded-t-2xl -mx-2 px-2">
                <h3 className="text-2xl font-medium mb-2 group-hover:text-purple-300 transition-colors duration-500">
                  Talent matching, refined
                </h3>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-500">
                  Our AI-powered platform matches you with the perfect candidates based on skills,
                  experience, and cultural fit.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 3: PRICING */}
          <div className="bento-card group relative bg-[#111] rounded-[32px] p-8 border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(126,34,206,0.15)] min-h-[400px]">
            <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-purple-900/40 blur-[80px] rounded-full pointer-events-none group-hover:bg-purple-800/60 transition-colors duration-700" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 mb-8 transform group-hover:-translate-y-3 transition-transform duration-700 ease-out shadow-2xl">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-purple-300">
                    Payment Details
                  </span>
                  <div className="w-8 h-5 rounded-md bg-purple-500/50" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Total Amount</p>
                  <p className="text-3xl font-bold text-white">$8,500</p>
                </div>
              </div>
              <div className="mt-auto transform group-hover:translate-x-1 transition-transform duration-500">
                <h3 className="text-2xl font-bold mb-2">
                  Simple, transparent{" "}
                  <span className="text-purple-400 group-hover:text-purple-300 transition-colors">
                    pricing
                  </span>
                </h3>
                <p className="text-sm text-gray-400">Pay only for the talent you hire. No hidden fees.</p>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="bento-card group relative bg-[#111] rounded-[32px] p-8 border border-white/10 min-h-[260px]">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-600 to-rose-900 flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-medium mb-3">More than hiring - we support your growth</h3>
            <p className="text-sm text-gray-400">
              A dedicated account manager ensures smooth onboarding and retention strategies.
            </p>
          </div>

          {/* CARD 5 */}
          <div className="bento-card group relative bg-[#111] rounded-[32px] p-8 border border-white/10 min-h-[260px]">
            <div className="flex gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-white/5">
                <Clock className="w-5 h-5 text-rose-400" />
              </div>
              <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-white/5">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-white/5">
                <Globe className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <h3 className="text-xl font-medium mb-3">Full flexibility of hiring</h3>
            <p className="text-sm text-gray-400">
              Multi-timezone support and flexible contract options for your business needs.
            </p>
          </div>

          {/* CARD 6: 48hrs Timer */}
          <div className="bento-card group relative overflow-hidden rounded-[32px] p-8 border border-white/10 min-h-[260px] flex flex-col items-center justify-center text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4c1d6e] to-[#2d3a8c] opacity-80" />
            <div className="relative z-10">
              <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="white"
                    strokeWidth="1"
                    fill="transparent"
                    className="opacity-20"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="white"
                    strokeWidth="3"
                    fill="transparent"
                    strokeDasharray="377"
                    strokeDashoffset="100"
                    className="timer-ring opacity-80"
                  />
                </svg>
                <span className="text-3xl font-bold">48hrs</span>
              </div>
              <p className="text-blue-100/80 text-sm font-medium">average time to hire</p>
            </div>
          </div>
        </div>

        {/* Mobile Bento Grid */}
        <div className="md:hidden flex flex-col gap-5">
          <div className="relative h-[250px] rounded-[2.5rem] overflow-hidden border border-white/10">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            >
              <source src="/videos/flags-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-6 left-6">
              <h3 className="text-4xl font-bold">50K+</h3>
              <p className="text-xs text-blue-300 font-bold uppercase tracking-widest">
                Professionals
              </p>
            </div>
          </div>

          <div className="bg-[#111] rounded-[2.5rem] p-6 border border-white/10 h-[280px] overflow-hidden relative">
            <div className="talent-list-mobile flex flex-col gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center">
                      <User size={12} />
                    </div>
                    <span className="text-[10px] font-medium">Candidate #{i}</span>
                  </div>
                  <span className="text-[9px] text-green-400 bg-green-400/10 px-2 py-1 rounded-md border border-green-400/20">
                    READY
                  </span>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111] to-transparent z-10" />
          </div>

          <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory px-1 pb-4">
            <div className="shrink-0 w-[270px] snap-center bg-[#111] p-6 rounded-[2.2rem] border border-white/10">
              <div className="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4">
                <Shield size={18} className="text-pink-500" />
              </div>
              <h4 className="font-bold mb-1">Growth Support</h4>
              <p className="text-[11px] text-gray-500">
                Dedicated account managers ensuring smooth onboarding.
              </p>
            </div>
            <div className="shrink-0 w-[270px] snap-center bg-[#111] p-6 rounded-[2.2rem] border border-white/10">
              <div className="flex gap-2 mb-4">
                <Clock size={18} className="text-rose-400" />
                <Zap size={18} className="text-purple-400" />
              </div>
              <h4 className="font-bold mb-1">Full Flexibility</h4>
              <p className="text-[11px] text-gray-500">
                Multi-timezone support for your global business needs.
              </p>
            </div>
            <div className="shrink-0 w-[270px] snap-center bg-gradient-to-br from-[#4c1d6e] to-[#213781] p-6 rounded-[2.2rem]">
              <div className="text-3xl font-black mb-1">48 HRS</div>
              <h4 className="font-bold mb-1">Record Speed</h4>
              <p className="text-[11px] text-white/60">From interview to offer in record time.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={handleExplorePlatform}
            className="inline-block px-10 py-4 bg-[#213781] text-white font-medium rounded-full hover:bg-[#2d4aa3] transition-all duration-300 shadow-lg shadow-blue-900/30 hover:scale-105"
          >
            Explore the platform
          </button>
        </div>
      </div>
    </section>
  );
}
