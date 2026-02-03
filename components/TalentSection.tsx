"use client";

import { motion } from "framer-motion";
import CheckIcon from "./home-page/CheckIcon";

const features = [
  {
    title: "Top Global Talent",
    description: "10,000+ Vetted pros deployed in 48 hours.",
    full: "10,000+ Vetted Talent including developers, designers, and marketers deployed in 48 hours, not weeks.",
  },
  {
    title: "Flexible Hiring",
    description: "Build entire teams or fill specific roles.",
    full: "Build entire teams or fill specific roles—your way, your timeline.",
  },
  {
    title: "Cost-Effective",
    description: "Premium skills without premium overhead.",
    full: "Premium skills from global markets without premium overhead.",
  },
  {
    title: "AI-Matching",
    description: "Perfect fit based on industry & time zone.",
    full: "Our smart talent engine finds the perfect fit based on skills, industry, and time zone.",
  },
];

export default function TalentSection() {
  return (
    <section className="relative bg-white py-12 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="hidden md:block relative rounded-3xl overflow-hidden shadow-2xl border border-[#bbf7d0]">
              <div className="absolute -inset-4 bg-[#bbf7d0]/30 rounded-[2rem] -z-10" />
              <img
                src="/images/home/talent.png"
                alt="Talent"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="md:hidden relative w-48 h-48">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#bbf7d0] to-[#4A1D6E]/10 rounded-full animate-pulse" />
              <img
                src="/images/home/talent.png"
                alt="Talent"
                className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-xl"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 text-center md:text-left">
              From Code to Creatives <br className="hidden md:block" /> – We
              Staff It All
            </h2>
            <p className="text-gray-600 text-sm md:text-lg mb-8 text-center md:text-left max-w-xl mx-auto md:mx-0">
              Build your dream team with world-class developers, designers, and
              marketing professionals.
            </p>
            <ul className="hidden md:flex flex-col gap-4">
              {features.map((feature) => (
                <motion.li
                  key={feature.title}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 bg-[#bbf7d0]/20 p-5 rounded-2xl border-l-4 border-[#4A1D6E]"
                >
                  <CheckIcon color="#4A1D6E" size={20} />
                  <p className="text-gray-700">
                    <span className="font-bold text-gray-900">
                      {feature.title}
                    </span>{" "}
                    – {feature.full}
                  </p>
                </motion.li>
              ))}
            </ul>
            <div className="md:hidden flex overflow-x-auto gap-4 pb-6 px-2 scrollbar-hide snap-x snap-mandatory">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[280px] snap-center bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm"
                >
                  <div className="w-10 h-10 bg-[#4A1D6E] rounded-xl flex items-center justify-center mb-4">
                    <CheckIcon color="#FFFFFF" size={20} />
                  </div>
                  <h3 className="font-bold text-[#4A1D6E] text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
