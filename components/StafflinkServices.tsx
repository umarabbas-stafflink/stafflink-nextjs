"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Flag,
  Globe,
  LineChart,
  ShieldCheck,
  Lock,
  Settings,
  TrendingUp,
  Check,
  ChevronLeft,
  HelpCircle,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DashboardWidget from "./home-page/DashboardWidget";

gsap.registerPlugin(ScrollTrigger);

const card1Talents = [
  {
    name: "Adam Lee",
    role: "Senior React Developer",
    company: "Google",
    image: "/images/hero/talent/adam.png",
    status: "Verified Expert",
    statusColor: "bg-green-500",
    position: { top: "10%", left: "15%" },
  },
  {
    name: "Emily Johnson",
    role: "UI/UX Designer",
    company: "Apple",
    image: "/images/hero/talent/emily.png",
    status: "Classified",
    statusColor: "bg-green-400",
    position: { top: "15%", right: "20%" },
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    company: "Amazon",
    image: "/images/hero/talent/david.png",
    status: "Signed",
    statusColor: "bg-green-400",
    position: { bottom: "20%", left: "25%" },
  },
];

const tabsConfig = [
  {
    id: "out-staffing",
    label: "Out-staffing",
    icon: <Flag className="w-6 h-6 text-[#213781]" />,
    title: "High-impact talent, seamlessly integrated",
    description:
      "Hire top developers, designers, and marketers through Stafflink, seamlessly integrated into your workflows and systems, without compliance headaches.",
    cta: "Explore Out-staffing",
    href: "/out-staffing",
    image: "/images/stafflink-services/image-1.png",
  },
  {
    id: "eor",
    label: "Employer of Record (EOR)",
    icon: <Globe className="w-6 h-6 text-[#213781]" />,
    title: "We employ your contingent employees globally",
    description:
      "Engage contingent talent as employees in 180+ countries, with built-in compliance, payroll, and benefits, with or without a legal entity.",
    cta: "Explore Employer of Record",
    href: "/employer-of-record",
    image: "/images/stafflink-services/service-2.png",
  },
  {
    id: "outsourcing",
    label: "Outsourcing",
    icon: <LineChart className="w-6 h-6 text-[#213781]" />,
    title: "Outcome-driven teams, delivered globally",
    description:
      "Stafflink builds and manages full teams to execute defined workflows or projects, compliantly, efficiently, and under one contract.",
    cta: "Explore Outsourcing",
    href: "/outsourcing",
    image: "/images/stafflink-services/image-3.png",
  },
  {
    id: "compliance",
    label: "Compliance & Payroll Services",
    icon: <ShieldCheck className="w-6 h-6 text-[#213781]" />,
    title: "Mitigate risk through centralized administration",
    description:
      "We manage global payroll, contracts, taxes, and compliance end-to-end, so you can hire and pay talent worldwide without risk or complexity.",
    cta: "Explore Compliance & Payroll",
    href: "/compliance",
    image: "/images/stafflink-services/service-4.png",
  },
];

