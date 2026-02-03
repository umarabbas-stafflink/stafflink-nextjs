"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Users, TrendingUp, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: "Alison",
    hours: "128h",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Jawad",
    hours: "96h",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Sarah",
    hours: "72h",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
  },
];

const features = [
  {
    icon: Clock,
    title: "Time tracking",
    description: "Monitor working hours across all time zones with automated timesheets",
  },
  {
    icon: Users,
    title: "Team management",
    description: "Manage your entire remote team from a single dashboard",
  },
  {
    icon: TrendingUp,
    title: "Performance insights",
    description: "Track productivity and get actionable insights on team performance",
  },
];

export default function RemoteManagementSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      gsap.set(containerRef.current, { autoAlpha: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".gsap-right-outline", { x: 100, autoAlpha: 0, duration: 1, ease: "power3.out" });
      tl.from(cardRef.current, { y: 60, autoAlpha: 0, scale: 0.95, duration: 0.9, ease: "back.out(1.4)" }, "-=0.6");
      tl.from(".gsap-card-element", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, "-=0.4");
      tl.from(".gsap-feature-item", { x: 30, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, "-=0.6");
      tl.from(".gsap-mobile-content", { y: 30, opacity: 0, duration: 0.8 }, 0);

      // Mouse tilt (desktop only)
      const card = cardRef.current;
      if (card && typeof window !== "undefined" && window.innerWidth > 1024) {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const cx = rect.width / 2;
          const cy = rect.height / 2;
          const rotateX = ((y - cy) / cy) * -4;
          const rotateY = ((x - cx) / cx) * 4;
          gsap.to(card, { rotateX, rotateY, duration: 0.3, transformPerspective: 1000 });
        };
        const handleMouseLeave = () => {
          gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
        };
        card.addEventListener("mousemove", handleMouseMove);
        card.addEventListener("mouseleave", handleMouseLeave);
        return () => {
          card.removeEventListener("mousemove", handleMouseMove);
          card.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative py-12 md:py-16 lg:py-28 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Mobile */}
        <div className="lg:hidden gsap-mobile-content">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              Manage Remote <span className="text-[#213781]">Teams</span>
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-6 snap-x">
            {features.map((f, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`shrink-0 snap-center px-5 py-2.5 rounded-full border text-sm font-semibold transition-all ${
                  activeTab === i
                    ? "bg-[#213781] text-white border-[#213781] shadow-lg shadow-blue-900/20"
                    : "bg-gray-50 text-gray-500 border-gray-100"
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>

          <div className="relative bg-white rounded-[2.5rem] p-6 shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Live Activity</h3>
                <p className="text-[11px] text-gray-500">{features[activeTab].description}</p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Active</span>
                <span className="text-2xl font-black text-[#213781]">24</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Hours</span>
                <span className="text-2xl font-black text-[#213781]">186</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {teamMembers.map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/50 border border-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <img src={m.img} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                    <span className="font-bold text-sm text-gray-800">{m.name}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-400">{m.hours}</span>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2">
              View All <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex flex-row items-center justify-center">
          <div className="relative w-full lg:w-[56%] z-20 flex justify-center lg:justify-end [perspective:1000px]">
            <div
              ref={cardRef}
              className="relative w-full rounded-[29px] p-6 md:p-8 lg:p-10 border border-white/50 [transform-style:preserve-3d] will-change-transform"
              style={{
                background:
                  "linear-gradient(0deg, rgba(0, 0, 0, 0.10) 0%, rgba(0, 0, 0, 0.10) 100%), #FFF",
                boxShadow:
                  "0 24.2px 30.25px -6.05px rgba(0, 0, 0, 0.10), 0 9.68px 12.1px -7.26px rgba(0, 0, 0, 0.10)",
              }}
            >
              <div className="gsap-card-element mb-8">
                <h3 className="text-2xl md:text-3xl lg:text-3xl font-bold text-gray-900 mb-2">
                  Time & Attendance
                </h3>
                <p className="text-gray-600 text-sm md:text-base lg:text-lg">
                  Track your global team&apos;s working hours
                </p>
              </div>

              <div className="gsap-card-element grid grid-cols-2 gap-5 mb-8">
                <div className="rounded-2xl bg-gray-50 p-5 border border-gray-200">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Active now</p>
                  <p className="text-4xl font-bold text-[#213781]">24</p>
                </div>
                <div className="rounded-2xl bg-gray-50 p-5 border border-gray-200">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Hours today</p>
                  <p className="text-4xl font-bold text-[#213781]">186</p>
                </div>
              </div>

              <div className="gsap-card-element space-y-3">
                {teamMembers.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between rounded-[20px] bg-white px-5 py-3.5 shadow-sm md:h-[77px] transition-transform duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={m.img}
                        alt={m.name}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-50"
                      />
                      <span className="text-xl text-[#111827]">{m.name}</span>
                    </div>
                    <span className="text-[#6B7280] text-xl">{m.hours}</span>
                  </div>
                ))}
              </div>
              <div className="absolute -z-10 -left-10 -bottom-10 w-48 h-48 bg-[#213781]/10 blur-[60px] rounded-full pointer-events-none" />
            </div>
          </div>

          <div className="w-full lg:w-[52%] relative z-10 mt-10 lg:mt-0 lg:-ml-32">
            <div className="gsap-right-outline bg-white rounded-[32px] border-[1.5px] border-[#213781] py-10 pr-10 pl-10 lg:py-10 lg:pr-16 lg:pl-40 shadow-sm">
              <h2 className="gsap-heading text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-10">
                Everything you need to manage remote teams
              </h2>
              <ul className="space-y-8">
                {features.map((f) => {
                  const IconComponent = f.icon;
                  return (
                    <li key={f.title} className="gsap-feature-item flex items-start gap-3">
                      <div className="shrink-0 w-12 h-12 rounded-[20px] bg-[#213781] flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl lg:text-xl font-medium text-[#111827] mb-1">
                          {f.title}
                        </h3>
                        <p className="text-[#6B7280] text-xs md:text-sm lg:text-sm leading-relaxed">
                          {f.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
