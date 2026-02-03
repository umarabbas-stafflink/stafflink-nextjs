"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Check, Zap, Shield, ArrowRight } from "lucide-react";
import CheckIcon from "@/components/home-page/CheckIcon";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const BenefitsFeaturesSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const overlayCard1Ref = useRef<HTMLDivElement>(null);
  const overlayCard2Ref = useRef<HTMLDivElement>(null);
  const overlayCard3Ref = useRef<HTMLDivElement>(null);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const paymentCardRef = useRef<HTMLDivElement>(null);
  const statCard1Ref = useRef<HTMLDivElement>(null);
  const statCard2Ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const image3Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const startFloating = (
        target: Element | null,
        delay = 0,
        distance = -12
      ) => {
        if (!target) return;
        gsap.to(target, {
          y: distance,
          duration: 3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: delay,
        });
      };

      const section1Trigger = {
        trigger: section1Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section1-badge, .section1-text, .section1-feature", {
        opacity: 0,
        y: 20,
      });
      gsap.set(image1Ref.current, {
        scale: 1.15,
        filter: "blur(10px)",
        opacity: 0,
      });
      gsap.set(overlayCard1Ref.current, { y: 40, opacity: 0 });

      gsap
        .timeline({ scrollTrigger: section1Trigger })
        .to(image1Ref.current, {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
        })
        .to(".section1-badge", { opacity: 1, y: 0, duration: 0.5 }, "-=1.2")
        .to(
          ".section1-text",
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 },
          "-=1.0"
        )
        .to(
          ".section1-feature",
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.5 },
          "-=0.6"
        )
        .to(
          overlayCard1Ref.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.8"
        );

      if (overlayCard1Ref.current) startFloating(overlayCard1Ref.current, 1.5);

      const section2Trigger = {
        trigger: section2Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section2-badge, .section2-text, .section2-feature", {
        opacity: 0,
        y: 20,
      });
      gsap.set(image2Ref.current, {
        scale: 1.15,
        filter: "blur(10px)",
        opacity: 0,
      });
      gsap.set(overlayCard2Ref.current, { y: 40, opacity: 0 });

      gsap
        .timeline({ scrollTrigger: section2Trigger })
        .to(image2Ref.current, {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
        })
        .to(".section2-badge", { opacity: 1, y: 0, duration: 0.5 }, "-=1.2")
        .to(
          ".section2-text",
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 },
          "-=1.0"
        )
        .to(
          ".section2-feature",
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.5 },
          "-=0.6"
        )
        .to(
          overlayCard2Ref.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.8"
        );

      if (overlayCard2Ref.current) startFloating(overlayCard2Ref.current, 1.8);

      const section3Trigger = {
        trigger: section3Ref.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section3-badge, .section3-text, .section3-feature", {
        opacity: 0,
        y: 20,
      });
      gsap.set(image3Ref.current, {
        scale: 1.15,
        filter: "blur(10px)",
        opacity: 0,
      });
      gsap.set(overlayCard3Ref.current, { y: 40, opacity: 0 });

      gsap
        .timeline({ scrollTrigger: section3Trigger })
        .to(image3Ref.current, {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
        })
        .to(".section3-badge", { opacity: 1, y: 0, duration: 0.5 }, "-=1.2")
        .to(
          ".section3-text",
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 },
          "-=1.0"
        )
        .to(
          ".section3-feature",
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.5 },
          "-=0.6"
        )
        .to(
          overlayCard3Ref.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.8"
        );

      if (overlayCard3Ref.current) startFloating(overlayCard3Ref.current, 1.6);

      const section4Trigger = {
        trigger: section4Ref.current,
        start: "top 70%",
        toggleActions: "play none none reverse",
      };

      gsap.set(".section4-badge, .section4-text, .section4-feature", {
        opacity: 0,
        y: 20,
      });
      gsap.set(widgetContainerRef.current, { opacity: 0, scale: 0.95, y: 30 });
      gsap.set(paymentCardRef.current, { y: 30, opacity: 0 });
      gsap.set([statCard1Ref.current, statCard2Ref.current], {
        y: 20,
        opacity: 0,
      });
      gsap.set(glowRef.current, { opacity: 0.3, scale: 0.8 });

      const tl4 = gsap.timeline({ scrollTrigger: section4Trigger });

      tl4
        .to(widgetContainerRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        })
        .to(
          paymentCardRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.2)",
          },
          "-=0.6"
        )
        .to(
          [statCard1Ref.current, statCard2Ref.current],
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .fromTo(
          counterRef.current,
          { textContent: 0 },
          {
            textContent: 8500,
            duration: 2,
            ease: "power1.out",
            snap: { textContent: 1 },
            onUpdate: function () {
              const target = this.targets()[0] as HTMLParagraphElement;
              if (target)
                target.innerHTML =
                  "$" +
                  Math.ceil(Number(target.textContent || 0)).toLocaleString();
            },
          },
          "-=0.8"
        )
        .to(".section4-badge", { opacity: 1, y: 0, duration: 0.5 }, "-=1.5")
        .to(
          ".section4-text",
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 },
          "-=1.4"
        )
        .to(
          ".section4-feature",
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.5 },
          "-=1.2"
        );

      if (paymentCardRef.current) startFloating(paymentCardRef.current, 0.5, -8);

      gsap.to(glowRef.current, {
        opacity: 0.6,
        scale: 1.2,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 sm:py-16 lg:pt-20 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 lg:space-y-32">
        <div
          ref={section1Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch"
        >
          <div className="flex flex-col justify-between">
            <div>
              <div className="section1-badge inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full mb-6">
                <span className="text-xs text-green-800">Instant Access</span>
              </div>

              <h2 className="section1-text text-2xl sm:text-3xl lg:text-[44px] lg:leading-[44px] font-bold text-[#111827] leading-tight mb-6">
                Get qualified professionals where you need them, fast
              </h2>

              <p className="section1-text text-base text-[#6B7280] mb-8">
                Access pre-vetted developers, designers, and marketing experts
                in under 48 hours. Our talent pool is continuously screened and
                ready to start.
              </p>
            </div>

            <div className="space-y-5">
              {[
                "Pre-screened talent with 5+ years of experience",
                "Rigorous technical and soft-skills vetting—only 3% make it",
                "Interviewing, onboarding, and infrastructure setup included",
                "Find talent globally, integrated seamlessly into your workflow",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section1-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#10B981" size={16} />
                  </div>
                  <p className="text-sm sm:text-base text-[#6B7280] flex-1">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-full">
            <div className="relative rounded-xl overflow-hidden shadow-2xl h-full">
              <div
                ref={image1Ref}
                className="w-full h-full relative"
                style={{ transformOrigin: "center center" }}
              >
                <Image
                  src="/images/out-staffing/get-qualified.png"
                  alt="Professional woman"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlayCard1Ref}
                className="absolute bottom-8 left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100 max-w-[220px] sm:max-w-[250px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    Profile Verified
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Senior Full-Stack Developer • 8+ years exp
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={section2Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch"
        >
          <div className="relative lg:order-1 order-2 h-full">
            <div className="relative rounded-xl overflow-hidden shadow-2xl h-full">
              <div
                ref={image2Ref}
                className="w-full h-full relative"
                style={{ transformOrigin: "center center" }}
              >
                <Image
                  src="/images/out-staffing/run-stuff.png"
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlayCard2Ref}
                className="absolute top-6 right-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100 max-w-[200px] sm:max-w-[220px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    Instant Integration
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">100%</p>
                  <p className="text-xs text-gray-600">Compatibility Rate</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:order-2 order-1">
            <div>
              <div
                className="section2-badge inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6"
                style={{ backgroundColor: "#DBEAFE" }}
              >
                <span className="text-xs" style={{ color: "#155DFC" }}>
                  Seamless Integration
                </span>
              </div>

              <h2 className="section2-text text-2xl sm:text-3xl lg:text-[44px] lg:leading-[44px] font-bold text-[#111827] leading-tight mb-6">
                Run staff augmentation through your existing infrastructure
              </h2>

              <p className="section2-text text-base text-[#6B7280] mb-8">
                Our talent integrates seamlessly with your tools, workflows, and
                team culture. No friction, just productivity from day one.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Fully compatible with HRIS and VMS platforms",
                "Onboard talent within your existing systems infrastructure",
                "Avoid duplicate tech and conflicting management processes",
                "Integrate billing and financial processes seamlessly",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section2-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#155DFC" size={16} />
                  </div>
                  <p className="text-sm sm:text-base text-[#6B7280] flex-1">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={section3Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch"
        >
          <div className="flex flex-col justify-between">
            <div>
              <div
                className="section3-badge inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6"
                style={{ backgroundColor: "#F3E8FF" }}
              >
                <span className="text-xs" style={{ color: "#8200DB" }}>
                  100% Compliant
                </span>
              </div>

              <h2 className="section3-text text-2xl sm:text-3xl lg:text-[44px] lg:leading-[44px] font-bold text-[#111827] leading-tight mb-6">
                Stay compliant across all locations and engagement types
              </h2>

              <p className="section3-text text-base text-[#6B7280] mb-8">
                Every staff augmentation engagement is structured to meet local
                labor laws, tax requirements, and employment regulations.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Manage employment levels and healthcare benefits meeting mandates",
                "Ensure you meet compliance obligations across all jurisdictions",
                "Built-in protections against misclassification and legal risks",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section3-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#8200DB" size={16} />
                  </div>
                  <p className="text-sm sm:text-base text-[#6B7280] flex-1">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-full">
            <div className="relative rounded-xl overflow-hidden shadow-2xl h-full">
              <div
                ref={image3Ref}
                className="w-full h-full relative"
                style={{ transformOrigin: "center center" }}
              >
                <Image
                  src="/images/out-staffing/stay-compliant.png"
                  alt="Laptop with compliance dashboard"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                ref={overlayCard3Ref}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-purple-100 max-w-[220px] sm:max-w-[240px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-purple-700" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    Fully Protected
                  </span>
                </div>
                <p className="text-xs text-gray-600">150+ Countries Covered</p>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={section4Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch"
        >
          <div className="relative lg:order-1 order-2 h-full">
            <div
              ref={widgetContainerRef}
              className="section4-widget relative bg-[#111] rounded-[32px] p-6 lg:p-8 border border-white/10 overflow-hidden min-h-[450px] h-full flex flex-col w-[90%]"
            >
              <div
                ref={glowRef}
                className="absolute top-[-50%] right-[-50%] w-full h-full bg-purple-900/40 blur-[80px] rounded-full pointer-events-none"
              />

              <div className="relative z-10 flex flex-col h-full gap-6">
                <div
                  ref={paymentCardRef}
                  className="bg-gradient-to-b from-purple-600/30 via-purple-700/20 to-purple-800/30 backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl shadow-purple-900/10"
                >
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs lg:text-sm uppercase text-[#99A1AF]">
                      Payment Details
                    </span>
                    <div className="w-10 h-6 lg:w-12 lg:h-7 rounded-md bg-purple-500/50" />
                  </div>
                  <div className="mb-6">
                    <p className="text-sm lg:text-base text-[#99A1AF] mb-2">
                      Total Amount
                    </p>
                    <p
                      ref={counterRef}
                      className="text-4xl lg:text-5xl text-white mb-2 tabular-nums"
                    >
                      0
                    </p>
                    <p className="text-xs lg:text-sm text-[#99A1AF]">
                      Monthly payment
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-black/40 rounded-lg p-3 lg:p-4 flex-1">
                      <p className="text-xs lg:text-sm text-gray-400 mb-1">
                        Employees
                      </p>
                      <p className="text-base lg:text-lg xl:text-xl text-white">
                        2 Hired
                      </p>
                    </div>
                    <div className="bg-black/40 rounded-lg p-3 lg:p-4 flex-1">
                      <p className="text-xs lg:text-sm text-gray-400 mb-1">
                        Duration
                      </p>
                      <p className="text-base lg:text-lg xl:text-xl text-white">
                        6 Months
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 flex-1">
                  <div
                    ref={statCard1Ref}
                    className="bg-white rounded-2xl lg:rounded-3xl p-5 lg:p-6 flex-1 flex flex-col justify-center shadow-lg"
                  >
                    <p className="text-xs lg:text-sm uppercase text-gray-500 mb-3 font-medium">
                      Active Now
                    </p>
                    <p className="text-3xl lg:text-4xl xl:text-5xl text-black">
                      2
                    </p>
                  </div>
                  <div
                    ref={statCard2Ref}
                    className="bg-white rounded-2xl lg:rounded-3xl p-5 lg:p-6 flex-1 flex flex-col justify-center shadow-lg"
                  >
                    <p className="text-xs lg:text-sm uppercase text-gray-500 mb-3 font-medium">
                      Hours Today
                    </p>
                    <p className="text-3xl lg:text-4xl xl:text-5xl text-black">
                      18
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:order-2 order-1">
            <div>
              <div
                className="section4-badge inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6"
                style={{ backgroundColor: "#D0FAE5" }}
              >
                <span className="text-xs" style={{ color: "#007A55" }}>
                  Complete Visibility
                </span>
              </div>

              <h2 className="section4-text text-2xl sm:text-3xl lg:text-[44px] lg:leading-[44px] font-bold text-[#111827] leading-tight mb-6">
                Track time, cost, and performance in one place
              </h2>

              <p className="section4-text text-base text-[#6B7280] mb-8">
                Get real-time insights into how your augmented staff is
                performing with our comprehensive analytics dashboard.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Time-tracking and behavior dashboards, approvals, and audit development",
                "Comprehensive budget and project management tools",
                "Agile reporting so stakeholders can have a clear line-of-sight",
              ].map((feature, index) => (
                <div
                  key={index}
                  className="section4-feature flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon color="#007A55" size={16} />
                  </div>
                  <p className="text-sm sm:text-base text-[#6B7280] flex-1">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#2C3E86] text-white text-base font-semibold rounded-full hover:bg-[#1e2d6b] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Book a Demo
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsFeaturesSection;
