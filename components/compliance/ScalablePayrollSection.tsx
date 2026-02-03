"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, TrendingUp, Zap } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    text: "Accurate, customizable reports that sync with your accounting system",
  },
  {
    text: "Faster payroll runs with bulk updates and seamless HR integrations",
  },
  {
    text: "Automated statutory payments, error detection, and audit-ready records",
  },
];

const ScalablePayrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      gsap.set(".scalable-content", { y: 30, opacity: 0 });
      gsap.set(dashboardRef.current, { x: -50, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.to(dashboardRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }).to(
        ".scalable-content",
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full py-12 md:py-16 lg:py-28 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #F9FAFB 0%, #EFF6FF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <div ref={dashboardRef} className="relative hidden lg:block">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 overflow-hidden">
              <div className="flex gap-4 mb-6">
                <div className="bg-[#213781] rounded-2xl p-5 flex-1">
                  <p className="text-xs text-blue-200 mb-1">Total cost</p>
                  <p className="text-2xl md:text-3xl lg:text-3xl font-bold text-white mb-1">
                    $164,852
                  </p>
                  <div className="flex items-center gap-1 text-green-400 text-xs">
                    <TrendingUp className="w-3 h-3" />
                    <span>+12.5%</span>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-2xl p-5 flex-1">
                  <p className="text-xs text-gray-500 mb-1">Avg. cost per employee</p>
                  <p className="text-2xl md:text-3xl lg:text-3xl font-bold text-gray-900 mb-1">
                    $6,035
                  </p>
                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <TrendingUp className="w-3 h-3 rotate-180" />
                    <span>-2.3%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg md:text-xl lg:text-xl font-semibold text-gray-900">
                  Payroll trend
                </h3>
                <div className="flex gap-1">
                  {["1M", "3M", "6M", "1Y"].map((period, idx) => (
                    <button
                      key={period}
                      className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                        idx === 2
                          ? "bg-[#213781] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <svg
                  viewBox="0 0 400 120"
                  className="w-full h-32"
                  preserveAspectRatio="none"
                >
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <line
                      key={i}
                      x1={i * 80}
                      y1="0"
                      x2={i * 80}
                      y2="100"
                      stroke="#E5E7EB"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d="M 0 80 C 20 75, 40 70, 60 65 C 80 60, 100 55, 120 50 C 140 55, 160 45, 180 50 C 200 45, 220 40, 240 35 C 260 40, 280 35, 300 30 C 320 25, 340 20, 360 15 C 380 10, 400 5, 400 5"
                    fill="none"
                    stroke="#213781"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex justify-between text-xs text-gray-400 mt-2 px-2">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1" />
                  <span className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-medium rounded-full">
                    5 STEPS
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    { done: true, title: "Review inputs", date: "by Sept 26" },
                    { done: true, title: "Initial review completed", date: "by Sept 27" },
                    { current: true, title: "Requested changes", date: "by Sept 27" },
                    { pending: true, title: "Payroll approved", date: "by Sept 28", total: "$357,745.44" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="relative">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            step.pending
                              ? "border-2 border-gray-200 bg-white"
                              : step.current
                              ? "border-2 border-[#213781] bg-white"
                              : "bg-[#213781]"
                          }`}
                        >
                          {step.done && <Check className="w-4 h-4 text-white" />}
                          {step.current && (
                            <div className="w-2.5 h-2.5 rounded-full bg-[#213781]" />
                          )}
                        </div>
                        {!step.pending && (
                          <div
                            className={`absolute top-6 left-1/2 -translate-x-1/2 w-0.5 h-8 ${
                              step.pending ? "bg-gray-200" : "bg-[#213781]"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex items-center justify-between flex-1">
                        <div>
                          <p className="text-xs md:text-sm lg:text-sm font-medium text-gray-900">
                            {step.title}
                          </p>
                          <p className="text-[10px] md:text-xs lg:text-xs text-gray-400">
                            {step.date}
                          </p>
                        </div>
                        {step.total && (
                          <div className="bg-gray-100 rounded-xl px-4 py-3">
                            <p className="text-[9px] md:text-[10px] lg:text-[10px] text-gray-400 uppercase">
                              Total payroll
                            </p>
                            <p className="text-lg md:text-xl lg:text-xl font-bold text-gray-900">
                              {step.total}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div
                className="scalable-content inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                style={{
                  background: "linear-gradient(135deg, #FFEDD4 0%, #FFE2E2 100%)",
                }}
              >
                <Zap className="w-4 h-4" style={{ color: "#F54900" }} />
                <span className="text-xs font-semibold" style={{ color: "#7E2A0C" }}>
                  JUST LAUNCHED
                </span>
              </div>

              <h2 className="scalable-content text-2xl md:text-3xl lg:text-4xl font-semibold text-[#111827] mb-10 leading-tight">
                Scalable payroll with AI-powered workflows and automatic
                payments
              </h2>

              <div className="space-y-5 mb-10">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="scalable-content flex items-start gap-4"
                  >
                    <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-gray-600">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => router.push("/schedule-demo")}
              className="scalable-content group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 text-white text-sm md:text-base lg:text-base font-medium rounded-full transition-all duration-300 hover:scale-105 w-fit mb-0 md:mb-28 shadow-lg hover:shadow-xl"
              style={{
                background: "linear-gradient(0deg, #213781 0%, #213781 100%)",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)",
              }}
            >
              Learn more
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScalablePayrollSection;