export default function StafflinkServices() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  const contentRef1 = useRef<HTMLDivElement>(null);
  const imageRef1 = useRef<HTMLDivElement>(null);
  const contentRef2 = useRef<HTMLDivElement>(null);
  const imageRef2 = useRef<HTMLDivElement>(null);
  const contentRef3 = useRef<HTMLDivElement>(null);
  const imageRef3 = useRef<HTMLDivElement>(null);
  const contentRef4 = useRef<HTMLDivElement>(null);
  const imageRef4 = useRef<HTMLDivElement>(null);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outsourcingWidgetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const payrollRef = useRef<HTMLDivElement>(null);
  const invoicesWidgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, card1Talents.length);
    outsourcingWidgetRefs.current = outsourcingWidgetRefs.current.slice(0, 3);
  }, []);

  useEffect(() => {
    if (tabsContainerRef.current) {
      const activeButton = tabsContainerRef.current.children[
        activeTab
      ] as HTMLElement;
      if (activeButton) {
        activeButton.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeTab]);

  const createFloatingAnimation = (
    element: Element | null,
    delay = 0,
    yOffset = -15,
  ) => {
    if (!element) return;
    return gsap.to(element, {
      y: yOffset,
      duration: gsap.utils.random(2.5, 3.5),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay,
    });
  };

  useGSAP(() => {
    const refs = [
      [contentRef1, imageRef1],
      [contentRef2, imageRef2],
      [contentRef3, imageRef3],
      [contentRef4, imageRef4],
    ] as const;
    const [contentRef, imageRef] = refs[activeTab];

    if (!contentRef.current || !imageRef.current) return;

    gsap.fromTo(
      [contentRef.current, imageRef.current],
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.18,
        scrollTrigger: { trigger: contentRef.current, start: "top 85%" },
      },
    );

    if (activeTab === 0 && imageRef1.current) {
      const validCards = cardRefs.current.filter(Boolean);
      if (validCards.length) {
        gsap.set(validCards, { opacity: 0, scale: 0.85, y: 30, rotate: -2 });
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: imageRef1.current, start: "top 75%" },
        });
        const baseDelay = 0.25;
        validCards.forEach((card, i) => {
          tl.to(
            card,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              rotate: 0,
              duration: 0.95,
              ease: "elastic.out(1, 0.45)",
            },
            baseDelay + i * 0.35 + 0.05,
          );
          tl.add(
            () => {
              gsap.to(card, {
                y: () => gsap.utils.random(-10, -18),
                duration: gsap.utils.random(3.2, 4.6),
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              });
            },
            baseDelay + i * 0.35 + 0.5,
          );
        });
      }
    }

    if (activeTab === 2 && imageRef3.current) {
      const widgets = outsourcingWidgetRefs.current.filter(Boolean);
      if (widgets.length) {
        gsap.set(widgets, {
          opacity: 0,
          scale: 0.6,
          y: 30,
          transformOrigin: "center center",
        });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: imageRef3.current, start: "top 80%" },
        });
        tl.to(widgets, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
        });
        tl.add(() =>
          widgets.forEach((widget, i) =>
            createFloatingAnimation(widget, i * 0.5, -12),
          ),
        );
      }
    }

    if (
      activeTab === 3 &&
      imageRef4.current &&
      timelineRef.current &&
      payrollRef.current &&
      invoicesWidgetRef.current
    ) {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: imageRef4.current, start: "top 80%" },
      });
      gsap.set([timelineRef.current, payrollRef.current], {
        y: 30,
        opacity: 0,
      });
      tl.to([timelineRef.current, payrollRef.current], {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
      gsap.set(invoicesWidgetRef.current, {
        opacity: 0,
        scale: 0.8,
        x: 20,
        y: 10,
      });
      tl.to(
        invoicesWidgetRef.current,
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "back.out(1.5)",
        },
        "-=0.2",
      );
      tl.add(() => {
        createFloatingAnimation(invoicesWidgetRef.current, 0, -10);
      });
    }
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      className="pb-12 md:pb-16 lg:pb-28 pt-4 md:pt-10 lg:pt-0 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">
            One platform to hire, pay, and scale
          </h2>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="md:hidden w-full relative">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              ref={tabsContainerRef}
              className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2 scroll-smooth"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {tabsConfig.map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(index)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${activeTab === index ? "bg-[#213781] text-white shadow-md shadow-blue-900/20" : "bg-[#EFF4FF] text-gray-600 active:bg-white/50"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="hidden md:inline-flex flex-wrap justify-center gap-2 lg:gap-2 bg-[#EFF4FF] p-1.5 lg:p-1.5 rounded-full">
            {tabsConfig.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 lg:px-6 lg:py-3 rounded-full text-sm lg:text-sm font-medium transition-all duration-300 ${activeTab === index ? "bg-[#213781] text-white shadow-md" : "text-gray-600 hover:text-[#213781] hover:bg-white/50"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 0 && (
          <div className="bg-[#EFF4FF] rounded-2xl md:rounded-3xl lg:rounded-[40px] p-4 md:p-8 lg:p-16 overflow-hidden md:h-[550px] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
              <div ref={contentRef1} className="max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 mb-3 md:mb-4 lg:mb-5">
                  <div className="inline-block">{tabsConfig[0].icon}</div>
                  <h3 className="text-xs md:text-sm lg:text-lg font-medium text-[#213781] uppercase tracking-wide">
                    {tabsConfig[0].label}
                  </h3>
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#213781] mb-4 md:mb-5 lg:mb-6 leading-tight">
                  {tabsConfig[0].title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 md:mb-7 lg:mb-8 font-roboto">
                  {tabsConfig[0].description}
                </p>
                <button
                  onClick={() => router.push(tabsConfig[0].href)}
                  className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
                >
                  {tabsConfig[0].cta}
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div
                ref={imageRef1}
                className="relative h-full flex justify-center lg:justify-end mt-6 md:mt-8 lg:mt-0 min-h-[350px]"
              >
                <div className="relative w-full h-full max-h-[350px] md:max-h-[400px] md:max-h-[450px] lg:max-h-[500px]">
                  <img
                    src={tabsConfig[0].image}
                    alt="World Map"
                    className="w-full h-full object-contain"
                  />
                  {card1Talents.map((talent, index) => (
                    <div
                      key={index}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      className="absolute bg-white rounded-lg p-1 md:p-1.5 shadow-md border border-gray-100 min-w-[80px] md:min-w-[90px] lg:min-w-[100px] z-10"
                      style={{
                        top: talent.position.top as string | undefined,
                        left: talent.position.left as string | undefined,
                        right: talent.position.right as string | undefined,
                        bottom: talent.position.bottom as string | undefined,
                      }}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden border border-gray-100 mb-1">
                          <img
                            src={talent.image}
                            alt={talent.name}
                            className={`w-full h-full object-cover ${talent.name === "Adam Lee" ? "object-[center_30%]" : "object-top"}`}
                          />
                        </div>
                        <h4 className="text-[9px] md:text-[10px] lg:text-[11px] text-gray-900 mb-0.5 leading-tight">
                          {talent.name}
                        </h4>
                        <div
                          className={`${talent.statusColor} text-white text-[8px] md:text-[9px] px-1 md:px-1.5 py-0.5 rounded-full flex items-center gap-0.5`}
                        >
                          <span className="font-medium leading-tight">
                            {talent.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div className="bg-[#EFF4FF] rounded-2xl md:rounded-3xl lg:rounded-[40px] p-4 md:p-8 lg:p-16 overflow-hidden md:h-[550px] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
              <div ref={contentRef2} className="max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 mb-3 md:mb-4 lg:mb-5">
                  <div className="inline-block">{tabsConfig[1].icon}</div>
                  <h3 className="text-xs md:text-sm lg:text-lg font-medium text-[#213781] uppercase tracking-wide">
                    {tabsConfig[1].label}
                  </h3>
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#213781] mb-4">
                  {tabsConfig[1].title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 font-roboto">
                  {tabsConfig[1].description}
                </p>
                <button
                  onClick={() => router.push(tabsConfig[1].href)}
                  className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
                >
                  {tabsConfig[1].cta}
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div
                ref={imageRef2}
                className="relative h-full flex justify-center lg:justify-end mt-6"
              >
                <div className="w-full max-w-md animate-float">
                  <DashboardWidget />
                </div>
                <div className="absolute -left-4 md:-left-12 lg:-left-20 bottom-2 md:bottom-5 bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 p-2 md:p-4 z-20 min-w-[140px] md:min-w-[180px] lg:min-w-[200px] animate-float-delayed">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-2 md:mb-3">
                    <Lock className="w-3 h-3 md:w-4 md:h-4 text-gray-600" />
                    <h3 className="text-[10px] md:text-sm text-gray-900">
                      Local laws and taxes
                    </h3>
                  </div>
                  <button className="w-full cursor-default bg-[#213781] hover:bg-[#1a2b6d] text-white text-[10px] md:text-xs font-semibold px-2.5 md:px-4 py-1.5 md:py-2.5 rounded-md md:rounded-lg flex items-center justify-center gap-1.5 md:gap-2">
                    <Settings className="w-3 h-3 md:w-4 md:h-4" />
                    See more
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div className="bg-[#EFF4FF] rounded-2xl md:rounded-3xl lg:rounded-[40px] p-4 md:p-8 lg:p-16 overflow-hidden md:h-[550px] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
              <div ref={contentRef3} className="max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 mb-3 md:mb-4 lg:mb-5">
                  <div className="inline-block">{tabsConfig[2].icon}</div>
                  <h3 className="text-xs md:text-sm lg:text-lg font-medium text-[#213781] uppercase tracking-wide">
                    {tabsConfig[2].label}
                  </h3>
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#213781] mb-4 md:mb-5 lg:mb-6 leading-tight">
                  {tabsConfig[2].title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 md:mb-7 lg:mb-8 font-roboto">
                  {tabsConfig[2].description}
                </p>
                <button
                  onClick={() => router.push(tabsConfig[2].href)}
                  className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
                >
                  {tabsConfig[2].cta}
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div
                ref={imageRef3}
                className="relative h-full flex justify-center lg:justify-end mt-6 md:mt-8 lg:mt-0"
              >
                <div className="relative w-full h-full max-h-[350px] md:max-h-[400px] md:max-h-[450px] lg:max-h-full">
                  <img
                    src={tabsConfig[2].image}
                    alt={tabsConfig[2].title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div
                    ref={(el) => {
                      outsourcingWidgetRefs.current[0] = el;
                    }}
                    className="absolute top-2 right-1 md:top-4 md:right-0 bg-white p-1 md:p-2 rounded-lg md:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 min-w-[90px] md:min-w-[140px]"
                  >
                    <p className="text-black text-[8px] md:text-xs">
                      Speed to hire
                    </p>
                    <div className="flex items-baseline gap-1.5 md:gap-3">
                      <div className="flex flex-row items-center gap-0.5 md:gap-1">
                        <span className="text-xs md:text-lg text-gray-900">
                          150
                        </span>
                        <span className="text-[7px] md:text-[11px] text-green-600 font-semibold uppercase">
                          filled
                        </span>
                      </div>
                      <div className="flex flex-row items-center gap-0.5 md:gap-1">
                        <span className="text-xs md:text-lg text-gray-900">
                          121
                        </span>
                        <span className="text-[7px] md:text-[11px] text-blue-600 font-semibold uppercase">
                          open
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      outsourcingWidgetRefs.current[1] = el;
                    }}
                    className="absolute top-[30%] left-2 md:-left-4 lg:-left-12 bg-white p-1 md:p-2 rounded-lg md:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 min-w-[100px] md:min-w-[140px]"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="text-[8px] md:text-xs text-gray-900">
                        Project Completed
                      </h4>
                    </div>
                    <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-0">
                      <TrendingUp className="w-2.5 h-2.5 md:w-4 md:h-4 text-[#213781]" />
                      <span className="text-[#213781] text-xs md:text-lg">
                        21%
                      </span>
                    </div>
                    <div className="w-full h-3 md:h-6">
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 100 30"
                        fill="none"
                      >
                        <path
                          d="M2 25 C 10 25, 15 15, 25 18 C 35 21, 40 10, 50 12 C 60 14, 65 5, 75 8 C 85 11, 90 2, 98 2"
                          stroke="#213781"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d="M2 25 C 10 25, 15 15, 25 18 C 35 21, 40 10, 50 12 C 60 14, 65 5, 75 8 C 85 11, 90 2, 98 2 L 98 30 L 2 30 Z"
                          fill="url(#gradientBlue)"
                          opacity="0.2"
                        />
                        <defs>
                          <linearGradient
                            id="gradientBlue"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#213781" />
                            <stop
                              offset="100%"
                              stopColor="#ffffff"
                              stopOpacity="0"
                            />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      outsourcingWidgetRefs.current[2] = el;
                    }}
                    className="absolute bottom-4 right-4 md:-bottom-6 md:right-10 bg-white p-1 md:p-2 rounded-lg md:rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 w-[100px] h-[60px] md:w-[160px] md:h-[100px] flex items-end justify-center gap-1 md:gap-2 pb-1 md:pb-2"
                  >
                    <div className="flex flex-col items-center gap-0.5 md:gap-1 w-full">
                      <div className="w-full flex justify-center items-end gap-1 md:gap-2 h-[35px] md:h-[60px]">
                        <div className="w-2 md:w-3 bg-[#213781] h-[40%] rounded-t-sm" />
                        <div className="w-2 md:w-3 bg-blue-200 h-[80%] rounded-t-sm" />
                        <div className="w-2 md:w-3 bg-blue-400 h-[60%] rounded-t-sm" />
                        <div className="w-2 md:w-3 bg-blue-600 h-[50%] rounded-t-sm" />
                      </div>
                      <div className="w-full flex justify-center gap-1 md:gap-2 border-t border-gray-100 pt-0.5 md:pt-1">
                        <span className="text-[7px] md:text-[9px] text-gray-800">
                          EOT
                        </span>
                        <span className="text-[7px] md:text-[9px] text-gray-800">
                          O-S
                        </span>
                        <span className="text-[7px] md:text-[9px] text-gray-800">
                          A-B
                        </span>
                        <span className="text-[7px] md:text-[9px] text-gray-800">
                          C-D
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="bg-[#EFF4FF] rounded-2xl md:rounded-3xl lg:rounded-[40px] p-4 md:p-8 lg:p-16 overflow-hidden md:h-[550px] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full">
              <div ref={contentRef4} className="max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center gap-2 mb-3 md:mb-4 lg:mb-5">
                  <div className="inline-block">{tabsConfig[3].icon}</div>
                  <h3 className="text-xs md:text-sm lg:text-lg font-medium text-[#213781] uppercase tracking-wide">
                    {tabsConfig[3].label}
                  </h3>
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl text-[#213781] mb-4 font-semibold">
                  {tabsConfig[3].title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 font-roboto">
                  {tabsConfig[3].description}
                </p>
                <button
                  onClick={() => router.push(tabsConfig[3].href)}
                  className="group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#213781] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-lg shadow-blue-900/20 hover:bg-[#1a2b6d] hover:shadow-xl hover:shadow-blue-900/30 transition-all duration-300 hover:scale-105"
                >
                  {tabsConfig[3].cta}
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div
                ref={imageRef4}
                className="relative h-full flex justify-center lg:justify-start mt-6 items-center"
              >
                <div className="relative w-full max-w-md flex flex-col gap-4">
                  <div
                    ref={timelineRef}
                    className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 relative z-10"
                  >
                    <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg w-12 h-12 flex-shrink-0">
                      <span className="text-lg text-gray-900 leading-none">
                        20
                      </span>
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
                          <p className="text-[10px] text-gray-800">
                            Review inputs
                          </p>
                          <p className="text-[9px] text-gray-400">By May 10</p>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center mb-1 ring-4 ring-white">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                          <p className="text-[10px] text-gray-800">
                            Approve payroll
                          </p>
                          <p className="text-[9px] text-gray-400">By May 23</p>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="w-4 h-4 rounded-full border-2 border-green-500 bg-white flex items-center justify-center mb-1 ring-4 ring-white">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          </div>
                          <p className="text-[10px] text-gray-800">
                            Pay employees
                          </p>
                          <p className="text-[9px] text-gray-400">By May 26</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    ref={payrollRef}
                    className="w-full bg-white rounded-3xl p-4 shadow-sm border border-gray-100 relative z-10"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <ChevronLeft className="w-4 h-4 text-gray-400" />
                        <h3 className="text-lg text-gray-900">
                          Payroll Breakdown
                        </h3>
                      </div>
                      <div className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                        <HelpCircle className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="flex items-start gap-3 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-green-100 overflow-hidden flex-shrink-0">
                        <img
                          src="/images/hero/talent/david.png"
                          alt="Employee"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl text-gray-900 mb-1">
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
                    <div className="bg-gray-50 rounded-2xl p-3 mb-5">
                      <div className="grid grid-cols-3 gap-y-6 gap-x-1.5">
                        {[
                          {
                            color: "bg-indigo-500",
                            val: "$43,452.11",
                            label: "Salary",
                          },
                          {
                            color: "bg-lime-400",
                            val: "$5,035.83",
                            label: "Benefits",
                          },
                          {
                            color: "bg-yellow-400",
                            val: "$3,435.34",
                            label: "Incentives",
                          },
                          {
                            color: "bg-indigo-500",
                            val: "$5,035.83",
                            label: "Expenses",
                          },
                          {
                            color: "bg-sky-400",
                            val: "$1,035.83",
                            label: "Other",
                          },
                          {
                            color: "bg-rose-300",
                            val: "$2,477.20",
                            label: "Pension",
                          },
                        ].map((item, i) => (
                          <div key={i}>
                            <div className="flex items-center gap-1.5 mb-1">
                              <div
                                className={`w-2 h-2 rounded-full ${item.color}`}
                              />
                              <span className="text-xs text-gray-900">
                                {item.val}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-500 pl-3.5">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-4 py-2 bg-green-700 text-white text-xs rounded-full flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5" />
                        Learn More
                      </div>
                      <div className="px-4 py-2 border border-gray-200 text-green-800 text-xs rounded-full flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" />
                        Mark as viewed
                      </div>
                    </div>
                  </div>
                  <div
                    ref={invoicesWidgetRef}
                    className="absolute top-[18%] hidden md:block -right-20 w-[240px] bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 z-30 p-2"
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
                      <div className="grid grid-cols-[1.5fr_1fr_1.2fr] text-[7px] text-gray-500 uppercase tracking-wide px-0.5">
                        <div className="flex items-center gap-0.5">
                          CONTRACTOR NAME{" "}
                          <ArrowRight className="w-1 h-1 rotate-90" />
                        </div>
                        <div className="whitespace-nowrap">DUE DATE</div>
                        <div className="text-right whitespace-nowrap">
                          PAYMENT REFERENCE
                        </div>
                      </div>
                      {/* Row 1 */}
                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1 w-[42%]">
                          <div className="w-5 h-5 rounded-full bg-pink-100 overflow-hidden flex-shrink-0">
                            <img
                              src="/images/hero/talent/emily.png"
                              alt="Carla"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-900">
                              Carla Mars
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 w-[35%]">
                          <span className="bg-rose-100 text-rose-700 text-[7px] px-0.5 py-0.5 rounded">
                            COR
                          </span>
                          <span className="text-[8px] text-gray-600">
                            Oct 24, 2025
                          </span>
                        </div>
                        <div className="text-right text-[9px] text-gray-900 flex-1">
                          96,000 GBP
                        </div>
                      </div>
                      {/* Row 2 */}
                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1 w-[42%]">
                          <div className="w-5 h-5 rounded-full bg-blue-100 overflow-hidden flex-shrink-0">
                            <img
                              src="/images/hero/talent/david.png"
                              alt="Paul"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-900">
                              Paul James
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 w-[35%]">
                          <span className="bg-rose-100 text-rose-700 text-[7px] px-0.5 py-0.5 rounded">
                            COR
                          </span>
                          <span className="text-[8px] text-gray-600">
                            Jul 15, 2025
                          </span>
                        </div>
                        <div className="text-right text-[9px] text-gray-900 flex-1">
                          50,000 GBP
                        </div>
                      </div>
                      {/* Row 3 */}
                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1 w-[42%]">
                          <div className="w-5 h-5 rounded-full bg-blue-100 overflow-hidden flex-shrink-0">
                            <img
                              src="/images/hero/talent/adam.png"
                              alt="Lukas"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-900">
                              Lukas Martin
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 w-[35%]">
                          <span className="bg-rose-100 text-rose-700 text-[7px] px-0.5 py-0.5 rounded">
                            COR
                          </span>
                          <span className="text-[8px] text-gray-600">
                            Sep 12, 2025
                          </span>
                        </div>
                        <div className="text-right text-[9px] text-gray-900 flex-1">
                          900.00 GBP
                        </div>
                      </div>
                      {/* Row 4 */}
                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1 w-[42%]">
                          <div className="w-5 h-5 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                            <img
                              src="/images/hero/talent/emily.png"
                              alt="Emma"
                              className="w-full h-full object-cover grayscale"
                            />
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-900">
                              Emma Brown
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 w-[35%]">
                          <span className="bg-rose-100 text-rose-700 text-[7px] px-0.5 py-0.5 rounded">
                            COR
                          </span>
                          <span className="text-[8px] text-gray-600">
                            Dec, 2025
                          </span>
                        </div>
                        <div className="text-right text-[9px] text-gray-900 flex-1">
                          900.00 GBP
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
