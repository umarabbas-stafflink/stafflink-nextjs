"use client";

import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import HowItWorksSection from "@/components/home-page/HowItWorksSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import MarketerHeroSection from "@/components/hireMarketer/MarketerHeroSection";
import MarketerRolesSection from "@/components/hireMarketer/MarketerRolesSection";
import MarketerStatsSection from "@/components/hireMarketer/MarketerStatsSection";
import TestimonialSectionMarketer from "@/components/hireMarketer/TestimonialSectionMarketer";
import ExploreMoreRolesMarketerSection from "@/components/hireMarketer/ExploreMoreRolesMarketerSection";
import HiringProcessSection from "@/components/hireMarketer/HiringProcessSection";

export default function HireMarketerPage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <MarketerHeroSection />
      <PartnersSection />
      <MarketerRolesSection />
      <HowItWorksSection bgColor="#4A1D63" accentColor="#4A1D63" />
      <HiringProcessSection />
      <WhyHireSection ctaColor="#4A1D63" />
      <ComplianceSection
        accentColor="#4A1D63"
        accentColorHover="#3a1650"
        iconBgColor="#FDF2F8"
      />
      <MarketerStatsSection />
      <TestimonialSectionMarketer />
      <ExploreMoreRolesMarketerSection />
      <FooterSection />
    </div>
  );
}
