"use client";

import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import HiringProcessSection from "@/components/hireMarketer/HiringProcessSection";
import EnterpriseHeroSection from "@/components/enterprise/EnterpriseHeroSection";
import EnterpriseScaleSection from "@/components/enterprise/EnterpriseScaleSection";
import HowTeamsWorkSection from "@/components/enterprise/HowTeamsWorkSection";
import ProcessSection from "@/components/enterprise/ProcessSection";
import EnterpriseStatsSection from "@/components/enterprise/EnterpriseStatsSection";
import EnterpriseTestimonialSection from "@/components/enterprise/EnterpriseTestimonialSection";
import WhyChooseUsSection from "@/components/enterprise/WhyChooseUsSection";

export default function EnterprisesPage() {
  return (
    <div className="min-h-screen bg-white">
      <StaffLinkHeader />
      <EnterpriseHeroSection />
      <PartnersSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <EnterpriseStatsSection />
      <EnterpriseScaleSection />
      <HowTeamsWorkSection />
      <HiringProcessSection />
      <WhyHireSection
        ctaColor="#306657"
        headingColor="#306657"
        heading="Why Hire With StaffLink"
        description="Experience the StaffLink difference with unparalleled talent, flexibility, and support."
      />
      <ComplianceSection
        accentColor="#306657"
        accentColorHover="#306657"
        iconBgColor="rgba(53, 6, 62, 0.10)"
      />
      <EnterpriseTestimonialSection />
      <FooterSection />
    </div>
  );
}
