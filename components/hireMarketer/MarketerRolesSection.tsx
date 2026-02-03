"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  Search,
  PenTool,
  BarChart3,
  Mail,
  Share2,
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
    icon: <TrendingUp className="w-6 h-6" />,
    title: "CRM & Automation Expert",
    description: "Automate workflows. Implement AI solutions.",
    count: "5 Specializations",
    specializations: [
      { icon: "H", title: "HubSpot Specialist", description: "CRM setup, automation workflows, and lead management." },
      { icon: "S", title: "Salesforce Expert", description: "Custom objects, flows, and sales process optimization." },
      { icon: "M", title: "Marketing Automation", description: "Email campaigns, lead nurturing, and scoring." },
      { icon: "Z", title: "Zapier Integration", description: "Workflow automation and app integrations." },
      { icon: "M", title: "Mailchimp Pro", description: "Email marketing automation and segmentation." },
    ],
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Media Expert",
    description: "Maximize ad ROI. Manage ad budgets.",
    count: "4 Specializations",
    specializations: [
      { icon: "G", title: "Google Ads Specialist", description: "Search, display, and shopping campaign optimization." },
      { icon: "F", title: "Facebook Ads Manager", description: "Meta advertising and audience targeting." },
      { icon: "L", title: "LinkedIn Ads Expert", description: "B2B lead generation and professional targeting." },
      { icon: "T", title: "TikTok Ads Specialist", description: "Video ad creation and Gen Z audience engagement." },
    ],
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "SEO Specialist",
    description: "Improve rankings and traffic. Optimize website performance.",
    count: "6 Specializations",
    specializations: [
      { icon: "T", title: "Technical SEO", description: "Site speed, crawlability, and technical audits." },
      { icon: "C", title: "Content SEO", description: "Keyword research and content optimization." },
      { icon: "L", title: "Link Building", description: "Outreach strategies and backlink acquisition." },
      { icon: "L", title: "Local SEO", description: "Google Business Profile and local rankings." },
      { icon: "E", title: "E-commerce SEO", description: "Product page optimization and category structure." },
      { icon: "A", title: "SEO Analytics", description: "Rank tracking, reporting, and performance analysis." },
    ],
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Content & Graphic Associate",
    description: "Create engaging content. Design impactful visuals.",
    count: "8 Specializations",
    specializations: [
      { icon: "B", title: "Blog Writer", description: "SEO-optimized articles and thought leadership." },
      { icon: "S", title: "Social Media Content", description: "Platform-specific content and engagement strategies." },
      { icon: "V", title: "Video Content Creator", description: "Scripts, editing, and video marketing campaigns." },
      { icon: "G", title: "Graphic Designer", description: "Brand assets, social graphics, and visual identity." },
      { icon: "I", title: "Infographic Designer", description: "Data visualization and information design." },
      { icon: "E", title: "Email Designer", description: "Responsive email templates and campaigns." },
      { icon: "W", title: "Web Content Writer", description: "Landing pages, product descriptions, and copywriting." },
      { icon: "P", title: "Podcast Producer", description: "Audio content creation and distribution." },
    ],
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Sales Associate",
    description: "Drive sales and close deals. Build client relationships.",
    count: "3 Specializations",
    specializations: [
      { icon: "I", title: "Inside Sales Rep", description: "Phone and email-based sales and lead qualification." },
      { icon: "A", title: "Account Executive", description: "B2B sales cycles and enterprise deal closing." },
      { icon: "S", title: "Sales Development Rep", description: "Lead generation, prospecting, and qualification." },
    ],
  },
  {
    icon: <Share2 className="w-6 h-6" />,
    title: "Marketing Associate",
    description: "Run campaigns & track performance. Analyze data for better strategies.",
    count: "5 Specializations",
    specializations: [
      { icon: "C", title: "Campaign Manager", description: "Multi-channel campaign planning and execution." },
      { icon: "A", title: "Marketing Analyst", description: "Data analysis, reporting, and performance insights." },
      { icon: "G", title: "Growth Marketer", description: "A/B testing, conversion optimization, and scaling." },
      { icon: "E", title: "Event Marketing", description: "Webinar, conference, and event coordination." },
      { icon: "B", title: "Brand Manager", description: "Brand strategy, positioning, and consistency." },
    ],
  },
];

