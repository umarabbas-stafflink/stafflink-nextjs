"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Flag, Globe, FileCheck } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "outstaffing",
    title: "Out-staffing",
    description:
      "Hire pre-vetted developers, designers, and marketers who seamlessly integrate with your team.",
    icon: Flag,
    iconBg: "#213781",
    iconColor: "#4A1D6E",
    cta: "Learn More",
    href: "/out-staffing",
  },
  {
    id: "eor",
    title: "Employer of Record",
    description:
      "Hire globally without setting up local entities. We become the legal employer while you manage the talent.",
    icon: Globe,
    iconBg: "#4A1D6E",
    iconColor: "#4A1D6E",
    cta: "Learn More",
    href: "/employer-of-record",
  },
  {
    id: "compliance",
    title: "Compliance & Payroll",
    description:
      "Centralized payroll and compliance management across 150+ countries with zero risk and penalties.",
    icon: FileCheck,
    iconBg: "#306657",
    iconColor: "#4A1D6E",
    cta: "Learn More",
    href: "/compliance",
  },
];

const ExploreMoreServicesOutsourcingSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      gsap.set(".services-title", { y: 30, opacity: 0 });
      gsap.set(".services-subtitle", { y: 20, opacity: 0 });
      gsap.set(".gsap-service-card", { y: 50, opacity: 0, scale: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".services-title", {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      })
        .to(
          ".services-subtitle",
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .to(
          ".gsap-service-card",
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.3"
        );

      const cards = gsap.utils.toArray<HTMLElement>(".gsap-service-card");
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -6,
            scale: 1.01,
            duration: 0.4,
            ease: "power2.out",
          });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { y: 0, scale: 1, duration: 0.4, ease: "power2.out" });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:py-28 lg:pb-40 lg:pt-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="services-title text-2xl md:text-4xl font-bold text-[#111827] mb-4">
            Explore More Services
          </h2>
          <p className="services-subtitle text-base text-[#6B7280] max-w-2xl mx-auto">
            Discover other ways StaffLink can help you build and manage your
            global team.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => router.push(service.href)}
                className="gsap-service-card bg-[#F9FAFB] rounded-xl p-8 shadow-md border border-gray-100 flex flex-col will-change-transform cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
                  style={{
                    backgroundColor: service.iconBg,
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-medium text-[#111827] mb-4">
                  {service.title}
                </h3>
                <p className="text-sm text-[#6B7280] font-light mb-6 flex-1">
                  {service.description}
                </p>
                <div
                  className="inline-flex items-center gap-2 font-medium text-sm transition-colors group"
                  style={{ color: service.iconColor }}
                >
                  {service.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden">
          <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory pb-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  onClick={() => router.push(service.href)}
                  className="gsap-service-card flex-shrink-0 w-[85%] snap-center bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between h-[340px] shadow-sm active:scale-95 transition-transform"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg"
                      style={{ backgroundColor: service.iconBg }}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-200/50">
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: service.iconColor }}
                    >
                      {service.cta}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ArrowRight
                        size={14}
                        style={{ color: service.iconColor }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreMoreServicesOutsourcingSection;
