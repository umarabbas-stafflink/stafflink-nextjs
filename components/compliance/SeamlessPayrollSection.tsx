"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  DollarSign,
  FileCheck,
  Zap,
  CheckCircle,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: DollarSign,
    title: "Multi-currency Support",
    description:
      "Automatic currency conversion and international wire transfers",
  },
  {
    icon: FileCheck,
    title: "Tax Compliance",
    description:
      "Automatic tax calculations and filing in every jurisdiction",
  },
  {
    icon: Zap,
    title: "Instant Onboarding",
    description: "Get started in minutes with our guided setup wizard",
  },
];

const recentPayments = [
  { team: "Engineering Team", country: "USA", time: "2m ago", amount: "$142,500" },
  { team: "Design Team", country: "UK", time: "15m ago", amount: "$86,300" },
  { team: "Marketing Team", country: "Canada", time: "1h ago", amount: "$64,200" },
];

const SeamlessPayrollSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".seamless-content", { y: 30, opacity: 0 });
      if (dashboardRef.current) {
        gsap.set(dashboardRef.current, { x: 50, opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.to(".seamless-content", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      }).to(
        dashboardRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0A0F1E 0%, #0D1117 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="seamless-content text-2xl md:text-3xl lg:text-5xl font-semibold text-white mb-12 leading-tight">
              Everything you need for{" "}
              <span style={{ color: "#51a2ff" }}>seamless payroll</span>
            </h2>

            <div className="space-y-6">
              {features.map((feature, idx) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={idx}
                    className="seamless-content flex items-center justify-between p-4 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors duration-300 cursor-pointer group"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(43, 127, 255, 0.05) 0%, rgba(173, 70, 255, 0.05) 100%)",
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(43, 127, 255, 0.2) 0%, rgba(173, 70, 255, 0.2) 100%)",
                        }}
                      >
                        <IconComponent
                          className="w-5 h-5"
                          style={{ color: "#51A2FF" }}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-white mb-0.5">
                          {feature.title}
                        </h3>
                        <p className="text-sm" style={{ color: "#99A1AF" }}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                );
              })}
            </div>
          </div>

          <div ref={dashboardRef} className="relative">
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "linear-gradient(90deg, rgba(43, 127, 255, 0.20) 0%, rgba(173, 70, 255, 0.20) 100%)",
                filter: "blur(40px)",
                opacity: 0.75,
              }}
            />

            <div
              className="relative rounded-3xl p-6 sm:p-8 border border-gray-700/50"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg, rgba(26, 31, 46, 0.95) 0%, rgba(15, 19, 24, 0.95) 100%)",
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">
                  Payroll Overview
                </h3>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: "rgba(5, 223, 114, 0.15)",
                    color: "#05DF72",
                  }}
                >
                  LIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                  className="rounded-2xl p-4"
                  style={{ backgroundColor: "rgba(26, 31, 46, 0.8)" }}
                >
                  <p className="text-xs mb-1" style={{ color: "#99A1AF" }}>
                    Total Processed
                  </p>
                  <p className="text-2xl font-semibold text-white mb-1">
                    $2.4M
                  </p>
                  <p className="text-xs flex items-center gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: "#05DF72" }}
                    />
                    <span style={{ color: "#05DF72" }}>+18% this month</span>
                  </p>
                </div>
                <div
                  className="rounded-2xl p-4"
                  style={{ backgroundColor: "rgba(26, 31, 46, 0.8)" }}
                >
                  <p className="text-xs mb-1" style={{ color: "#99A1AF" }}>
                    Active Employees
                  </p>
                  <p className="text-2xl font-semibold text-white mb-1">847</p>
                  <p className="text-xs flex items-center gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: "#51A2FF" }}
                    />
                    <span style={{ color: "#51A2FF" }}>
                      Across 15+ countries
                    </span>
                  </p>
                </div>
              </div>

              <div>
                <p
                  className="text-xs uppercase tracking-wider mb-4"
                  style={{ color: "#99A1AF" }}
                >
                  Recent Payments
                </p>
                <div className="space-y-3">
                  {recentPayments.map((payment, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(26, 31, 46, 0.6) 0%, rgba(15, 19, 24, 0.6) 100%)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(5, 223, 114, 0.2) 0%, rgba(5, 223, 114, 0.1) 100%)",
                          }}
                        >
                          <CheckCircle
                            className="w-5 h-5"
                            style={{ color: "#05DF72" }}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {payment.team}
                          </p>
                          <p className="text-xs" style={{ color: "#99A1AF" }}>
                            {payment.country} • {payment.time}
                          </p>
                        </div>
                      </div>
                      <span
                        style={{ color: "#05DF72" }}
                        className="text-sm font-medium"
                      >
                        {payment.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 mb-10 md:mb-0">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="seamless-content group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 text-white text-sm md:text-base lg:text-base font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            style={{
              background: "#2B7FFF",
              boxShadow: "0 10px 30px -10px rgba(81, 162, 255, 0.5)",
            }}
          >
            Start Processing Payroll
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SeamlessPayrollSection;
