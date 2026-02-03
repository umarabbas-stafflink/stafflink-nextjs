"use client";

import { useRouter } from "next/navigation";

export default function WorkWithUsSection() {
  const router = useRouter();

  const handleStartHiring = () => {
    router.push("/outsourcing#workplaces-section");
  };

  return (
    <section className="hidden md:block relative py-12 md:py-16 lg:py-28 overflow-hidden bg-[#E9D5FF]/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="relative px-4 md:px-10 md:p-14 lg:p-20 lg:py-0 text-center">
          <h2 className="relative z-10 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Work with confidence
          </h2>
          <p className="relative z-10 text-gray-600 max-w-2xl mx-auto mb-8 md:mb-12 lg:mb-12 text-sm md:text-base lg:text-lg">
            Join thousands of companies building their remote teams with
            Stafflink. From startups to enterprises, we help teams scale
            globally.
          </p>

          <div className="relative z-10 flex flex-col md:flex-row gap-6 lg:gap-8 justify-center mb-12">
            <div className="relative group">
              <img
                src="/images/confidence/confidence-image-1.png"
                alt="Modern office space with glass walls"
                className="relative rounded-3xl w-full md:w-auto lg:w-[400px] object-cover h-64 md:h-80 shadow-xl shadow-gray-200 border border-white transition-transform duration-300 group-hover:-translate-y-2"
              />
            </div>
            <div className="relative group">
              <img
                src="/images/confidence/confidence-image-2.png"
                alt="Desk setup with a large monitor displaying a quote"
                className="relative rounded-3xl w-full md:w-auto lg:w-[400px] object-cover h-64 md:h-80 shadow-xl shadow-gray-200 border border-white transition-transform duration-300 group-hover:-translate-y-2"
              />
            </div>
          </div>

          <button
            onClick={handleStartHiring}
            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 md:px-10 md:py-4 lg:px-10 lg:py-4 text-white text-sm md:text-base lg:text-base font-medium rounded-full bg-[#213781] hover:bg-[#1a2b6d] transition-all duration-300 shadow-lg shadow-blue-900/20 hover:scale-105 hover:shadow-xl hover:shadow-blue-900/30"
          >
            Explore Stafflink Workplaces
          </button>
        </div>
      </div>
    </section>
  );
}
