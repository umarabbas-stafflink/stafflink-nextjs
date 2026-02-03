"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Code2,
  Server,
  Layers,
  Smartphone,
  BrainCircuit,
  Blocks,
  CloudCog,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Users,
  ArrowRight,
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
    icon: <Code2 className="w-6 h-6" />,
    title: "Frontend Engineering",
    description: "React, Vue, and Angular experts building responsive interfaces.",
    count: "5 Specializations",
    specializations: [
      { icon: "R", title: "React Developer", description: "Component-based UI, hooks, and state management." },
      { icon: "V", title: "Vue.js Developer", description: "Progressive framework for building UIs." },
      { icon: "A", title: "Angular Developer", description: "TypeScript-based framework for enterprise apps." },
      { icon: "N", title: "Next.js Developer", description: "React framework with SSR and SSG capabilities." },
      { icon: "T", title: "TypeScript Developer", description: "Typed JavaScript for scalable applications." },
    ],
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Backend Engineering",
    description: "Node.js, Python, and Java architects for server-side logic.",
    count: "5 Specializations",
    specializations: [
      { icon: "N", title: "Node.js Developer", description: "JavaScript runtime for server-side applications." },
      { icon: "P", title: "Python Developer", description: "Django, Flask, and FastAPI frameworks." },
      { icon: "J", title: "Java Developer", description: "Spring Boot and enterprise applications." },
      { icon: "G", title: "Go Developer", description: "High-performance concurrent systems." },
      { icon: "C", title: "C# Developer", description: ".NET Core and ASP.NET applications." },
    ],
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Full-Stack Engineering",
    description: "Versatile developers bridging UI and server architecture.",
    count: "5 Specializations",
    specializations: [
      { icon: "M", title: "MERN Stack Developer", description: "MongoDB, Express, React, Node.js." },
      { icon: "M", title: "MEAN Stack Developer", description: "MongoDB, Express, Angular, Node.js." },
      { icon: "N", title: "Next.js Full-Stack", description: "React with API routes and server components." },
      { icon: "D", title: "Django Full-Stack", description: "Python Django with React frontend." },
      { icon: "R", title: "Rails Full-Stack", description: "Ruby on Rails with modern frontend." },
    ],
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Development",
    description: "iOS, Android, and React Native experts for mobile apps.",
    count: "5 Specializations",
    specializations: [
      { icon: "i", title: "iOS Developer", description: "Native iOS apps, Apple ecosystem integration." },
      { icon: "A", title: "Android Developer", description: "Native Android apps, Jetpack Compose." },
      { icon: "R", title: "React Native Developer", description: "JS/TS cross-platform apps." },
      { icon: "F", title: "Flutter Developer", description: "Dart-based multi-platform apps." },
      { icon: "M", title: "Mobile QA Engineer", description: "Manual and automated mobile app testing." },
    ],
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "AI & Machine Learning",
    description: "Data scientists building intelligent models and solutions.",
    count: "5 Specializations",
    specializations: [
      { icon: "M", title: "ML Engineer", description: "TensorFlow, PyTorch, scikit-learn models." },
      { icon: "D", title: "Data Scientist", description: "Statistical analysis and predictive modeling." },
      { icon: "N", title: "NLP Specialist", description: "Natural language processing and transformers." },
      { icon: "C", title: "Computer Vision Engineer", description: "Image recognition and video analysis." },
      { icon: "A", title: "AI Product Developer", description: "Building AI-powered applications and APIs." },
    ],
  },
  {
    icon: <Blocks className="w-6 h-6" />,
    title: "Blockchain & Web3",
    description: "Smart contract developers for decentralized apps.",
    count: "4 Specializations",
    specializations: [
      { icon: "S", title: "Solidity Developer", description: "Ethereum smart contracts and DApps." },
      { icon: "R", title: "Rust Blockchain", description: "Solana, Polkadot, and Substrate." },
      { icon: "W", title: "Web3 Frontend", description: "React/Vue with Web3.js, Ethers.js." },
      { icon: "B", title: "Blockchain Architect", description: "Designing decentralized systems." },
    ],
  },
  {
    icon: <CloudCog className="w-6 h-6" />,
    title: "DevOps & Cloud",
    description: "AWS/Azure specialists managing scalable infrastructure.",
    count: "5 Specializations",
    specializations: [
      { icon: "A", title: "AWS Specialist", description: "EC2, Lambda, S3, and cloud architecture." },
      { icon: "A", title: "Azure Specialist", description: "Azure services and cloud solutions." },
      { icon: "D", title: "Docker/K8s Expert", description: "Containerization and orchestration." },
      { icon: "T", title: "Terraform Engineer", description: "Infrastructure as code and automation." },
      { icon: "C", title: "CI/CD Engineer", description: "Jenkins, GitHub Actions, GitLab CI." },
    ],
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Cybersecurity",
    description: "Security specialists protecting systems from vulnerabilities.",
    count: "3 Specializations",
    specializations: [
      { icon: "P", title: "Penetration Tester", description: "Ethical hacking and vulnerability assessment." },
      { icon: "S", title: "Security Architect", description: "Designing secure systems and protocols." },
      { icon: "C", title: "Cyber Analyst", description: "Threat detection and incident response." },
    ],
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "QA & Automation",
    description: "QA engineers ensuring bug-free, reliable deployments.",
    count: "5 Specializations",
    specializations: [
      { icon: "S", title: "Selenium Tester", description: "Web automation with Selenium WebDriver." },
      { icon: "C", title: "Cypress Tester", description: "Modern end-to-end testing framework." },
      { icon: "P", title: "Playwright Tester", description: "Cross-browser automation testing." },
      { icon: "A", title: "API Tester", description: "Postman, REST Assured, API automation." },
      { icon: "P", title: "Performance Tester", description: "Load testing with JMeter, k6." },
    ],
  },
];