export default function MarketerRolesSection() {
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
          onComplete: () => setOpenIndex(null),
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
            { height: "auto", opacity: 1, duration: 0.5, ease: "power2.out" }
          );
        }
      }, 10);
    }
  };

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".marketer-role-card") as HTMLElement[];
      gsap.set([".marketer-section-header", ...cards], {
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
      tl.to(".marketer-section-header", {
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
        <div className="marketer-section-header max-w-3xl mx-auto text-center mb-12 md:mb-16 opacity-0">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-900 mb-4 tracking-tight">
            Accelerate Growth With Expert Marketing Talent
          </h2>
          <p className="text-[#6B7280] text-sm md:text-base lg:text-base">
            Access a wide range of pre-vetted, highly skilled marketing
            specialists to drive your campaigns and grow your brand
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
                    ? "bg-white shadow-md border-purple-200"
                    : "bg-transparent border-transparent"
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                  style={{
                    backgroundColor:
                      mobileActiveIdx === idx ? "#4A1D63" : "#e2e8f0",
                    color: mobileActiveIdx === idx ? "white" : "#64748b",
                  }}
                >
                  {role.icon}
                </div>
                <span
                  className={`text-[10px] font-bold uppercase ${mobileActiveIdx === idx ? "text-purple-900" : "text-slate-400"}`}
                >
                  {role.title.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm min-h-[400px]">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-[#4A1D63]">
                {roles[mobileActiveIdx].title}
              </h3>
              <span className="text-[10px] px-2 py-1 bg-purple-50 text-purple-600 rounded-full font-bold">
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
                      backgroundColor: "#F3E8FF",
                      color: "#4A1D63",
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
            <div key={index} className="marketer-role-card opacity-0">
              <div
                className={`group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 ${
                  openIndex === index ? "rounded-b-none" : ""
                }`}
                style={{
                  borderColor: openIndex === index ? "#C084FC" : undefined,
                }}
                onMouseEnter={(e) => {
                  if (openIndex !== index) {
                    e.currentTarget.style.borderColor = "#C084FC";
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
                      <div className="w-14 h-14 rounded-2xl bg-[#4A1D63] text-white flex items-center justify-center shadow-lg shadow-purple-900/20 group-hover:scale-105 transition-transform duration-300">
                        {role.icon}
                      </div>
                      <div
                        className={`transition-all duration-300 ${
                          openIndex === index ? "rotate-180" : ""
                        }`}
                        style={{
                          color:
                            openIndex === index
                              ? "#9333EA"
                              : "rgb(203 213 225)",
                        }}
                        onMouseEnter={(e) => {
                          if (openIndex !== index) {
                            e.currentTarget.style.color = "#9333EA";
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
                    <h3 className="text-lg md:text-xl lg:text-xl font-medium text-[#4A1D63] mb-2 transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm lg:text-sm leading-relaxed mb-6 h-[46px]">
                      {role.description}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 text-[#4A1D63] text-xs transition-colors duration-300">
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
                              "rgba(243, 232, 255, 0.5)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm"
                            style={{
                              backgroundColor: "#F3E8FF",
                              color: "#4A1D63",
                            }}
                          >
                            {spec.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4
                              className="text-sm font-medium mb-1"
                              style={{ color: "#4A1D63" }}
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
            className="inline-flex items-center justify-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 bg-[#4A1D63] text-white text-sm md:text-base lg:text-base font-medium rounded-full shadow-xl shadow-purple-900/20 hover:scale-105 transition-all duration-300"
          >
            Hire Marketers
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
