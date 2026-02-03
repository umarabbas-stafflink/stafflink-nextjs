import type { Metadata } from "next";
import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import PartnersSection from "@/components/home-page/PartnersSection";
import StatsSection from "@/components/home-page/StatsSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import FooterSection from "@/components/home-page/FooterSection";
import OutStaffingHeroSection from "@/components/outStaffing/OutStaffingHeroSection";
import TalentRolesSection from "@/components/outStaffing/TalentRolesSection";
import AIMatchingSection from "@/components/outStaffing/AIMatchingSection";
import ProcessSection from "@/components/outStaffing/ProcessSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import BenefitsFeaturesSection from "@/components/outStaffing/BenefitsFeaturesSection";
import ProvenResultsSection from "@/components/outStaffing/ProvenResultsSection";
import TestimonialSection from "@/components/outStaffing/TestimonialSection";
import ExploreMoreServicesOutStaffingSection from "@/components/outStaffing/ExploreMoreServicesOutStaffingSection";

const BASE_URL = "https://mystafflink.co";

export const metadata: Metadata = {
  title: "Out-Staffing Services",
  description:
    "Hire Vetted Talent through Stafflink's out-staffing services. Access 10,000+ developers, designers, and marketers from 150+ countries with our AI-powered matching platform.",
  keywords:
    "out-staffing, remote staffing, hire remote talent, staff augmentation, remote team",
  alternates: { canonical: `${BASE_URL}/out-staffing` },
};

export default function OutStaffingPage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <OutStaffingHeroSection />
      <PartnersSection className="lg:pt-28" />
      <TalentRolesSection />
      <AIMatchingSection />
      <StatsSection className="pb-10 lg:pb-20" />
      <ProcessSection />
      <WhyHireSection ctaColor="#4a1d6e" headingColor="#4A1D6E" />
      <ComplianceSection />

      <ProvenResultsSection />
      <TestimonialSection />
      <ExploreMoreServicesOutStaffingSection />
      <FooterSection />
    </div>
  );
}
