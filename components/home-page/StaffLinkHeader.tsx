"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Users,
  Globe,
  Briefcase,
  ShieldCheck,
  BookOpen,
  Info,
  Lock,
  Code,
  Palette,
  Megaphone,
  Network,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navItems = [
  {
    label: "Solutions",
    hasDropdown: true,
    dropdownItems: [
      {
        label: "Out-Staffing",
        description: "Embedded high-impact talent",
        href: "/out-staffing",
        icon: Users,
      },
      {
        label: "Employer of Record",
        description: "Hire anywhere, no entity needed",
        href: "/employer-of-record",
        icon: Globe,
      },
      {
        label: "Outsourcing",
        description: "Managed delivery teams",
        href: "/outsourcing",
        icon: Briefcase,
      },
      {
        label: "Compliance & Payroll",
        description: "Global payroll handled",
        href: "/compliance",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "Hire Talent",
    hasDropdown: true,
    dropdownItems: [
      { label: "Hire Developer", description: "Find top developers", href: "/hire-developer", icon: Code },
      { label: "Hire Designer", description: "Expert design talent", href: "/hire-designer", icon: Palette },
      { label: "Hire Marketer", description: "Marketing professionals", href: "/hire-marketer", icon: Megaphone },
    ],
  },
  {
    label: "Company",
    hasDropdown: true,
    dropdownItems: [
      { label: "Blogs", description: "Latest insights and updates", href: "/blogs", icon: BookOpen },
      { label: "Partnership", description: "Success stories", href: "/partnership", icon: Network },
      { label: "Compliance", description: "Security standards", href: "/compliance-info", icon: Lock },
      { label: "About us", description: "Learn about our mission", href: "/about", icon: Info },
    ],
  },
  { label: "For Enterprises", href: "/enterprises", hasDropdown: false },
];

function MobileNavItem({
  item,
  onClose,
}: {
  item: (typeof navItems)[number];
  onClose: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleNavigation = (href: string) => {
    if (href.startsWith("#")) {
      router.push(`/${href}`);
    } else {
      router.push(href);
    }
  };

  if (!item.hasDropdown && "href" in item && item.href) {
    return (
      <button
        onClick={() => {
          handleNavigation(item.href as string);
          onClose();
        }}
        className="block w-full text-left px-4 py-3 text-gray-200 font-medium hover:bg-white/5 rounded-xl transition-colors"
      >
        {item.label}
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 text-gray-200 font-medium hover:bg-white/5 rounded-xl transition-colors"
      >
        {item.label}
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#7f9cf5]" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && "dropdownItems" in item && item.dropdownItems && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-2 pb-2 space-y-1">
              {item.dropdownItems.map((dropdownItem) => (
                <button
                  key={dropdownItem.label}
                  onClick={() => {
                    handleNavigation(dropdownItem.href);
                    onClose();
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-[#213781]/20 rounded-xl transition-all group w-full text-left"
                >
                  <div className="shrink-0">
                    {dropdownItem.icon && (
                      <dropdownItem.icon className="w-5 h-5 text-[#213781] group-hover:text-[#a0b1f5]" />
                    )}
                  </div>
                  <span className="text-sm font-semibold text-gray-200 group-hover:text-white">{dropdownItem.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function StaffLinkHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const router = useRouter();

  const handleTalkToUs = () => router.push("/schedule-demo");

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.fromTo(
        ".header-anim",
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out" }
      );
    },
    { scope: headerRef }
  );

  const handleNavigation = (href: string) => {
    if (href.startsWith("#")) {
      router.push(`/${href}`);
    } else {
      router.push(href);
    }
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 py-4 px-2">
      <div className="max-w-7xl mx-auto bg-[#1B1B1B]/95 backdrop-blur-md rounded-full px-6 border border-white/5 shadow-2xl shadow-black/20">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between h-14">
          <Link href="/" className="header-anim flex items-center gap-2 group opacity-0 shrink-0">
            <img src="/images/logo/small-logo-staff-link.png" alt="Stafflink Logo" className="h-7" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <div
                key={item.label}
                className="header-anim relative opacity-0 group/nav-item"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="relative py-4 px-1">
                  {item.hasDropdown && "dropdownItems" in item ? (
                    <button
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all duration-300 text-[15px] font-medium ${
                        activeDropdown === index ? "bg-white text-[#213781]" : "text-gray-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === index ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <button
                      onClick={() => "href" in item && item.href && handleNavigation(item.href)}
                      className="flex items-center gap-1 px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-all font-medium text-[15px]"
                    >
                      {item.label}
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {item.hasDropdown && "dropdownItems" in item && activeDropdown === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full -left-12 mt-0 z-50"
                    >
                      <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
                      <div className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-100 overflow-hidden p-6 w-[600px]">
                        <div className="grid grid-cols-2 gap-4">
                          {(item.dropdownItems ?? []).map((dropdownItem) => (
                            <button
                              key={dropdownItem.label}
                              onClick={() => {
                                handleNavigation(dropdownItem.href);
                                setActiveDropdown(null);
                              }}
                              className="flex items-start gap-4 p-3 rounded-xl transition-all duration-200 group/item hover:bg-[#213781]/5 text-left w-full"
                            >
                              <div className="shrink-0 mt-1">
                                {dropdownItem.icon && (
                                  <dropdownItem.icon size={22} className="text-[#213781]" />
                                )}
                              </div>
                              <div>
                                <div className="text-[15px] font-medium text-gray-800 group-hover/item:text-[#213781] transition-colors">
                                  {dropdownItem.label}
                                </div>
                                <div className="text-[13px] text-gray-500 mt-0.5 leading-relaxed group-hover/item:text-gray-600">
                                  {dropdownItem.description}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div className="header-anim opacity-0">
              <Link
                href="/careers"
                target="_blank"
                className="px-6 py-2.5 text-sm bg-[#213781] rounded-full transition-all duration-300 flex justify-center items-center hover:scale-[1.02] text-white font-medium shadow-lg hover:shadow-xl hover:bg-[#1a2d6a] border border-transparent"
              >
                Join Stafflink
              </Link>
            </div>
            <div className="header-anim opacity-0">
              <button
                onClick={handleTalkToUs}
                className="px-6 py-2.5 text-sm bg-white rounded-full transition-all duration-300 flex justify-center items-center hover:scale-[1.02] text-[#213781] font-medium shadow-lg hover:shadow-xl border border-transparent hover:border-[#213781]/20"
              >
                Talk to an expert
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-[#1B1B1B] border border-white/10 mt-2 rounded-2xl mx-2 shadow-2xl"
          >
            <nav className="p-4 space-y-1">
              {navItems.map((item) => (
                <MobileNavItem key={item.label} item={item} onClose={() => setIsMenuOpen(false)} />
              ))}
              <div className="pt-6 border-t border-white/10 mt-4 space-y-3">
                <Link
                  href="/careers"
                  target="_blank"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-3.5 text-center text-white bg-[#213781] rounded-xl text-sm shadow-lg hover:bg-[#1a2d6a] transition-colors block"
                >
                  Join Stafflink
                </Link>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleTalkToUs();
                  }}
                  className="w-full py-3.5 text-center text-[#213781] bg-white rounded-xl shadow-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Talk to an expert
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
