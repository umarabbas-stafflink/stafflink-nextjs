import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import PartnersSection from "@/components/home-page/PartnersSection";
import FooterSection from "@/components/home-page/FooterSection";
import ComplianceHeroSection from "@/components/compliance/ComplianceHeroSection";
import ScalablePayrollSection from "@/components/compliance/ScalablePayrollSection";
import WhyStafflinkPayrollSection from "@/components/compliance/WhyStafflinkPayrollSection";
import WorldwidePayrollSection from "@/components/compliance/WorldwidePayrollSection";
import SeamlessPayrollSection from "@/components/compliance/SeamlessPayrollSection";
import ComplianceTestimonialSection from "@/components/compliance/ComplianceTestimonialSection";
import ExploreMoreServicesComplianceSection from "@/components/compliance/ExploreMoreServicesComplianceSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-white">
      <StaffLinkHeader />
      <ComplianceHeroSection />
      <PartnersSection />
      <ScalablePayrollSection />
      <ComplianceSection />
      <WhyStafflinkPayrollSection />
      <WorldwidePayrollSection />
      <SeamlessPayrollSection />
      <ComplianceTestimonialSection />
      <ExploreMoreServicesComplianceSection />
      <FooterSection />
    </div>
  );
}
