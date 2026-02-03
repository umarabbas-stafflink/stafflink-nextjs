"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, CheckCircle, TrendingUp, Zap } from "lucide-react";
import SmartToolsSectionMobile from "./SmartToolsSectionMobile";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface TimeOffRowProps {
  initials: string;
  name: string;
  date: string;
}

const TimeOffRow = ({ initials, name, date }: TimeOffRowProps) => (
  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group cursor-default border border-gray-100">
    <div className="flex items-center gap-3">
      <div className="min-w-5 min-h-5 md:w-9 md:h-9 rounded-full bg-gray-200 text-gray-700 text-[10px] md:text-sm flex items-center justify-center shadow-sm">
        {initials}
      </div>
      <div>
        <p className="text-xs md:text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
          {name}
        </p>
        <p className="text-[10px] text-gray-500 font-medium hidden md:block">{date}</p>
      </div>
    </div>
    <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-transparent group-hover:text-green-500 group-hover:border-green-500 transition-all">
      <CheckCircle className="w-4 h-4" />
    </div>
  </div>
);

interface CandidateRowProps {
  name: string;
  role: string;
  status: string;
  statusStyles: string;
  image: string;
}

const CandidateRow = ({
  name,
  role,
  status,
  statusStyles,
  image,
}: CandidateRowProps) => (
  <div className="flex items-center justify-between p-3 bg-[#1A1A1A] rounded-2xl border border-white/5 group hover:border-white/10 hover:bg-[#222] transition-all duration-300 max-w-full">
    <div className="flex items-center gap-3 min-w-0 flex-1">
      <div className="w-8 h-8 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-white/10 shrink-0 relative aspect-square">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 32px, 48px"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-white font-medium text-xs md:text-base group-hover:text-purple-300 transition-colors truncate">
          {name}
        </h4>
        <p className="text-gray-500 text-[10px] md:text-sm truncate">{role}</p>
      </div>
    </div>
    <span
      className={`text-[8px] md:text-xs px-2 py-1 rounded-lg font-medium tracking-wide shrink-0 ${statusStyles}`}
    >
      {status}
    </span>
  </div>
);

const SmartToolsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const listTlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const leftCard = leftCardRef.current;
      if (!container || !leftCard) return;

      gsap.from(".gsap-header", {
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: leftCard,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(leftCard, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          ".left-card-header",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .from(
          ".left-card-stat",
          {
            scale: 0.8,
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.4"
        )
        .from(
          ".left-card-list-item",
          {
            x: -20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .from(
          ".left-card-holiday",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .from(
          ".left-card-workforce-img",
          {
            scale: 0,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "back.out(2)",
          },
          "-=0.4"
        );

      gsap.from(rightCardRef.current, {
        scrollTrigger: {
          trigger: container,
          start: "top 70%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
      });

      listTlRef.current?.kill();

      const list = container.querySelector(".talent-list");
      if (list) {
        listTlRef.current = gsap.timeline({
          repeat: -1,
          defaults: { ease: "linear" },
        });

        const items = list.querySelectorAll(":scope > *");
        const itemHeight = (items[0] as HTMLElement)?.getBoundingClientRect().height ?? 80;
        const visibleCount = 5;
        const travel = itemHeight * visibleCount;

        listTlRef.current.to(list, {
          y: -travel,
          duration: 12,
        });
      }

      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  return (
    <>
      <SmartToolsSectionMobile />

      <section
        ref={containerRef}
        className="bg-white py-12 md:py-16 lg:py-28 lg:pt-0 overflow-hidden hidden md:block"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 gsap-header">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100">
              <span className="text-sm font-semibold text-blue-600">
                World-Class Infrastructure
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-medium text-gray-900 mb-6 tracking-tight">
              Smart tools to manage <br /> remote teams
            </h2>
            <p className="text-sm md:text-base lg:text-base text-gray-500 max-w-2xl mx-auto">
              Manage your global team with one simple, intuitive platform —
              designed to keep work flowing, not slowing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            <div className="bg-[#EFF6FF] rounded-[32px] p-6 md:p-8">
              <div
                ref={leftCardRef}
                className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col h-full"
              >
                <div className="left-card-header bg-gray-50 border border-gray-100 rounded-2xl p-5 mb-4 flex items-start gap-4">
                  <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg lg:text-lg text-gray-900 font-medium">
                      Morning, Maria!
                    </h4>
                    <p className="text-xs text-gray-500">
                      We hope you have a great day
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <div className="left-card-stat col-span-1 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-[11px] uppercase text-gray-500 mb-2">
                      Total payroll
                    </p>
                    <p className="text-2xl md:text-3xl lg:text-3xl text-gray-900 tracking-tight">
                      $17,600
                    </p>
                    <p className="text-xs text-green-600 mt-2 flex items-center font-medium">
                      <TrendingUp className="w-3 h-3 mr-1" /> Due Apr 15
                    </p>
                  </div>
                  <div className="left-card-stat col-span-1 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-[11px] uppercase text-gray-500 mb-2">
                      Employees
                    </p>
                    <p className="text-2xl md:text-3xl lg:text-3xl text-gray-900 tracking-tight">12</p>
                    <p className="text-xs text-gray-600 mt-2 font-medium">
                      Active
                    </p>
                  </div>
                  <div className="left-card-stat col-span-1 bg-gray-50 rounded-2xl p-4 border border-gray-100 hidden sm:block">
                    <p className="text-[11px] uppercase text-gray-500 mb-2">
                      Benefits
                    </p>
                    <p className="text-2xl md:text-3xl lg:text-3xl text-gray-900 tracking-tight">$200</p>
                    <p className="text-xs text-gray-600 mt-2 font-medium">
                      Healthcare
                    </p>
                  </div>
                </div>

                <div className="space-y-4 flex-grow">
                  <div>
                    <h5 className="text-sm md:text-base lg:text-base text-gray-900 mb-2">
                      Time-off requests
                    </h5>
                    <div className="space-y-3">
                      <div className="left-card-list-item">
                        <TimeOffRow
                          initials="VI"
                          name="Valentina Isabella"
                          date="Oct 25, 2024 - Dec 25, 2024 (2 months) • 3 days notice period"
                        />
                      </div>
                      <div className="left-card-list-item">
                        <TimeOffRow
                          initials="HA"
                          name="Hassan Ali"
                          date="Oct 14, 2024 (1 month) • 3 days notice period"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h5 className="text-xs md:text-sm lg:text-sm text-gray-900">
                        Upcoming public holidays
                      </h5>
                      <button className="text-xs text-blue-600 hover:text-blue-700">
                        View all
                      </button>
                    </div>
                    <div className="left-card-holiday bg-gray-50 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-gray-100">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-900">
                            Pakistan Independence Day
                          </p>
                          <p className="text-xs text-gray-500">
                            Oct 14, 2024 • Pakistan
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center -space-x-2 shrink-0">
                        <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white" />
                        <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white" />
                        <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-white" />
                        <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center">
                          <span className="text-[10px] text-gray-700 font-medium">
                            +3
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                      <h5 className="text-xs md:text-sm lg:text-sm text-gray-900">
                        Your workforce (12)
                      </h5>
                      <button className="text-xs text-blue-600 hover:text-blue-700">
                        View all
                      </button>
                    </div>
                    <div className="flex gap-3">
                      <div className="left-card-workforce-img w-10 h-10 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-gray-200 relative">
                        <Image
                          src="/images/hero/talent/adam.png"
                          alt="Team member"
                          fill
                          className="object-cover object-[center_30%]"
                        />
                      </div>
                      <div className="left-card-workforce-img w-10 h-10 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-gray-200 relative">
                        <Image
                          src="/images/hero/talent/micheal.png"
                          alt="Team member"
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="left-card-workforce-img w-10 h-10 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-gray-200 relative">
                        <Image
                          src="/images/hero/talent/emily.png"
                          alt="Team member"
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="left-card-workforce-img w-10 h-10 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-gray-200 relative">
                        <Image
                          src="/images/hero/talent/david.png"
                          alt="Team member"
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={rightCardRef}
              className="bg-[#111111] rounded-[32px] p-6 md:p-8 shadow-2xl flex flex-col justify-between h-full min-h-[600px] relative overflow-hidden group"
            >
              <div className="w-full relative z-10 mb-8">
                <div className="h-[280px] overflow-hidden mask-gradient-b">
                  <div className="talent-list flex flex-col gap-3">
                    <CandidateRow
                      name="Sarah Chen"
                      role="React Developer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/emily.png"
                    />
                    <CandidateRow
                      name="Alex Kumar"
                      role="UI/UX Designer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/micheal.png"
                    />
                    <CandidateRow
                      name="Mike Johnson"
                      role="Marketing Lead"
                      status="Hiring"
                      statusStyles="bg-green-900/20 text-green-600 border border-green-800/20"
                      image="/images/hero/talent/adam.png"
                    />
                    <CandidateRow
                      name="Emma Wilson"
                      role="Product Manager"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/james.png"
                    />
                    <CandidateRow
                      name="David Lee"
                      role="DevOps Engineer"
                      status="Interviewing"
                      statusStyles="bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      image="/images/hero/talent/david.png"
                    />
                    <CandidateRow
                      name="Sarah Chen"
                      role="React Developer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/emily.png"
                    />
                    <CandidateRow
                      name="Alex Kumar"
                      role="UI/UX Designer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/micheal.png"
                    />
                    <CandidateRow
                      name="Mike Johnson"
                      role="Marketing Lead"
                      status="Hiring"
                      statusStyles="bg-green-900/20 text-green-600 border border-green-800/20"
                      image="/images/hero/talent/adam.png"
                    />
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <div
                  className="rounded-2xl p-6 relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(89, 22, 139, 0.4), rgba(134, 16, 67, 0.4))",
                    border: "1px solid rgba(173, 70, 255, 0.3)",
                  }}
                >
                  <div className="absolute top-4 right-4 w-20 h-20 bg-purple-500 blur-[50px] opacity-40 rounded-full pointer-events-none" />

                  <div className="flex justify-between items-start mb-8 relative">
                    <span
                      className="text-sm uppercase font-medium"
                      style={{ color: "#99A1AF" }}
                    >
                      Payment Details
                    </span>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm"
                      style={{ backgroundColor: "rgba(173, 70, 255, 0.3)" }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: "#AD46FF" }}
                      />
                    </div>
                  </div>

                  <div
                    className="mb-8 rounded-xl p-4"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
                  >
                    <p
                      className="text-sm mb-1 font-medium"
                      style={{ color: "#99A1AF" }}
                    >
                      Total Amount
                    </p>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl text-white tracking-tight">$8,500</h3>
                    <p className="text-sm mt-1" style={{ color: "#99A1AF" }}>
                      Monthly payment
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <div
                      className="flex-1 rounded-xl p-3"
                      style={{
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        border: "1px solid rgba(173, 70, 255, 0.3)",
                      }}
                    >
                      <p
                        className="text-xs uppercase mb-1"
                        style={{ color: "#99A1AF" }}
                      >
                        Employees
                      </p>
                      <p className="text-base text-white">2 Hired</p>
                    </div>
                    <div
                      className="flex-1 rounded-xl p-3"
                      style={{
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        border: "1px solid rgba(173, 70, 255, 0.3)",
                      }}
                    >
                      <p
                        className="text-xs uppercase mb-1"
                        style={{ color: "#99A1AF" }}
                      >
                        Duration
                      </p>
                      <p className="text-base text-white">6 Months</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SmartToolsSection;
