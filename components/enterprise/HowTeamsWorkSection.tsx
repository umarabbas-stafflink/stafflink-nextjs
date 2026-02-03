"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, CheckCircle, Clock, Briefcase, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TeamMemberNodeProps {
  image: string;
  role: string;
}

const TeamMemberNode = ({ image, role }: TeamMemberNodeProps) => (
  <div className="flex flex-col items-center relative group z-10">
    <div className="w-20 h-20 md:w-24 md:h-24 rounded-[1.5rem] overflow-hidden shadow-md mb-2 relative z-10 transition-transform duration-500 group-hover:scale-105 border border-gray-100">
      <Image src={image} alt={role} width={96} height={96} className="w-full h-full object-cover" />
    </div>
    <div className="absolute -bottom-2 z-20 bg-[#35063E] text-white text-[10px] md:text-[11px] lg:text-[11px] px-3 py-1.5 rounded-full shadow-sm whitespace-nowrap tracking-wide">
      {role}
    </div>
  </div>
);

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
}

const ProcessStep = ({ number, title, description }: ProcessStepProps) => (
  <div className="process-step flex flex-col items-center text-center max-w-[300px] px-2 opacity-0">
    <div
      className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-5 shadow-lg relative z-10 border-4 border-white"
      style={{
        background: "linear-gradient(180deg, #35063E 0%, #0A0A44 100%)",
      }}
    >
      {number}
    </div>
    <h3 className="text-[#35063E] text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </div>
);

