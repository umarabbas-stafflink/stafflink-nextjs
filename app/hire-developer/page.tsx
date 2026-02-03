"use client";

import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import HowItWorksSection from "@/components/home-page/HowItWorksSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import DeveloperHeroSection from "@/components/hireDeveloper/DeveloperHeroSection";
import DeveloperRolesSection from "@/components/hireDeveloper/DeveloperRolesSection";
import MultiSkilledTeamSection from "@/components/hireDeveloper/MultiSkilledTeamSection";
import DeveloperStatsSection from "@/components/hireDeveloper/DeveloperStatsSection";
import TestimonialSectionDeveloper from "@/components/hireDeveloper/TestimonialSection";
import ExploreMoreRolesSection from "@/components/hireDeveloper/ExploreMoreRolesSection";
import HiringProcessSection from "@/components/hireMarketer/HiringProcessSection";

export default function HireDeveloperPage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <DeveloperHeroSection />
      <PartnersSection />
      <DeveloperRolesSection />
      <HowItWorksSection />
      <MultiSkilledTeamSection />
      <HiringProcessSection />
      <WhyHireSection headingColor="#213781" />
      <ComplianceSection />
      <DeveloperStatsSection />
      <TestimonialSectionDeveloper />
      <ExploreMoreRolesSection />
      <FooterSection />
    </div>
  );
}
