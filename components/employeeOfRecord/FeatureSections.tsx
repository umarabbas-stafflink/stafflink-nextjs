"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Globe,
  Shield,
  Users,
  DollarSign,
  ArrowRight,
} from "lucide-react";
import CheckIcon from "@/components/home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const FeatureSections = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const image3Ref = useRef<HTMLDivElement>(null);
  const image4Ref = useRef<HTMLDivElement>(null);
  const overlay1Ref = useRef<HTMLDivElement>(null);
  const overlay2Ref = useRef<HTMLDivElement>(null);
  const overlay3Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section1Trigger = {
        trigger: section1Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section1-badge", { scale: 0.8, opacity: 0 });
      gsap.set(".section1-text", { y: 30, opacity: 0 });
      gsap.set(".section1-feature", { x: -20, opacity: 0 });
      gsap.set(image1Ref.current, { scale: 0.95, opacity: 0, x: 30 });
      gsap.set(overlay1Ref.current, { y: 20, opacity: 0, scale: 0.9 });

      gsap
        .timeline({ scrollTrigger: section1Trigger })
        .to(".section1-badge", {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
        })
        .to(
          ".section1-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          ".section1-feature",
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .to(
          image1Ref.current,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          overlay1Ref.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        );

      if (overlay1Ref.current) {
        gsap.to(overlay1Ref.current, {
          y: "-=8",
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });
      }

      const section2Trigger = {
        trigger: section2Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section2-badge", { scale: 0.8, opacity: 0 });
      gsap.set(".section2-text", { y: 30, opacity: 0 });
      gsap.set(".section2-feature", { x: -20, opacity: 0 });
      gsap.set(image2Ref.current, { scale: 0.95, opacity: 0, x: -30 });
      gsap.set(overlay2Ref.current, { y: 20, opacity: 0, scale: 0.9 });

      gsap
        .timeline({ scrollTrigger: section2Trigger })
        .to(".section2-badge", {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
        })
        .to(
          ".section2-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          ".section2-feature",
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .to(
          image2Ref.current,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          overlay2Ref.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        );

      if (overlay2Ref.current) {
        gsap.to(overlay2Ref.current, {
          y: "-=6",
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2.5,
        });
      }

      const section3Trigger = {
        trigger: section3Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section3-badge", { scale: 0.8, opacity: 0 });
      gsap.set(".section3-text", { y: 30, opacity: 0 });
      gsap.set(".section3-feature", { x: -20, opacity: 0 });
      gsap.set(image3Ref.current, { scale: 0.95, opacity: 0, x: 30 });
      gsap.set(overlay3Ref.current, { y: 20, opacity: 0, scale: 0.9 });

      gsap
        .timeline({ scrollTrigger: section3Trigger })
        .to(".section3-badge", {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
        })
        .to(
          ".section3-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          ".section3-feature",
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .to(
          image3Ref.current,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          overlay3Ref.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        );

      if (overlay3Ref.current) {
        gsap.to(overlay3Ref.current, {
          y: "-=8",
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 2,
        });
      }

      const section4Trigger = {
        trigger: section4Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section4-badge", { scale: 0.8, opacity: 0 });
      gsap.set(".section4-text", { y: 30, opacity: 0 });
      gsap.set(".section4-feature", { x: -20, opacity: 0 });
      gsap.set(image4Ref.current, { scale: 0.95, opacity: 0, x: -30 });

      gsap
        .timeline({ scrollTrigger: section4Trigger })
        .to(".section4-badge", {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.2)",
        })
        .to(
          ".section4-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          ".section4-feature",
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .to(
          image4Ref.current,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-16 lg:pt-28 lg:pb-0">
        {/* SECTION 1 */}
        <div
          ref={section1Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-stretch mb-12 md:mb-20 lg:mb-32"
        >
          <div className="flex flex-col justify-between lg:pr-8">
            <div
              className="section1-badge inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full w-fit mb-3 md:mb-4 lg:mb-0"
              style={{ backgroundColor: "#DBEAFE" }}
            >
              <span
                className="text-[10px] md:text-xs font-medium uppercase tracking-wide"
                style={{ color: "#155DFC" }}
              >
                Global Expansion
              </span>
            </div>

            <h2 className="section1-text font-semibold text-xl md:text-3xl lg:text-5xl text-[#111827] leading-tight mb-3 md:mb-4 lg:mb-0">
              Hire globally without setting up legal entities
            </h2>

            <p className="section1-text text-xs md:text-base lg:text-lg text-[#6B7280] leading-relaxed mb-4 md:mb-4 lg:mb-0">
              Expand into new markets in days without the cost and complexity of
              establishing local subsidiaries. We become the legal employer,
              handling all local regulations.
            </p>

            <div className="hidden md:block space-y-4 pt-2">
              {[
                "No entity setup required—hire in 150+ countries instantly",
                "Avoid months of legal paperwork and regulatory approvals",
                "Save $50K-$200K per country in entity setup costs",
                "Full legal protection and risk mitigation included",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section1-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#155DFC" size={18} />
                  </div>
                  <p className="text-xs md:text-sm lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="md:hidden mt-4">
              <div className="flex overflow-x-auto gap-3 pb-4 no-scrollbar snap-x snap-mandatory">
                {[
                  "No entity setup required—hire in 150+ countries instantly",
                  "Avoid months of legal paperwork and regulatory approvals",
                  "Save $50K-$200K per country in entity setup costs",
                  "Full legal protection and risk mitigation included",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="section1-feature flex-shrink-0 w-[280px] snap-center bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                        <CheckIcon color="#155DFC" size={16} />
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-[250px] md:h-full">
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl h-full">
              <div
                ref={image1Ref}
                className="w-full h-full relative"
              >
                <Image
                  src="/images/employee-of-record/hire-globally.png"
                  alt="Global hiring"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlay1Ref}
                className="absolute bottom-3 left-3 md:bottom-6 md:left-6 bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg md:shadow-xl border border-gray-100 max-w-[180px] md:max-w-[220px] lg:max-w-[250px]"
              >
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Globe className="w-3 h-3 md:w-5 md:h-5 text-[#155DFC]" />
                  </div>
                  <span className="text-xs md:text-sm text-gray-900">Global Coverage</span>
                </div>
                <p className="text-base md:text-lg lg:text-xl text-[#155DFC] mb-0.5 md:mb-1">150+</p>
                <p className="text-[9px] md:text-[10px] lg:text-[11px] text-gray-600 leading-relaxed">
                  Countries Available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3 */}
        <div
          ref={section3Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-stretch mb-12 md:mb-20 lg:mb-32"
        >
          <div className="relative order-2 lg:order-1 h-[250px] md:h-full">
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl h-full">
              <div ref={image3Ref} className="w-full h-full relative">
                <Image
                  src="/images/employee-of-record/stay-compliant.png"
                  alt="Compliance management"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlay3Ref}
                className="absolute top-3 right-3 md:top-6 md:right-6 bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg md:shadow-xl border border-gray-100 max-w-[180px] md:max-w-[220px] lg:max-w-[250px]"
              >
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <Shield className="w-3 h-3 md:w-5 md:h-5 text-[#9810FA]" />
                  <span className="text-xs md:text-sm text-gray-900">Protected</span>
                </div>
                <p className="text-xl md:text-2xl lg:text-3xl text-[#9810FA] mb-0.5 md:mb-1">100%</p>
                <p className="text-[9px] md:text-[10px] lg:text-xs text-gray-600 leading-relaxed">
                  Compliance Rate
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between order-1 lg:order-2 lg:pl-8">
            <div>
              <div
                className="section3-badge inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full w-fit mb-3 md:mb-6"
                style={{ backgroundColor: "#F3E8FF" }}
              >
                <span
                  className="text-[10px] md:text-xs font-medium uppercase tracking-wide"
                  style={{ color: "#8200DB" }}
                >
                  Stay Compliant
                </span>
              </div>

              <h2 className="section3-text font-semibold text-xl md:text-3xl lg:text-5xl text-[#111827] leading-tight mb-3 md:mb-6">
                Stay compliant in every country you operate
              </h2>

              <p className="section3-text text-xs md:text-base lg:text-lg text-[#6B7280] leading-relaxed mb-4 md:mb-8">
                Navigate complex international labor laws with confidence. Our
                local legal experts ensure you stay compliant everywhere you do
                business.
              </p>
            </div>

            <div className="hidden md:block space-y-4">
              {[
                "Expert knowledge of local labor laws in 150+ countries",
                "Automatically update where required by law change",
                "Built-in risk mitigation and legal protection",
                "Dedicated compliance & legal support by region",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section3-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#8200DB" size={18} />
                  </div>
                  <p className="text-sm md:text-base lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="md:hidden mt-4">
              <div className="flex overflow-x-auto gap-3 pb-4 no-scrollbar snap-x snap-mandatory">
                {[
                  "Expert knowledge of local labor laws in 150+ countries",
                  "Automatically update where required by law change",
                  "Built-in risk mitigation and legal protection",
                  "Dedicated compliance & legal support by region",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="section3-feature flex-shrink-0 w-[280px] snap-center bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                        <CheckIcon color="#8200DB" size={16} />
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2 */}
        <div
          ref={section2Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-stretch mb-12 md:mb-20 lg:mb-32"
        >
          <div className="flex flex-col justify-between lg:pl-8">
            <div>
              <div
                className="section2-badge inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full w-fit mb-3 md:mb-6"
                style={{ backgroundColor: "#CEFAFE" }}
              >
                <span
                  className="text-[10px] md:text-xs font-medium uppercase tracking-wide"
                  style={{ color: "#007595" }}
                >
                  Complete Control
                </span>
              </div>

              <h2 className="section2-text text-xl md:text-3xl lg:text-5xl font-semibold text-[#111827] leading-tight mb-3 md:mb-6">
                Manage your entire global workforce from one platform
              </h2>

              <p className="section2-text text-xs md:text-base lg:text-lg text-[#6B7280] leading-relaxed mb-4 md:mb-8">
                Get complete visibility and control over your international team
                with our centralized HR management platform.
              </p>
            </div>

            <div className="hidden md:block space-y-4">
              {[
                "Unified dashboard for all employees across countries",
                "Employee onboarding and offboarding workflows",
                "Time tracking, PTO management, and performance reviews",
                "Document management and e-signature capabilities",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section2-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#007595" size={18} />
                  </div>
                  <p className="text-sm md:text-base lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="md:hidden mt-4">
              <div className="flex overflow-x-auto gap-3 pb-4 no-scrollbar snap-x snap-mandatory">
                {[
                  "Unified dashboard for all employees across countries",
                  "Employee onboarding and offboarding workflows",
                  "Time tracking, PTO management, and performance reviews",
                  "Document management and e-signature capabilities",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="section2-feature flex-shrink-0 w-[280px] snap-center bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                        <CheckIcon color="#007595" size={16} />
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-[250px] md:h-full">
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl h-full">
              <div ref={image2Ref} className="w-full h-full relative">
                <Image
                  src="/images/employee-of-record/manage-your-entire.png"
                  alt="Global workforce management"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlay2Ref}
                className="absolute bottom-3 left-3 md:bottom-6 md:left-6 bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg md:shadow-xl border border-gray-100 max-w-[180px] md:max-w-[220px] lg:max-w-[250px]"
              >
                <div className="flex items-center gap-2 mb-2 md:mb-3">
                  <Users className="w-3 h-3 md:w-5 md:h-5 text-[#213781]" />
                  <span className="text-[10px] md:text-xs lg:text-xs text-[#111827]">
                    Global Workforce
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-2 md:mb-3">
                  <p className="text-xl md:text-2xl lg:text-3xl text-[#213781]">2,450</p>
                  <p className="text-[9px] md:text-[10px] lg:text-xs text-[#6B7280]">Employees</p>
                </div>
                <div className="flex gap-1.5 md:gap-2">
                  <div
                    className="w-6 h-6 md:w-8 md:h-8 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #2B7FFF 0%, #00B8DB 100%)",
                    }}
                  />
                  <div
                    className="w-6 h-6 md:w-8 md:h-8 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #AD46FF 0%, #F6339A 100%)",
                    }}
                  />
                  <div
                    className="w-6 h-6 md:w-8 md:h-8 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #00C950 0%, #00BC7D 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4 */}
        <div
          ref={section4Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-stretch"
        >
          <div className="relative order-2 lg:order-1 h-full md:mt-20">
            <div
              ref={image4Ref}
              className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl md:rounded-2xl p-3 md:p-4 lg:p-6 space-y-3 md:space-y-4 shadow-lg md:shadow-xl border border-green-100"
            >
              <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-5 shadow-sm relative">
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <div>
                    <h3 className="text-[10px] md:text-xs lg:text-sm text-[#6B7280] mb-0.5 md:mb-1">
                      Payroll Dashboard
                    </h3>
                    <p className="text-[9px] md:text-[10px] lg:text-xs text-gray-600">
                      Multi-currency processing
                    </p>
                  </div>
                  <div className="flex flex-col items-end">
                    <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-[#00A63E] mb-0.5 md:mb-1" />
                    <span className="text-[10px] md:text-xs font-medium text-[#00A63E]">
                      Active
                    </span>
                  </div>
                </div>

                <div className="flex gap-1.5 md:gap-2">
                  <button className="px-2 py-1 md:px-3 md:py-1.5 rounded-lg bg-green-100 text-[#00A63E] text-[10px] md:text-xs font-medium">
                    USD
                  </button>
                  <button className="px-2 py-1 md:px-3 md:py-1.5 rounded-lg bg-[#DBEAFE] text-[#1447E6] text-[10px] md:text-xs font-medium">
                    EUR
                  </button>
                  <button className="px-2 py-1 md:px-3 md:py-1.5 rounded-lg bg-[#F3E8FF] text-[#8200DB] text-[10px] md:text-xs font-medium">
                    GBP
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-5 shadow-sm">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[9px] md:text-[10px] lg:text-xs text-gray-500 mb-0.5 md:mb-1">Next Payroll</p>
                    <p className="text-[10px] md:text-xs lg:text-sm font-semibold text-gray-900">
                      Automated & Scheduled
                    </p>
                  </div>
                </div>

                <div className="w-full h-1.5 md:h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-600 rounded-full"
                    style={{ width: "75%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between order-1 lg:order-2 lg:pl-8 gap-4 md:gap-6">
            <div className="section4-badge inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 bg-green-100 rounded-full w-fit">
              <span className="text-[10px] md:text-xs font-medium uppercase tracking-wide text-green-800">
                Automated Processing
              </span>
            </div>

            <h2 className="section4-text text-xl md:text-3xl lg:text-5xl font-semibold text-[#111827] leading-tight">
              Automated payroll and benefits management
            </h2>

            <p className="section4-text text-xs md:text-base lg:text-lg text-[#6B7280] leading-relaxed">
              Process global payroll in multiple currencies with 100% accuracy.
              We handle tax calculations, deductions, and benefits
              administration automatically.
            </p>

            <div className="hidden md:block space-y-4 pt-2">
              {[
                "Multi-currency payroll in one centralized platform",
                "Automatic tax calculations and compliance checks",
                "Local benefits packages customized per country",
                "Real-time payroll tracking and reporting dashboards",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section4-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#10B981" size={18} />
                  </div>
                  <p className="text-sm md:text-base lg:text-base text-[#6B7280] flex-1 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <div className="md:hidden mt-4">
              <div className="flex overflow-x-auto gap-3 pb-4 no-scrollbar snap-x snap-mandatory">
                {[
                  "Multi-currency payroll in one centralized platform",
                  "Automatic tax calculations and compliance checks",
                  "Local benefits packages customized per country",
                  "Real-time payroll tracking and reporting dashboards",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="section4-feature flex-shrink-0 w-[280px] snap-center bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                        <CheckIcon color="#10B981" size={16} />
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 mt-8 md:mt-12 lg:mt-16 flex justify-center">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="group inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-4 bg-[#4A1D6E] text-white text-xs md:text-sm lg:text-base font-medium rounded-full shadow-lg shadow-purple-900/20 hover:bg-[#3d1760] hover:shadow-xl hover:shadow-purple-900/30 transition-all duration-300 hover:scale-105"
          >
            Book a Demo
            <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSections;