export default function HowTeamsWorkSection() {
  const containerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".header-fade", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });

      tl.from(
        ".content-block",
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.3"
      );

      tl.to(
        ".process-step",
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
        },
        "-=0.2"
      );

      tl.to(
        ".step-arrow",
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
        },
        "<+=0.2"
      );

      gsap.set(".cta-button", { y: 20, opacity: 0 });
      tl.to(
        ".cta-button",
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.2)",
        },
        "-=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full py-12 md:py-16 lg:pb-10 lg:pt-0 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-20">
          <p className="header-fade text-gray-500 text-xs md:text-sm lg:text-sm font-semibold tracking-[0.15em] uppercase mb-4">
            Explore examples of the teams we can build for you
          </p>
          <h2 className="header-fade text-2xl md:text-3xl lg:text-5xl font-extrabold text-[#35063E] tracking-tight">
            How StaffLink Teams Work
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-6 md:mb-28">
          <div className="content-block lg:col-span-5 flex flex-col items-center pt-4">
            <div className="flex flex-col items-center mb-7 relative z-10">
              <div className="w-20 h-20 bg-[#F3E8FF] rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-4 relative z-20">
                <User className="w-9 h-9 text-[#35063E]" strokeWidth={2} />
                <div className="absolute top-0 right-0 bg-[#00A63E] p-1 rounded-full border-2 border-white">
                  <CheckCircle className="w-3 h-3 text-white fill-current" />
                </div>
              </div>
              <div className="bg-[#35063E] text-white text-sm px-6 py-2 rounded-full shadow-md z-20">
                Managed by You
              </div>
              <div className="absolute top-10 left-1/2 -translate-x-1/2 h-[100px] w-[2px] bg-gray-200 -z-10"></div>
            </div>

            <div className="relative w-full max-w-[380px] mb-12">
              <div className="absolute top-[-20px] left-[14%] right-[14%] h-[2px] bg-gray-200"></div>
              <div className="absolute top-[-20px] left-[14%] h-8 w-[2px] bg-gray-200"></div>
              <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 h-8 w-[2px] bg-gray-200"></div>
              <div className="absolute top-[-20px] right-[14%] h-8 w-[2px] bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-3 gap-x-4 md:gap-x-8 gap-y-12 w-full max-w-[420px]">
              <TeamMemberNode
                image="/images/users/developer/people-3.jpg"
                role="UI/UX Designer"
              />
              <TeamMemberNode
                image="/images/users/designer/people-9.jpg"
                role="Product Manager"
              />
              <TeamMemberNode
                image="/images/users/developer/people-1.jpg"
                role="Back-end Engineer"
              />
              <TeamMemberNode
                image="/images/users/developer/people-2.jpg"
                role="DevOps"
              />
              <TeamMemberNode
                image="/images/users/designer/people-5.jpg"
                role="QA Expert"
              />
              <TeamMemberNode
                image="/images/users/developer/people-8.jpg"
                role="Front-end Engineer"
              />
            </div>

            <p className="text-gray-400 text-xs mt-12 font-medium">
              Example of a full-stack development team
            </p>
          </div>

          <div className="content-block lg:col-span-7 w-full lg:pl-8">
            <div className="relative bg-[#FAF5FF] rounded-[2rem] p-8 lg:p-10 shadow-xl shadow-purple-900/5 border border-purple-50/50">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-2xl overflow-hidden mb-5 border-4 border-white shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/images/users/designer/people-4.jpg"
                    alt="Michael Anderson"
                    width={112}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-xl md:text-2xl lg:text-2xl font-medium text-[#35063E] mb-2 tracking-tight">
                  Michael Anderson
                </h3>

                <div className="flex items-center gap-1.5 mb-6 bg-white/60 px-3 py-1 rounded-full border border-purple-100/50">
                  <CheckCircle
                    className="w-4 h-4 text-[#00A63E] fill-[#00A63E]"
                    stroke="white"
                    strokeWidth={2}
                  />
                  <span className="text-[#00A63E] text-xs md:text-xs lg:text-xs">
                    Verified Expert in Full-Stack Development
                  </span>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg shadow-sm text-xs md:text-sm lg:text-sm text-gray-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#35063E]" />
                    12+ Years of Experience
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg shadow-sm text-xs md:text-sm lg:text-sm text-gray-700 font-medium">
                    <Briefcase className="w-3.5 h-3.5 text-[#35063E]" />
                    Product Manager
                  </div>
                </div>

                <p className="text-gray-600 text-xs md:text-sm lg:text-sm leading-6 mb-8 max-w-lg mx-auto">
                  Michael is a tactical product leader with diverse experience
                  in software engineering, consulting, and product management.
                  He has held multiple leadership roles at high-performing
                  organizations such as Facebook, McKinsey, and Y
                  Combinator-backed startups.
                </p>

                <div className="flex flex-col items-center w-full">
                  <span className="text-gray-400 text-xs font-medium uppercase mb-3">
                    Previously at
                  </span>
                  <div className="flex gap-4 w-full justify-center">
                    <div className="bg-white h-10 px-5 rounded-lg border border-gray-100 shadow-sm flex items-center justify-center min-w-[100px]">
                      <span className="font-medium text-[#111827] text-sm tracking-tight">
                        Meta
                      </span>
                    </div>
                    <div className="bg-white h-10 px-5 rounded-lg border border-gray-100 shadow-sm flex items-center justify-center min-w-[100px]">
                      <span className="font-serif font-medium text-[#111827] text-sm">
                        McKinsey
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex relative flex-col md:flex-row justify-between items-start pt-10">
          <ProcessStep
            number="1"
            title="Align on Goals"
            description="We'll work with you to understand your objectives and goals, so we're aligned with your vision from the start."
          />
          <div className="step-arrow hidden md:flex flex-1 h-[100px] items-center justify-center relative -top-4 opacity-0 scale-x-0 origin-left">
            <div className="w-full h-[1px] bg-gray-200 relative">
              <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
          <ProcessStep
            number="2"
            title="Assemble Your Team"
            description="We'll curate a team from our network of 10,000+ vetted developers, designers, and product managers."
          />
          <div className="step-arrow hidden md:flex flex-1 h-[100px] items-center justify-center relative -top-4 opacity-0 scale-x-0 origin-left">
            <div className="w-full h-[1px] bg-gray-200 relative">
              <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
          <ProcessStep
            number="3"
            title="Kick Off Your Project"
            description="Start working with your team immediately. Enjoy a risk-free trial period: if you're not satisfied, you won't be charged."
          />
        </div>

        <div className="text-center mt-10 mb-10">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="cta-button group inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#35063E] text-white text-sm md:text-base lg:text-base font-medium rounded-full transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-xl"
            style={{
              boxShadow:
                "0 20px 25px -5px rgba(53, 6, 62, 0.3), 0 8px 10px -6px rgba(53, 6, 62, 0.2)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0A0A44";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#35063E";
            }}
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
