"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  Users,
  Clock,
  Shield,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const WorkplacesSection = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatingRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(".workplaces-header", { y: 30, opacity: 0 });
      gsap.set(imageRefs.current, { y: 30, opacity: 0, scale: 0.95 });
      gsap.set(floatingRefs.current, { y: 20, opacity: 0, scale: 0.9 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.to(".workplaces-header", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          imageRefs.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          floatingRefs.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.7)",
          },
          "-=0.4"
        );

      if (typeof window !== "undefined" && window.innerWidth > 1024) {
        floatingRefs.current.forEach((ref, index) => {
          if (ref) {
            gsap.to(ref, {
              y: index % 2 === 0 ? -8 : 8,
              duration: 2 + index * 0.3,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          }
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white py-12 md:pt-28 md:pb-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <div className="workplaces-header inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Infrastructure
            </span>
          </div>
          <h2 className="workplaces-header text-3xl md:text-6xl font-bold mb-6">
            Work with Confidence in <br className="hidden md:block" />
            <span className="text-[#213781]">Stafflink Workplaces</span>
          </h2>
          <p className="workplaces-header text-sm md:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Premium offshore workspaces designed for remote teams to thrive.
            ISO-certified facilities with cutting-edge technology.
          </p>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-8 h-[500px]">
          <div
            ref={(el) => { imageRefs.current[0] = el; }}
            className="relative rounded-2xl overflow-hidden shadow-lg h-full"
          >
            <Image
              src="/images/out-sourcing/iso-certified.png"
              alt="ISO"
              fill
              className="object-cover"
            />
            <div
              ref={(el) => { floatingRefs.current[0] = el; }}
              className="absolute top-4 right-4 bg-white rounded-xl px-3 py-2 flex items-center gap-2 shadow-xl border border-gray-100"
            >
              <Shield className="w-4 h-4 text-green-600" />
              <Check className="w-3 h-3 text-green-600" />
              <span className="text-xs font-semibold text-gray-900">
                ISO Certified
              </span>
            </div>
            <div
              ref={(el) => { floatingRefs.current[1] = el; }}
              className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <Building2 className="w-6 h-6 text-[#213781]" />
              <div>
                <p className="text-2xl font-bold text-[#213781]">50+</p>
                <p className="text-xs text-[#213781]">Global Locations</p>
              </div>
            </div>
          </div>

          <div className="grid grid-rows-2 gap-4 h-full">
            <div
              ref={(el) => { imageRefs.current[1] = el; }}
              className="relative rounded-2xl overflow-hidden shadow-lg h-full"
            >
              <Image
                src="/images/out-sourcing/dedicated-workstations.png"
                alt="WS"
                fill
                className="object-cover"
              />
              <div
                ref={(el) => { floatingRefs.current[2] = el; }}
                className="absolute top-4 right-4 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100 flex items-center gap-3"
              >
                <Users className="w-6 h-6 text-[#213781]" />
                <div>
                  <p className="text-2xl font-bold text-[#213781]">500+</p>
                  <p className="text-xs text-[#213781]">Workstations</p>
                </div>
              </div>
            </div>
            <div
              ref={(el) => { imageRefs.current[2] = el; }}
              className="relative rounded-2xl overflow-hidden shadow-lg h-full"
            >
              <Image
                src="/images/out-sourcing/security-support.png"
                alt="Security"
                fill
                className="object-cover"
              />
              <div
                ref={(el) => { floatingRefs.current[3] = el; }}
                className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100 flex items-center gap-3"
              >
                <Clock className="w-6 h-6 text-[#213781]" />
                <div>
                  <p className="text-2xl font-bold text-[#213781]">24/7</p>
                  <p className="text-xs text-[#213781]">Security & Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory pb-6">
            {[
              "/images/out-sourcing/iso-certified.png",
              "/images/out-sourcing/dedicated-workstations.png",
              "/images/out-sourcing/security-support.png",
            ].map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[85%] snap-center relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-gray-100"
              >
                <Image src={img} fill className="object-cover" alt="" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2">
                  <Shield size={12} className="text-green-600" />
                  <span className="text-[10px] font-black uppercase text-gray-900">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 mt-2">
            <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
              <p className="text-xl font-black text-[#213781]">50+</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase">
                Offices
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
              <p className="text-xl font-black text-[#213781]">500+</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase">
                Seats
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
              <p className="text-xl font-black text-[#213781]">24/7</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase">
                Secure
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 text-white text-base font-bold rounded-full shadow-lg hover:scale-105 transition-all"
            style={{ backgroundColor: "#306657" }}
          >
            Explore Workplaces <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WorkplacesSection;
