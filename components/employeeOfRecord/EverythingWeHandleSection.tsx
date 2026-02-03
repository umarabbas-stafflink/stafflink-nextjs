"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  FileText,
  Calculator,
  Heart,
  Scale,
  Users,
  Shield,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  items: string[];
}

const services: Service[] = [
  {
    icon: Building2,
    title: "Legal Entities",
    items: ["Entity setup", "Registration", "Compliance"],
  },
  {
    icon: FileText,
    title: "Employment Contracts",
    items: ["Local contracts", "Amendments", "Terminations"],
  },
  {
    icon: Calculator,
    title: "Payroll & Taxes",
    items: ["Multi-currency", "Tax filing", "Deductions"],
  },
  {
    icon: Heart,
    title: "Benefits Admin",
    items: ["Health insurance", "Pension plans", "Leave management"],
  },
  {
    icon: Scale,
    title: "Legal Compliance",
    items: ["Labor laws", "Regulations", "Audits"],
  },
  {
    icon: Users,
    title: "HR Support",
    items: ["Onboarding", "Offboarding", "Documentation"],
  },
  {
    icon: Shield,
    title: "Risk Management",
    items: ["Liability transfer", "Insurance", "Protection"],
  },
  {
    icon: Briefcase,
    title: "Expense Management",
    items: ["Reimbursements", "Tracking", "Reporting"],
  },
];

interface MobileLayoutProps {
  services: Service[];
}

const MobileLayout = ({ services: svcs }: MobileLayoutProps) => (
  <div className="grid grid-cols-2 gap-3 md:gap-4">
    {svcs.map((service) => {
      const Icon = service.icon;
      return (
        <div
          key={service.title}
          className="gsap-card invisible bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex flex-col items-center text-center"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3 shadow-inner">
            <Icon className="w-5 h-5 text-[#4A1D6E]" />
          </div>
          <h3 className="text-[13px] font-bold text-white leading-tight mb-2">
            {service.title}
          </h3>
          <p className="text-[10px] text-gray-300 line-clamp-2">
            {service.items.join(" • ")}
          </p>
        </div>
      );
    })}
  </div>
);

interface DesktopLayoutProps {
  services: Service[];
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

const DesktopLayout = ({ services: svcs, cardRefs }: DesktopLayoutProps) => (
  <div className="grid lg:grid-cols-4 gap-8">
    {svcs.map((service, index) => {
      const IconComponent = service.icon;
      return (
        <div
          key={service.title}
          ref={(el) => { if (el) cardRefs.current[index] = el; }}
          className="gsap-card invisible will-change-transform bg-white rounded-xl p-6 shadow-lg border border-white/10 hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col"
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
            style={{ backgroundColor: "rgba(74, 29, 110, 0.1)" }}
          >
            <IconComponent className="w-5 h-5" style={{ color: "#4A1D6E" }} />
          </div>
          <h3 className="text-base font-semibold text-[#111827] mb-4">
            {service.title}
          </h3>
          <ul className="space-y-2 mb-6 flex-1">
            {service.items.map((item, itemIndex) => (
              <li
                key={itemIndex}
                className="text-sm text-[#6B7280] flex items-start gap-2"
              >
                <span className="text-[#4A1D6E] font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    })}
  </div>
);

const EverythingWeHandleSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(".section-title", { y: 30, autoAlpha: 0 });
      gsap.set(".section-subtitle", { y: 20, autoAlpha: 0 });
      gsap.set(".gsap-card", { y: 30, autoAlpha: 0, scale: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.to(".section-title", {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          ".section-subtitle",
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          ".gsap-card",
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.6,
            stagger: {
              each: 0.1,
              grid: "auto",
            },
            ease: "power3.out",
          },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full py-12 md:py-16 lg:py-28 overflow-hidden"
      style={{ backgroundColor: "#4A1D63" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="section-title text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 invisible will-change-transform">
            Everything We Handle for You
          </h2>
          <p className="section-subtitle text-sm md:text-base lg:text-base text-gray-300 max-w-2xl mx-auto invisible will-change-transform">
            From legal entities to benefits administration, we manage it all.
          </p>
        </div>

        <div className="block lg:hidden">
          <MobileLayout services={services} />
        </div>
        <div className="hidden lg:block">
          <DesktopLayout services={services} cardRefs={cardRefs} />
        </div>

        <div className="text-center mt-12 md:mt-20">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-[#4A1D6E] text-sm md:text-base font-medium rounded-full shadow-lg hover:bg-gray-50 transition-all duration-300 hover:scale-105"
          >
            Book a Demo
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default EverythingWeHandleSection;
