"use client";

import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import HowItWorksSection from "@/components/home-page/HowItWorksSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import DesignerHeroSection from "@/components/hireDesigner/DesignerHeroSection";
import DesignerRolesSection from "@/components/hireDesigner/DesignerRolesSection";
import MultiSkilledTeamDesignerSection from "@/components/hireDesigner/MultiSkilledTeamDesignerSection";
import DesignerStatsSection from "@/components/hireDesigner/DesignerStatsSection";
import DesignerTestimonialSection from "@/components/hireDesigner/DesignerTestimonialSection";
import ExploreMoreRolesDesignerSection from "@/components/hireDesigner/ExploreMoreRolesDesignerSection";
import DesignerCollaborateSection from "@/components/hireDesigner/DesignerCollaborateSection";
import HiringProcessSection from "@/components/hireMarketer/HiringProcessSection";

export default function HireDesignerPage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <DesignerHeroSection />
      <PartnersSection />
      <DesignerRolesSection />
      <HowItWorksSection bgColor="#306657" accentColor="#306657" />
      <MultiSkilledTeamDesignerSection />
      <HiringProcessSection />
      <DesignerCollaborateSection />
      <WhyHireSection
        headingColor="#306657"
        ctaColor="#306657"
      />
      <ComplianceSection
        accentColor="#306657"
        accentColorHover="#2d5a4f"
        iconBgColor="#DCFCE7"
      />
      <DesignerStatsSection />
      <DesignerTestimonialSection />
      <ExploreMoreRolesDesignerSection />
      <FooterSection />
    </div>
  );
}
