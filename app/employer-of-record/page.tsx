import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import PartnersSection from "@/components/home-page/PartnersSection";
import FooterSection from "@/components/home-page/FooterSection";
import HeroSection from "@/components/employeeOfRecord/HeroSection";
import EverythingWeHandleSection from "@/components/employeeOfRecord/EverythingWeHandleSection";
import FeatureSections from "@/components/employeeOfRecord/FeatureSections";
import StatsSection from "@/components/employeeOfRecord/StatsSection";
import TestimonialSection from "@/components/employeeOfRecord/TestimonialSection";
import ExploreMoreServicesEORSection from "@/components/employeeOfRecord/ExploreMoreServicesEORSection";

export default function EmployerOfRecordPage() {
  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <HeroSection />
      <PartnersSection />
      <EverythingWeHandleSection />
      <FeatureSections />
      <StatsSection />
      <TestimonialSection />
      <ExploreMoreServicesEORSection />
      <FooterSection />
    </div>
  );
}
