"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Palette,
  PenTool,
  Layers,
  Smartphone,
  Image,
  Layout,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Users,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Specialization {
  icon: string;
  title: string;
  description: string;
}

interface Role {
  icon: React.ReactNode;
  title: string;
  description: string;
  count: string;
  specializations: Specialization[];
}

const roles: Role[] = [
  {
    icon: <Palette className="w-6 h-6" />,
    title: "UI/UX Designer",
    description:
      "Create intuitive interfaces. Design exceptional user experiences.",
    count: "5 Specializations",
    specializations: [
      { icon: "U", title: "UI Designer", description: "Visual design, component libraries, and design systems." },
      { icon: "U", title: "UX Designer", description: "User research, wireframing, and usability testing." },
      { icon: "P", title: "Product Designer", description: "End-to-end product design and strategy." },
      { icon: "I", title: "Interaction Designer", description: "Micro-interactions and user flow optimization." },
      { icon: "M", title: "Mobile Designer", description: "iOS and Android app design and prototyping." },
    ],
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Graphic Designer",
    description: "Create stunning visuals. Design impactful brand assets.",
    count: "4 Specializations",
    specializations: [
      { icon: "B", title: "Brand Designer", description: "Logo design, brand identity, and visual guidelines." },
      { icon: "P", title: "Print Designer", description: "Brochures, posters, and print collateral design." },
      { icon: "P", title: "Packaging Designer", description: "Product packaging and label design." },
      { icon: "I", title: "Illustrator", description: "Custom illustrations and digital artwork." },
    ],
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Web Designer",
    description:
      "Design responsive websites. Create engaging web experiences.",
    count: "6 Specializations",
    specializations: [
      { icon: "W", title: "Website Designer", description: "Responsive web design and landing pages." },
      { icon: "E", title: "E-commerce Designer", description: "Online store design and product page layouts." },
      { icon: "L", title: "Landing Page Designer", description: "High-converting landing page designs." },
      { icon: "W", title: "WordPress Designer", description: "Custom WordPress themes and templates." },
      { icon: "S", title: "Shopify Designer", description: "Shopify store design and customization." },
      { icon: "W", title: "Webflow Designer", description: "Webflow website design and development." },
    ],
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Motion Designer",
    description: "Create engaging animations. Bring designs to life.",
    count: "5 Specializations",
    specializations: [
      { icon: "A", title: "After Effects Expert", description: "Motion graphics and video animations." },
      { icon: "A", title: "Animation Designer", description: "2D and 3D animation and character design." },
      { icon: "V", title: "Video Editor", description: "Video editing and post-production." },
      { icon: "M", title: "Motion Graphics", description: "Animated graphics and visual effects." },
      { icon: "I", title: "Interactive Designer", description: "Interactive prototypes and micro-animations." },
    ],
  },
  {
    icon: <Image className="w-6 h-6" />,
    title: "Visual Designer",
    description: "Create compelling visuals. Design for digital and print.",
    count: "4 Specializations",
    specializations: [
      { icon: "S", title: "Social Media Designer", description: "Social media graphics and content design." },
      { icon: "I", title: "Infographic Designer", description: "Data visualization and information design." },
      { icon: "E", title: "Email Designer", description: "Responsive email templates and campaigns." },
      { icon: "P", title: "Presentation Designer", description: "PowerPoint and Keynote presentation design." },
    ],
  },
  {
    icon: <Layout className="w-6 h-6" />,
    title: "3D Designer",
    description:
      "Create 3D models and renders. Design immersive experiences.",
    count: "3 Specializations",
    specializations: [
      { icon: "3", title: "3D Modeler", description: "3D modeling and texturing for products and scenes." },
      { icon: "R", title: "3D Renderer", description: "Photorealistic 3D rendering and visualization." },
      { icon: "A", title: "AR/VR Designer", description: "Augmented and virtual reality design." },
    ],
  },
];

