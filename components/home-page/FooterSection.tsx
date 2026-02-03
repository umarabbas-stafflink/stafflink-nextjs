"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Linkedin, Youtube, Instagram } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const links = {
  solutions: [
    { label: "Out-Staffing", to: "/out-staffing" },
    { label: "Employer of Record", to: "/employer-of-record" },
    { label: "Outsourcing", to: "/outsourcing" },
    { label: "Compliance & Payroll", to: "/compliance" },
  ],
  hireTalent: [
    { label: "Hire Developer", to: "/hire-developer" },
    { label: "Hire Designer", to: "/hire-designer" },
    { label: "Hire Marketer", to: "/hire-marketer" },
  ],
  company: [
    { label: "Blogs", to: "/blogs" },
    { label: "Partnership", to: "/partnership" },
    { label: "Compliance", to: "/compliance-info" },
    { label: "About us", to: "/about" },
  ],
};

export default function FooterSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: containerRef.current, start: "top bottom", toggleActions: "play none none reverse" },
        });
        tl.from(".gsap-footer-cta", { y: 20, opacity: 0, scale: 0.98, duration: 0.4, ease: "power3.out" });
        tl.from(".gsap-footer-col", { y: 15, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power2.out" }, "-=0.2");
        tl.from(".gsap-copyright", { opacity: 0, duration: 0.3 }, "-=0.2");
      });
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: containerRef.current, start: "top 80%", end: "bottom center", toggleActions: "play none none reverse" },
        });
        tl.from(".gsap-footer-cta", { y: 50, opacity: 0, scale: 0.95, duration: 1, ease: "power3.out" });
        tl.from(".gsap-footer-col", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "-=0.5");
        tl.from(".gsap-copyright", { opacity: 0, duration: 1 }, "-=0.5");
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <footer ref={containerRef} className="">
      <div className="bg-white -mt-11">
        <div className="gsap-footer-cta bg-[#213781] rounded-t-[3rem] px-6 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20 text-center text-white relative overflow-hidden shadow-2xl opacity-100">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold mb-6 font-poppins">Ready to make your next hire?</h2>
            <p className="text-purple-200/80 text-sm md:text-base lg:text-lg mb-10 max-w-xl mx-auto font-roboto">
              Join 500+ companies hiring world-class developers, designers, and marketers through Stafflink. Get started today.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
              <Link
                href="/careers"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-white text-[#321b5e] text-sm md:text-base lg:text-base font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg shadow-black/10"
              >
                Join Stafflink
              </Link>
              <button
                onClick={() => router.push("/schedule-demo")}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-transparent border border-white/30 text-white text-sm md:text-base lg:text-base font-medium rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                Book a Demo
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-purple-200/60 font-medium">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400" />No hiring fees</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400" />48-hour matching</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400" />Risk-free trial</div>
            </div>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[800px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />
        </div>

        <div className="bg-white pt-12 md:pt-16 lg:pt-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16 border-b border-gray-100 pb-16">
              <div className="gsap-footer-col col-span-2 opacity-100">
                <Link href="/#hero" className="flex items-center gap-2 mb-6">
                  <img src="/images/logo/smaller-black-logo.png" alt="Stafflink Logo" className="h-7 w-auto" />
                  <span className="text-gray-900 font-bold text-4xl">Stafflink</span>
                </Link>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-8 max-w-xs font-roboto">
                  Connecting companies with world-class remote talent since 2020. We make global hiring simple and compliant.
                </p>
                <div className="flex items-center gap-3">
                  <a href="https://www.linkedin.com/company/stafflinkofficial/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-[#321b5e] transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://www.youtube.com/@Stafflinkofficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-[#321b5e] transition-all duration-300">
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/stafflinkofficial?igsh=MXZjdG94bWE0aDFsNw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-[#321b5e] transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="gsap-footer-col">
                <h4 className="font-semibold text-[#111827] mb-6">Solutions</h4>
                <ul className="space-y-4">
                  {links.solutions.map((link) => (
                    <li key={link.label}>
                      <Link href={link.to} className="text-[#6B7280] text-xs md:text-sm lg:text-sm hover:text-[#321b5e] transition-colors text-left block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gsap-footer-col">
                <h4 className="font-semibold text-[#111827] mb-6">Hire Talent</h4>
                <ul className="space-y-4">
                  {links.hireTalent.map((link) => (
                    <li key={link.label}>
                      <Link href={link.to} className="text-[#6B7280] text-xs md:text-sm lg:text-sm hover:text-[#321b5e] transition-colors text-left block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gsap-footer-col">
                <h4 className="font-semibold text-[#111827] mb-6">Company</h4>
                <ul className="space-y-4">
                  {links.company.map((link) => (
                    <li key={link.label}>
                      <Link href={link.to} className="text-[#6B7280] text-xs md:text-sm lg:text-sm hover:text-[#321b5e] transition-colors text-left block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gsap-footer-col">
                <h4 className="font-semibold text-[#111827] mb-6">For Enterprises</h4>
                <ul className="space-y-4">
                  <li>
                    <button onClick={() => router.push("/enterprises")} className="text-[#6B7280] text-xs md:text-sm lg:text-sm hover:text-[#321b5e] transition-colors text-left">
                      For Enterprises
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#1B1B1B] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="gsap-copyright flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 py-6">
              <p className="text-gray-400">© 2025 Stafflink. All rights reserved.</p>
              <div className="flex items-center gap-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
