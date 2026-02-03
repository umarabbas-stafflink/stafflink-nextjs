"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Palette, Megaphone, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DESIGNER_COLOR = "#306657";
const MARKETER_COLOR = "#4A0856";

interface Role {
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Palette;
  color: string;
  href: string;
}

const roles: Role[] = [
  {
    title: "Designers",
    subtitle: "Creative Excellence",
    description:
      "UI/UX wizards, product designers, and graphic artists creating world-class user experiences.",
    icon: Palette,
    color: DESIGNER_COLOR,
    href: "/hire-designer",
  },
  {
    title: "Marketers",
    subtitle: "Growth & Strategy",
    description:
      "Digital strategists, SEO experts, and content creators driving measurable ROI and brand growth.",
    icon: Megaphone,
    color: MARKETER_COLOR,
    href: "/hire-marketer",
  },
];

export default function ExploreMoreRolesSection() {
  const containerRef = useRef<HTMLElement>(null);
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
      const cards = gsap.utils.toArray(".gsap-service-card") as HTMLElement[];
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
            Explore More Roles
          </h2>
          <p className="services-subtitle text-base text-[#6B7280] max-w-2xl mx-auto">
            Beyond engineering, we connect you with the creative and strategic
            minds needed to build a successful digital product.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-12">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <div
                key={index}
                onClick={() => router.push(role.href)}
                className="gsap-service-card group relative bg-white rounded-[2rem] border border-slate-200 p-8 lg:p-10 cursor-pointer overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col will-change-transform"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: role.color }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500"
                      style={{ backgroundColor: role.color }}
                    >
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform duration-300" />
                    </div>
                  </div>
                  <div>
                    <span
                      className="block text-sm font-bold uppercase tracking-wider mb-2"
                      style={{ color: role.color }}
                    >
                      {role.subtitle}
                    </span>
                    <h3 className="text-2xl md:text-3xl lg:text-3xl font-bold text-slate-900 mb-4 group-hover:text-slate-800">
                      {role.title}
                    </h3>
                    <p className="text-slate-500 text-sm md:text-base lg:text-lg leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-8 border-t border-slate-100 flex items-center text-slate-900 font-semibold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out delay-75">
                    Hire {role.title}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden">
          <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory pb-6">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <div
                  key={index}
                  onClick={() => router.push(role.href)}
                  className="gsap-service-card flex-shrink-0 w-[85%] snap-center bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between h-[340px] shadow-sm active:scale-95 transition-transform"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg"
                      style={{ backgroundColor: role.color }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {role.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {role.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200/50">
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: role.color }}
                    >
                      Learn More
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ArrowRight size={14} style={{ color: role.color }} />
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
}
