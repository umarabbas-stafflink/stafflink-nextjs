"use client";

import { useEffect } from "react";
import StaffLinkHeader from "@/components/home-page/StaffLinkHeader";
import PartnersSection from "@/components/home-page/PartnersSection";
import WhyHireSection from "@/components/home-page/WhyHireSection";
import FooterSection from "@/components/home-page/FooterSection";
import OutsourcingHeroSection from "@/components/outsourcing/OutsourcingHeroSection";
import WhyChooseSection from "@/components/outsourcing/WhyChooseSection";
import WorkplacesSection from "@/components/outsourcing/WorkplacesSection";
import SmartToolsSection from "@/components/outsourcing/SmartToolsSection";
import ComplianceSection from "@/components/outStaffing/ComplianceSection";
import TestimonialSection from "@/components/outsourcing/TestimonialSection";
import ExploreMoreServicesOutsourcingSection from "@/components/outsourcing/ExploreMoreServicesOutsourcingSection";

export default function OutsourcingPage() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#workplaces-section") {
      requestAnimationFrame(() => {
        const element = document.getElementById("workplaces-section");
        if (element) {
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition,
            behavior: "auto",
          });
        }
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <StaffLinkHeader />
      <OutsourcingHeroSection />
      <PartnersSection className="lg:pt-5" />
      <WhyChooseSection />
      <div id="workplaces-section">
        <WorkplacesSection />
      </div>
      <WhyHireSection
        ctaColor="#4a1d6e"
        headingColor="#4A1D6E"
        heading="Why Outsource With Stafflink"
        description="We enable you to build a high-performing offshore team with bilingual, Vetted Talent that integrates seamlessly and delivers from day one."
      />
      <SmartToolsSection />
      <ComplianceSection />
      <TestimonialSection />
      <ExploreMoreServicesOutsourcingSection />
      <FooterSection />
    </div>
  );
}