const colors = {
  iconBg: "#1e3a8a",
  textPrimary: "#213781",
  specIconBg: "#eff6ff",
  specIconText: "#213781",
  badgeBg: "#eff6ff",
  badgeText: "#213781",
  chevronActive: "#2563eb",
};

export default function DeveloperRolesSection() {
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
          onComplete: () => setOpenIndex(null),
        });
      }
    } else {
      if (openIndex !== null) {
        const prevDropdown = dropdownRefs.current[openIndex];
        if (prevDropdown) {
          gsap.to(prevDropdown, { height: 0, opacity: 0, duration: 0.3 });
        }
      }
      setOpenIndex(index);
      setTimeout(() => {
        const dropdown = dropdownRefs.current[index];
        if (dropdown) {
          gsap.fromTo(
            dropdown,
            { height: 0, opacity: 0 },
            { height: "auto", opacity: 1, duration: 0.5 }
          );
        }
      }, 10);
    }
  };

  useGSAP(
    () => {
      gsap.set(".section-header, .role-card", {
        opacity: 0,
        y: 25,
        filter: "blur(8px)",
        scale: 0.98,
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
      tl.to(".section-header", {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 1,
      }).to(
        ".role-card",
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          scale: 1,
          duration: 1.2,
          stagger: 0.06,
          ease: "expo.out",
        },
        "-=0.8"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-slate-50 py-10 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="section-header max-w-3xl mx-auto text-center mb-8 lg:mb-16">
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Find Developers for Every Role
          </h2>
          <p className="text-slate-500 text-sm lg:text-lg">
            From frontend to backend, explore our comprehensive talent pool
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
                    ? "bg-white shadow-md border-blue-200"
                    : "bg-transparent border-transparent"
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                  style={{
                    backgroundColor:
                      mobileActiveIdx === idx ? colors.iconBg : "#e2e8f0",
                    color: mobileActiveIdx === idx ? "white" : "#64748b",
                  }}
                >
                  {role.icon}
                </div>
                <span
                  className={`text-[10px] font-bold uppercase ${mobileActiveIdx === idx ? "text-blue-900" : "text-slate-400"}`}
                >
                  {role.title.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm min-h-[400px]">
            <div className="flex justify-between items-start mb-4">
              <h3
                className="text-xl font-bold"
                style={{ color: colors.textPrimary }}
              >
                {roles[mobileActiveIdx].title}
              </h3>
              <span className="text-[10px] px-2 py-1 bg-blue-50 text-blue-600 rounded-full font-bold">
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
                      backgroundColor: colors.specIconBg,
                      color: colors.specIconText,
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
            <div key={index} className="role-card">
              <div
                className={`group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 ${openIndex === index ? "rounded-b-none border-blue-200" : ""}`}
              >
                <div
                  className="p-6 cursor-pointer"
                  onClick={() => toggleDropdown(index)}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-lg"
                      style={{ backgroundColor: colors.iconBg }}
                    >
                      {role.icon}
                    </div>
                    <div
                      className={`transition-all ${openIndex === index ? "rotate-180" : ""}`}
                      style={{
                        color:
                          openIndex === index
                            ? colors.chevronActive
                            : "rgb(203 213 225)",
                      }}
                    >
                      <ChevronDown className="w-6 h-6" />
                    </div>
                  </div>
                  <h3
                    className="text-xl font-medium mb-2"
                    style={{ color: colors.textPrimary }}
                  >
                    {role.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 h-[46px]">
                    {role.description}
                  </p>
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
                    style={{
                      backgroundColor: colors.badgeBg,
                      color: colors.badgeText,
                    }}
                  >
                    <Users className="w-3.5 h-3.5" />
                    {role.count}
                  </div>
                </div>
                <div
                  ref={(el) => {
                    dropdownRefs.current[index] = el;
                  }}
                  className="overflow-hidden"
                  style={{ height: 0, opacity: 0 }}
                >
                  <div className="bg-white border-t border-slate-200 px-6 pb-6 pt-4 space-y-3">
                    {role.specializations?.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-start gap-4 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                      >
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm"
                          style={{
                            backgroundColor: colors.specIconBg,
                            color: colors.specIconText,
                          }}
                        >
                          {spec.icon}
                        </div>
                        <div className="flex-1">
                          <h4
                            className="text-sm font-medium"
                            style={{ color: colors.textPrimary }}
                          >
                            {spec.title}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-1">
                            {spec.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            onClick={() => router.push("/schedule-demo")}
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#213781] text-white font-medium rounded-full shadow-lg hover:scale-105 transition-all"
          >
            Hire Developers <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
