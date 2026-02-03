import type { Metadata } from "next";
import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import HeroSection from "@/components/home-page/HeroSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import StafflinkServices from "@/components/home-page/StafflinkServices";
import HowItWorksSection from "@/components/home-page/HowItWorksSection";
import StatsSection from "@/components/home-page/StatsSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import PayrollSection from "@/components/home-page/PayrollSection";
import TalentSection from "@/components/home-page/TalentSection";
import StafflinkAdvantagesSection from "@/components/home-page/StafflinkAdvantagesSection";
import RemoteManagementSection from "@/components/home-page/RemoteManagementSection";
import HiringStepsSection from "@/components/home-page/HiringStepsSection";
import HireCategoriesSection from "@/components/home-page/HireCategoriesSection";
import TestimonialSection from "@/components/home-page/TestimonialsSection";
import WorkWithUsSection from "@/components/home-page/WorkWithUsSection";
import WhyChooseStafflinkSection from "@/components/home-page/WhyChooseStafflinkSection";
import FaqSection from "@/components/home-page/FaqSection";
import FooterSection from "@/components/home-page/FooterSection";

export const metadata: Metadata = {
  title: "World's First Smart, On-Demand Talent Platform",
  description:
    "Stafflink is the world's first smart, on-demand talent platform making it easy to hire, manage, and pay your global team. We simplify remote work, so you can focus on growing your business.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <div id="hero">
        <HeroSection />
      </div>
      <PartnersSection />
      <div id="staff-link-services">
        <StafflinkServices />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="stats">
        <StatsSection />
      </div>
      <div id="why-hire">
        <WhyHireSection />
      </div>
      <div id="payroll">
        <PayrollSection />
      </div>
      <div id="talent">
        <TalentSection />
      </div>
      <div id="advantages">
        <StafflinkAdvantagesSection />
      </div>
      <div id="remote">
        <RemoteManagementSection />
      </div>
      <HiringStepsSection />
      <div id="categories">
        <HireCategoriesSection />
      </div>
      <TestimonialSection />
      <WorkWithUsSection />
      <div id="why-stafflink">
        <WhyChooseStafflinkSection />
      </div>
      <div id="faq">
        <FaqSection />
      </div>
      <FooterSection />
    </div>
  );
}
