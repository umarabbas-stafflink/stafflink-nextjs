"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  Check,
  ChevronLeft,
  HelpCircle,
  Globe,
  LineChart,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const invoices = [
  { name: "Carla Mars", img: "/images/hero/talent/emily.png", date: "Oct 24", amount: "96,000 GBP" },
  { name: "Paul James", img: "/images/hero/talent/david.png", date: "Jul 15", amount: "50,000 GBP" },
  { name: "Lukas Martin", img: "/images/hero/talent/adam.png", date: "Sep 12", amount: "900 GBP" },
];

const ComplianceHeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const widgetRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const payrollRef = useRef<HTMLDivElement>(null);
  const invoicesWidgetRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.1 });

      gsap.set(".hero-text", { y: 20, opacity: 0 });
      gsap.set(".hero-stat", { y: 15, opacity: 0 });
      if (widgetRef.current) {
        gsap.set(widgetRef.current, { scale: 0.95, opacity: 0 });
      }

      tl.to(".hero-text", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      }).to(
        ".hero-stat",
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
        "-=0.3"
      );

      if (widgetRef.current) {
        tl.to(
          widgetRef.current,
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );
      }

      if (timelineRef.current && payrollRef.current) {
        gsap.set([timelineRef.current, payrollRef.current], {
          y: 30,
          opacity: 0,
        });
        tl.to(
          [timelineRef.current, payrollRef.current],
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.4"
        );
      }

      if (invoicesWidgetRef.current) {
        gsap.set(invoicesWidgetRef.current, {
          opacity: 0,
          scale: 0.8,
          x: 20,
        });
        tl.to(
          invoicesWidgetRef.current,
          {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: 0.8,
            ease: "back.out(1.5)",
          },
          "-=0.2"
        );

        gsap.to(invoicesWidgetRef.current, {
          y: -10,
          duration: 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1,
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-16 lg:py-20 lg:pt-20 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-start mb-8 md:mb-10 lg:mb-12">
          <div className="max-w-xl mx-auto lg:mx-0 flex flex-col h-full">
            <div
              className="hero-text w-fit inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-6"
              style={{ backgroundColor: "#EFF6FF" }}
            >
              <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-[#213781]" />
              <span className="text-xs md:text-sm lg:text-sm text-[#213781] font-medium">
                Risk-free payroll at scale
              </span>
            </div>

            <h1 className="hero-text text-2xl md:text-3xl lg:text-5xl leading-[1.1] font-extrabold text-[#111827] mb-6 md:mb-8 lg:mb-20">
              Centralized
              <br />
              <span className="text-[#213781] leading-[1.5]">
                Compliance & Payroll
              </span>
            </h1>

            <p className="hero-text text-sm md:text-base lg:text-lg text-[#191919] mb-8 md:mb-10 lg:mb-12 max-w-lg">
              Eliminate risk and complexity with our comprehensive global
              payroll and compliance management. We handle contracts, taxes,
              benefits, and regulations so you can focus on growth.
            </p>

            <div className="flex gap-4 md:gap-6 lg:gap-8 w-full mb-8 md:mb-10 lg:mb-12">
              <div className="hero-stat bg-gray-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  100%
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Compliant
                </p>
              </div>
              <div className="hero-stat bg-green-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  15+
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Countries
                </p>
              </div>
              <div className="hero-stat bg-blue-100 rounded-2xl px-4 py-3 md:px-5 md:py-4 lg:px-5 lg:py-4 flex-1 max-w-[200px] md:max-w-[220px] lg:max-w-[240px]">
                <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#111827] mb-1">
                  Zero
                </p>
                <p className="text-[10px] md:text-xs lg:text-sm text-[#4A4A4A]">
                  Penalties
                </p>
              </div>
            </div>
          </div>

          <div
            ref={widgetRef}
            className="relative h-full flex justify-center lg:justify-end"
          >
            <div className="w-full relative max-w-lg rounded-2xl p-3 md:p-5 lg:p-8 bg-[#EFF6FF]">
              <div className="relative w-full flex flex-col gap-4">
                <div
                  ref={timelineRef}
                  className="w-full bg-white rounded-2xl p-3 md:p-5 shadow-sm border border-gray-100 flex items-center gap-5 relative z-10"
                >
                  <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg w-14 h-14 flex-shrink-0">
                    <span className="text-lg text-gray-900 leading-none">20</span>
                    <span className="text-[8px] text-[#213781] uppercase">
                      MAY
                      <br />
                      2025
                    </span>
                  </div>

                  <div className="flex-1 relative">
                    <div className="absolute top-2 left-0 w-full h-0.5 bg-green-100 rounded-full" />
                    <div className="flex justify-between relative z-10">
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center mb-1 ring-4 ring-white">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                        <p className="text-[8px] md:text-[10px] text-gray-800">Review inputs</p>
                        <p className="text-[9px] text-gray-400">By May 10</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center mb-1 ring-4 ring-white">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                        <p className="text-[8px] md:text-[10px] text-gray-800">Approve payroll</p>
                        <p className="text-[8px] md:text-[9px] text-gray-400">By May 23</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full border-2 border-green-500 bg-white flex items-center justify-center mb-1 ring-4 ring-white">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        </div>
                        <p className="text-[8px] md:text-[10px] text-gray-800">Pay employees</p>
                        <p className="text-[8px] md:text-[9px] text-gray-400">By May 26</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  ref={payrollRef}
                  className="w-full bg-white rounded-3xl p-5 shadow-sm border border-gray-100 relative z-10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <ChevronLeft className="w-4 h-4 text-gray-400" />
                      <h3 className="text-xl text-gray-900">Payroll Breakdown</h3>
                    </div>
                    <div className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                      <HelpCircle className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="rounded-xl bg-green-100 overflow-hidden flex-shrink-0 relative w-[72px] h-[72px]"
                    >
                      <Image
                        src="/images/hero/talent/david.png"
                        alt="Employee"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl md:text-3xl text-gray-900 mb-1">
                        $83,452
                        <span className="text-xs font-normal text-gray-500 ml-1.5">
                          gross salary
                        </span>
                      </h2>
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-lime-400" />
                        <span className="text-xs text-gray-700">Paid</span>
                      </div>
                      <div className="flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-full border border-green-200 text-[10px] text-green-700">
                        <LineChart className="w-2.5 h-2.5" />
                        Go to reports
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4 mb-5">
                    <div className="grid grid-cols-3 gap-y-6 gap-x-1.5">
                      {[
                        { color: "bg-indigo-500", val: "$43,452.11", label: "Salary" },
                        { color: "bg-lime-400", val: "$5,035.83", label: "Benefits" },
                        { color: "bg-yellow-400", val: "$3,435.34", label: "Incentives" },
                        { color: "bg-indigo-500", val: "$5,035.83", label: "Expenses" },
                        { color: "bg-sky-400", val: "$1,035.83", label: "Other" },
                        { color: "bg-rose-300", val: "$2,477.20", label: "Pension" },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex items-center gap-1.5 mb-1">
                            <div className={`w-2 h-2 rounded-full ${item.color}`} />
                            <span className="text-xs text-gray-900">{item.val}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 pl-3.5">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-[#213781] text-white text-xs rounded-full flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5" />
                      Learn More
                    </div>
                    <div className="px-4 py-2 border border-gray-200 text-[#213781] text-xs rounded-full flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" />
                      Mark as viewed
                    </div>
                  </div>
                </div>

                <div
                  ref={invoicesWidgetRef}
                  className="absolute top-[15%] -right-20 w-[240px] bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 z-30 p-3 hidden lg:block"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-[10px] text-gray-900">Invoices</h3>
                      <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-full border border-gray-200 text-[8px] text-gray-600">
                        <Filter className="w-2 h-2" />
                        Filter
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                      <MoreHorizontal className="w-2.5 h-2.5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="grid grid-cols-[1.5fr_1fr_1fr] text-[7px] text-gray-500 uppercase tracking-wide px-0.5">
                      <div>NAME</div>
                      <div>DUE DATE</div>
                      <div className="text-right">AMOUNT</div>
                    </div>

                    {invoices.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between py-0.5"
                      >
                        <div className="flex items-center gap-1 w-[45%]">
                          <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 relative">
                            <Image
                              src={row.img}
                              alt={row.name}
                              fill
                              className="object-cover"
                              sizes="20px"
                            />
                          </div>
                          <p className="text-[9px] text-gray-900 truncate">
                            {row.name}
                          </p>
                        </div>
                        <div className="text-[8px] text-gray-600 w-[25%]">
                          {row.date}
                        </div>
                        <div className="text-right text-[9px] text-gray-900 w-[30%]">
                          {row.amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-text mt-auto flex justify-center">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full hover:bg-[#1a2b6d] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            style={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            Pay Your Dream Team
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ComplianceHeroSection;