export default function DesignerRolesSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const dropdownRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const toggleDropdown = (index: number) => {
    if (openIndex === index) {
      const dropdown = dropdownRefs.current[index];
      if (dropdown) {
        gsap.to(dropdown, {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          onComplete: () => {
            setOpenIndex(null);
          },
        });
      }
    } else {
      if (openIndex !== null) {
        const prevDropdown = dropdownRefs.current[openIndex];
        if (prevDropdown) {
          gsap.to(prevDropdown, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.inOut",
          });
        }
      }

      setOpenIndex(index);
      setTimeout(() => {
        const dropdown = dropdownRefs.current[index];
        if (dropdown) {
          gsap.fromTo(
            dropdown,
            { height: 0, opacity: 0 },
            {
              height: "auto",
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
            }
          );
        }
      }, 10);
    }
  };

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".designer-role-card") as HTMLElement[];

      gsap.set([".designer-section-header", ...cards], {
        opacity: 0,
        y: 20,
        filter: "blur(6px)",
        scale: 0.98,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(".designer-section-header", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
      });

      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          scale: 1,
          duration: 0.6,
          stagger: 0.04,
          ease: "power3.out",
        },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-slate-50 py-12 md:py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="designer-section-header max-w-3xl mx-auto text-center mb-12 md:mb-16 opacity-0">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
            Specialized Designers, One Platform
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base lg:text-base">
            From UI/UX to branding, motion design to 3D - explore our
            comprehensive creative talent pool
          </p>
        </div>

        <div className="block lg:hidden">
          <div className="flex overflow-x-auto gap-3 pb-6 no-scrollbar snap-x px-2">
            {roles.map((role, idx) => (
              <button
                key={idx}
                onClick={() => setMobileActiveIdx(idx)}
                className={`snap-center flex flex-col items-center min-w-[90px] p-3 rounded-2xl border transition-all ${
                  mobileActiveIdx === idx
                    ? "bg-white shadow-md border-green-200"
                    : "bg-transparent border-transparent"
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                  style={{
                    backgroundColor:
                      mobileActiveIdx === idx ? "#003731" : "#e2e8f0",
                    color: mobileActiveIdx === idx ? "white" : "#64748b",
                  }}
                >
                  {role.icon}
                </div>
                <span
                  className={`text-[10px] font-bold uppercase ${mobileActiveIdx === idx ? "text-green-900" : "text-slate-400"}`}
                >
                  {role.title.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm min-h-[400px]">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-[#003731]">
                {roles[mobileActiveIdx].title}
              </h3>
              <span className="text-[10px] px-2 py-1 bg-green-50 text-green-600 rounded-full font-bold">
                {roles[mobileActiveIdx].count}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              {roles[mobileActiveIdx].description}
            </p>
            <div className="space-y-4">
              {roles[mobileActiveIdx].specializations.map((spec, sIdx) => (
                <div
                  key={sIdx}
                  className="flex gap-4 p-3 rounded-xl bg-slate-50/50"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs"
                    style={{
                      backgroundColor: "#DCFCE7",
                      color: "#003731",
                    }}
                  >
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">
                      {spec.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      {spec.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <div key={index} className="designer-role-card opacity-0">
              <div
                className={`group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 ${
                  openIndex === index ? "rounded-b-none" : ""
                }`}
                style={{
                  borderColor: openIndex === index ? "#003731" : undefined,
                }}
                onMouseEnter={(e) => {
                  if (openIndex !== index) {
                    e.currentTarget.style.borderColor = "#003731";
                  }
                }}
                onMouseLeave={(e) => {
                  if (openIndex !== index) {
                    e.currentTarget.style.borderColor = "";
                  }
                }}
              >
                <div
                  className="flex flex-col justify-between p-6 cursor-pointer"
                  onClick={() => toggleDropdown(index)}
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#003731] text-white flex items-center justify-center shadow-lg shadow-green-900/20 group-hover:scale-105 transition-transform duration-300">
                        {role.icon}
                      </div>

                      <div
                        className={`transition-all duration-300 ${
                          openIndex === index ? "rotate-180" : ""
                        }`}
                        style={{
                          color:
                            openIndex === index
                              ? "#003731"
                              : "rgb(203 213 225)",
                        }}
                        onMouseEnter={(e) => {
                          if (openIndex !== index) {
                            e.currentTarget.style.color = "#003731";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (openIndex !== index) {
                            e.currentTarget.style.color = "rgb(203 213 225)";
                          }
                        }}
                      >
                        {openIndex === index ? (
                          <ChevronUp className="w-6 h-6" />
                        ) : (
                          <ChevronDown className="w-6 h-6" />
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg md:text-xl lg:text-xl font-medium text-[#003731] mb-2 transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm lg:text-sm leading-relaxed mb-6 h-[46px]">
                      {role.description}
                    </p>
                  </div>

                  <div className="flex items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-[#003731] text-xs transition-colors duration-300">
                      <Users className="w-3.5 h-3.5" />
                      {role.count}
                    </div>
                  </div>
                </div>

                <div
                  ref={(el) => {
                    dropdownRefs.current[index] = el;
                  }}
                  className="overflow-hidden"
                  style={{ height: 0, opacity: 0 }}
                >
                  <div className="bg-white border-t border-slate-200 rounded-b-2xl px-6 pt-0 pb-6">
                    <div className="space-y-3 mt-4">
                      {role.specializations?.map((spec, specIndex) => (
                        <div
                          key={specIndex}
                          className="flex items-start gap-4 mb-4 rounded-xl transition-colors duration-200"
                          style={{ backgroundColor: "transparent" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "rgba(220, 252, 231, 0.5)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm"
                            style={{
                              backgroundColor: "#DCFCE7",
                              color: "#003731",
                            }}
                          >
                            {spec.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4
                              className="text-sm font-medium mb-1"
                              style={{ color: "#003731" }}
                            >
                              {spec.title}
                            </h4>
                            <p className="text-xs text-slate-600 h-[32px]">
                              {spec.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#003731] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-xl shadow-green-900/20 hover:scale-105 transition-all duration-300"
          >
            Hire Designers
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
