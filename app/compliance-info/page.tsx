"use client";

import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import FooterSection from "@/components/home-page/FooterSection";
import PartnersSection from "@/components/home-page/PartnersSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import ComplianceHeroSection from "@/components/complianceInfo/ComplianceHeroSection";
import WhyComplianceCriticalSection from "@/components/complianceInfo/WhyComplianceCriticalSection";
import NavigateLaborLawsSection from "@/components/complianceInfo/NavigateLaborLawsSection";
import ComplianceConfidenceSection from "@/components/complianceInfo/ComplianceConfidenceSection";
import PoliciesProceduresSection from "@/components/complianceInfo/PoliciesProceduresSection";
import ComplianceStatsSection from "@/components/complianceInfo/ComplianceStatsSection";
import PoliciesAtStafflinkSection from "@/components/complianceInfo/PoliciesAtStafflinkSection";
import HiringProcessSection from "@/components/hireMarketer/HiringProcessSection";
import ComplianceTestimonialSection from "@/components/complianceInfo/ComplianceTestimonialSection";

export default function ComplianceInfoPage() {
  return (
    <div className="min-h-screen bg-white">
      <StaffLinkHeader />
      <ComplianceHeroSection />
      <PartnersSection />
      <WhyComplianceCriticalSection />
      <NavigateLaborLawsSection />
      <ComplianceConfidenceSection />
      <PoliciesProceduresSection />
      <ComplianceStatsSection />
      <PoliciesAtStafflinkSection />
      <HiringProcessSection />
      <WhyHireSection />
      <ComplianceTestimonialSection />
      <FooterSection />
    </div>
  );
}
