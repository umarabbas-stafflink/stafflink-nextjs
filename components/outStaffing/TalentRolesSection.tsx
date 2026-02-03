"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Palette, Megaphone, Code2 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const roles = [
  {
    id: "developers",
    title: "Developers",
    badge: "6+",
    badgeBg: "bg-[#DAE2FB]",
    badgeText: "text-blue-700",
    primaryColor: "text-[#213781]",
    bgColor: "bg-[#DAE2FB]",
    dotColor: "bg-[#213781]",
    iconBg: "bg-[#213781]",
    image: "/images/out-staffing/hire-exceptional-talent/developers.png",
    skills: ["Full-Stack", "Frontend", "Backend", "Mobile", "DevOps", "QA Engineers"],
    cta: "Explore developers",
    href: "/hire-developer",
    icon: Code2,
  },
  {
    id: "designers",
    title: "Designers",
    badge: "6+",
    badgeBg: "bg-[#F3E9FE]",
    badgeText: "text-[#4A1D6E]",
    primaryColor: "text-[#4A1D6E]",
    bgColor: "bg-[#F3E9FE]",
    dotColor: "bg-[#4A1D6E]",
    iconBg: "bg-[#4A1D6E]",
    image: "/images/out-staffing/hire-exceptional-talent/designers.png",
    skills: ["UI/UX", "Product Design", "Graphic Design", "Brand Design", "Motion Design", "3D Artists"],
    cta: "Explore designers",
    href: "/hire-designer",
    icon: Palette,
  },
  {
    id: "marketers",
    title: "Marketers",
    badge: "6+",
    badgeBg: "bg-[#CFEADF]",
    badgeText: "text-[#306657]",
    primaryColor: "text-[#306657]",
    bgColor: "bg-[#CFEADF]",
    dotColor: "bg-[#FF6900]",
    iconBg: "bg-[#306657]",
    image: "/images/out-staffing/hire-exceptional-talent/marketers.png",
    skills: ["Digital Marketing", "Content Strategy", "SEO/SEM", "Social Media", "Growth Hacking", "Analytics"],
    cta: "Explore marketers",
    href: "/hire-marketer",
    icon: Megaphone,
  },
];

export default function TalentRolesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);

  useGSAP(
    () => {
      gsap.set(".section-title", { y: 20, opacity: 0 });
      gsap.set(".section-subtitle", { y: 20, opacity: 0 });
      gsap.set(cardRefs.current, { y: 40, opacity: 0, scale: 0.95 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".section-title", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      })
        .to(
          ".section-subtitle",
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.3"
        )
        .to(
          cardRefs.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.4"
        );

      const handlers: Array<{ card: HTMLElement; enter: () => void; leave: () => void }> = [];
      cardRefs.current.forEach((card) => {
        if (!card) return;
        const handleEnter = () => {
          gsap.to(card, { y: -8, scale: 1.02, duration: 0.3, ease: "power2.out" });
        };
        const handleLeave = () => {
          gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
        };
        card.addEventListener("mouseenter", handleEnter);
        card.addEventListener("mouseleave", handleLeave);
        handlers.push({ card, enter: handleEnter, leave: handleLeave });
      });

      return () => {
        handlers.forEach(({ card, enter, leave }) => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
        });
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white pb-12 md:py-16 lg:pb-28 lg:pt-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="section-title text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] mb-3 sm:mb-4">
            Hire Exceptional Talent Across All Roles
          </h2>
          <p className="section-subtitle text-base sm:text-lg font-normal text-[#6B7280] max-w-2xl mx-auto">
            From developers to marketers, find the perfect fit for your team.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-8">
          {roles.map((role, index) => {
            const IconComponent = role.icon;
            return (
              <div
                key={role.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => router.push(role.href)}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden flex flex-col will-change-transform cursor-pointer"
              >
                <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gray-100">
                  <img
                    src={role.image}
                    alt={role.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div
                    className={`absolute bottom-4 right-4 ${role.iconBg} w-10 h-10 sm:w-12 sm:h-12 rounded-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 ease-out`}
                  >
                    {role.id === "developers" ? (
                      <span className="text-white text-lg sm:text-xl font-bold">
                        {"< >"}
                      </span>
                    ) : (
                      <IconComponent className="text-white" size={20} />
                    )}
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3
                      className={`text-xl sm:text-2xl font-medium ${role.primaryColor} group-hover:scale-105 transition-transform duration-300 inline-block`}
                    >
                      {role.title}
                    </h3>
                    <div
                      className={`${role.badgeBg} ${role.badgeText} px-2.5 py-1 rounded-full text-xs sm:text-sm font-semibold`}
                    >
                      {role.badge}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-6 flex-1">
                    {role.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className={`${role.bgColor} rounded-lg px-3 py-2 flex items-center gap-2 border border-transparent transition-opacity duration-300`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${role.dotColor} shrink-0`}
                        />
                        <span
                          className={`text-xs sm:text-sm ${role.primaryColor} font-medium truncate`}
                        >
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(role.href);
                    }}
                    className="group/btn w-full mt-auto flex items-center justify-center gap-2 px-4 py-3 bg-white border-t border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
                  >
                    <span
                      className={`text-sm sm:text-sm font-semibold ${role.primaryColor}`}
                    >
                      {role.cta}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300 ${role.primaryColor}`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:hidden">
          <div className="flex p-1.5 bg-gray-100 rounded-2xl mb-6 shadow-inner">
            {roles.map((role, i) => {
              const IconComponent = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveTab(i)}
                  className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all duration-300 ${
                    activeTab === i ? "bg-white shadow-md scale-100" : "opacity-50 scale-95"
                  }`}
                >
                  <div
                    className={`mb-1 p-1.5 rounded-lg ${activeTab === i ? role.iconBg : "bg-transparent"}`}
                  >
                    <IconComponent
                      size={16}
                      className={activeTab === i ? "text-white" : "text-gray-400"}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-black uppercase tracking-widest ${activeTab === i ? "text-gray-900" : "text-gray-500"}`}
                  >
                    {role.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative h-44 overflow-hidden">
              <img
                src={roles[activeTab].image}
                className="w-full h-full object-cover"
                alt={roles[activeTab].title}
              />
              <div
                className={`absolute top-4 right-4 ${roles[activeTab].badgeBg} ${roles[activeTab].badgeText} px-3 py-1 rounded-full text-[10px] font-black`}
              >
                {roles[activeTab].badge} SPECIALTIES
              </div>
            </div>

            <div className="p-8">
              <h3
                className={`text-2xl font-bold mb-4 ${roles[activeTab].primaryColor}`}
              >
                {roles[activeTab].title}
              </h3>

              <div className="grid grid-cols-2 gap-2 mb-8">
                {roles[activeTab].skills.map((skill, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 ${roles[activeTab].bgColor} p-3 rounded-xl`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${roles[activeTab].dotColor}`}
                    />
                    <span
                      className={`text-xs font-bold ${roles[activeTab].primaryColor}`}
                    >
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => router.push(roles[activeTab].href)}
                className={`w-full py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 ${roles[activeTab].iconBg}`}
              >
                {roles[activeTab].cta} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
