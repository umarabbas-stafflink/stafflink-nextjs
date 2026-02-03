"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, CheckCircle, TrendingUp, Zap } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface CandidateRowMobileProps {
  name: string;
  role: string;
  status: string;
  statusStyles: string;
  image: string;
}

const CandidateRowMobile = ({
  name,
  role,
  status,
  statusStyles,
  image,
}: CandidateRowMobileProps) => (
  <div className="flex items-center justify-between p-2 bg-[#1A1A1A] rounded-xl border border-white/5">
    <div className="flex items-center gap-2 min-w-0 flex-1">
      <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 shrink-0 relative">
        <Image src={image} alt={name} width={32} height={32} className="object-cover object-top w-full h-full" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-white font-medium text-xs truncate">{name}</h4>
        <p className="text-gray-500 text-[9px] truncate">{role}</p>
      </div>
    </div>
    <span
      className={`text-[8px] px-1.5 py-0.5 rounded-md font-medium shrink-0 ${statusStyles}`}
    >
      {status}
    </span>
  </div>
);

const SmartToolsSectionMobile = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const listTlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      gsap.from(".gsap-mobile-header", {
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.from(".gsap-mobile-card", {
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      listTlRef.current?.kill();

      const list = container.querySelector(".talent-list-mobile");
      if (list) {
        listTlRef.current = gsap.timeline({
          repeat: -1,
          defaults: { ease: "linear" },
        });

        const items = list.querySelectorAll(":scope > *");
        const itemHeight = (items[0] as HTMLElement)?.getBoundingClientRect().height ?? 60;
        const visibleCount = 3;
        const travel = itemHeight * visibleCount;

        listTlRef.current.to(list, {
          y: -travel,
          duration: 10,
        });
      }

      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="bg-white py-8 overflow-hidden md:hidden"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 gsap-mobile-header">
          <div className="inline-flex items-center justify-center px-3 py-1 mb-4 rounded-full bg-blue-50 border border-blue-100">
            <span className="text-xs font-semibold text-blue-600">
              World-Class Infrastructure
            </span>
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-3 tracking-tight">
            Smart tools to manage remote teams
          </h2>
          <p className="text-xs text-gray-500">
            Manage your global team with one simple, intuitive platform.
          </p>
        </div>

        <div className="flex gap-2 mb-4 bg-gray-100 rounded-2xl p-1">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "dashboard"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("talent")}
            className={`flex-1 py-2 px-4 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "talent"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600"
            }`}
          >
            Talent Pool
          </button>
        </div>

        {activeTab === "dashboard" && (
          <div className="gsap-mobile-card space-y-4">
            <div className="bg-[#EFF6FF] rounded-2xl p-4">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">
                      Morning, Maria!
                    </h4>
                    <p className="text-[10px] text-gray-500">
                      Have a great day
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <p className="text-[9px] uppercase text-gray-500 mb-1">
                      Payroll
                    </p>
                    <p className="text-lg text-gray-900 font-semibold">
                      $17.6k
                    </p>
                    <p className="text-[9px] text-green-600 flex items-center">
                      <TrendingUp className="w-2 h-2 mr-0.5" /> Apr 15
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <p className="text-[9px] uppercase text-gray-500 mb-1">
                      Team
                    </p>
                    <p className="text-lg text-gray-900 font-semibold">12</p>
                    <p className="text-[9px] text-gray-600">Active</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <p className="text-[9px] uppercase text-gray-500 mb-1">
                      Benefits
                    </p>
                    <p className="text-lg text-gray-900 font-semibold">$200</p>
                    <p className="text-[9px] text-gray-600">Health</p>
                  </div>
                </div>

                <div className="mb-3">
                  <h5 className="text-xs text-gray-900 mb-2 font-medium">
                    Time-off
                  </h5>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg border border-gray-100 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-300 text-[9px] flex items-center justify-center text-gray-700">
                          VI
                        </div>
                        <div>
                          <p className="text-xs text-gray-900 font-medium">
                            Valentina I.
                          </p>
                          <p className="text-[9px] text-gray-500">Oct 25-27</p>
                        </div>
                      </div>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs text-gray-900 font-medium">
                      Holidays
                    </h5>
                    <button className="text-[9px] text-blue-600">View</button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 flex items-center gap-2 border border-gray-100">
                    <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-900 truncate">
                        Pakistan Independence Day
                      </p>
                      <p className="text-[9px] text-gray-500">Oct 14, 2024</p>
                    </div>
                    <div className="flex -space-x-1.5 shrink-0">
                      <div className="w-5 h-5 rounded-full bg-gray-400 border border-white" />
                      <div className="w-5 h-5 rounded-full bg-gray-500 border border-white" />
                      <div className="w-5 h-5 rounded-full bg-gray-600 border border-white flex items-center justify-center">
                        <span className="text-[8px] text-gray-700 font-medium">
                          +3
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs text-gray-900 font-medium">
                      Workforce (12)
                    </h5>
                    <button className="text-[9px] text-blue-600">View</button>
                  </div>
                  <div className="flex gap-2">
                    {[
                      "/images/hero/talent/adam.png",
                      "/images/hero/talent/micheal.png",
                      "/images/hero/talent/emily.png",
                      "/images/hero/talent/david.png",
                    ].map((img, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-lg overflow-hidden border border-gray-200 relative"
                      >
                        <Image
                          src={img}
                          alt="Team"
                          width={32}
                          height={32}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "talent" && (
          <div className="gsap-mobile-card">
            <div className="bg-[#111111] rounded-2xl p-4 shadow-xl">
              <div className="w-full mb-4">
                <div className="h-[200px] overflow-hidden mask-gradient-b">
                  <div className="talent-list-mobile flex flex-col gap-2">
                    <CandidateRowMobile
                      name="Sarah Chen"
                      role="React Developer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/emily.png"
                    />
                    <CandidateRowMobile
                      name="Alex Kumar"
                      role="UI/UX Designer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/micheal.png"
                    />
                    <CandidateRowMobile
                      name="Mike Johnson"
                      role="Marketing Lead"
                      status="Hiring"
                      statusStyles="bg-green-900/20 text-green-600 border border-green-800/20"
                      image="/images/hero/talent/adam.png"
                    />
                    <CandidateRowMobile
                      name="Sarah Chen"
                      role="React Developer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/emily.png"
                    />
                    <CandidateRowMobile
                      name="Alex Kumar"
                      role="UI/UX Designer"
                      status="Available"
                      statusStyles="bg-green-500/10 text-green-400 border border-green-500/20"
                      image="/images/hero/talent/micheal.png"
                    />
                    <CandidateRowMobile
                      name="Mike Johnson"
                      role="Marketing Lead"
                      status="Hiring"
                      statusStyles="bg-green-900/20 text-green-600 border border-green-800/20"
                      image="/images/hero/talent/adam.png"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SmartToolsSectionMobile;
