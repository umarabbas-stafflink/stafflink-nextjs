"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Palette, TrendingUp, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { title: "Developers", description: "Full-stack, frontend, backend, and mobile developers with expertise in modern frameworks.", icon: Code2, linkText: "Hire Developers", href: "/hire-developer", color: "#4A1D6E" },
  { title: "Designers", description: "UI/UX designers and product designers who create beautiful, user-centered experiences.", icon: Palette, linkText: "Hire Designers", href: "/hire-designer", color: "#213781" },
  { title: "Marketing", description: "Digital marketers and growth hackers who drive measurable results for your business.", icon: TrendingUp, linkText: "Hire Marketers", href: "/hire-marketer", color: "#050505" },
];

export default function HireCategoriesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  const handleNavigation = (href: string) => {
    if (href.startsWith("#")) router.push(`/${href}`);
    else router.push(href);
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top 80%", toggleActions: "play none none reverse" },
      });
      tl.from(".gsap-header", { y: 30, opacity: 0, duration: 0.8 });
      tl.from(".gsap-category-card", { y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.2)" }, "-=0.4");
      tl.from(".gsap-mobile-card", { x: 40, opacity: 0, duration: 0.6, stagger: 0.15 }, "-=0.6");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative bg-white py-12 md:py-16 lg:pt-28 lg:pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="gsap-header text-center mb-10 md:mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hire across all categories</h2>
          <p className="text-gray-600 text-sm md:text-lg">Access 10,000+ Vetted Talent in every role to build your complete team</p>
        </div>
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => {
            const IconComponent = cat.icon;
            return (
              <button key={index} onClick={() => handleNavigation(cat.href)} className="gsap-category-card group block h-full text-left w-full">
                <div className="relative bg-white rounded-3xl border border-gray-200 p-8 h-full transition-all duration-500 hover:shadow-xl hover:-translate-y-2 flex flex-col overflow-hidden">
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#4A1D6E] flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 shadow-md">
                    <IconComponent className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#4A1D6E] transition-colors">{cat.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed mb-8 flex-grow">{cat.description}</p>
                  <div className="flex items-center text-[#4A1D6E] font-semibold text-base mt-auto">
                    {cat.linkText}
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="md:hidden">
          <div className="flex overflow-x-auto gap-4 scrollbar-hide snap-x snap-mandatory pb-8 px-2">
            {categories.map((cat, index) => {
              const IconComponent = cat.icon;
              return (
                <div key={index} onClick={() => handleNavigation(cat.href)} className="gsap-mobile-card flex-shrink-0 w-[85%] snap-center bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 flex flex-col justify-between h-[360px]">
                  <div>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ backgroundColor: cat.color }}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{cat.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{cat.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200/50">
                    <span className="font-bold text-gray-900">{cat.linkText}</span>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100">
                      <ArrowRight size={18} style={{ color: cat.color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center gap-1.5 mt-2">
            {categories.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-200" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
