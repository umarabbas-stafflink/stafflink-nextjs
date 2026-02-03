"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "bon intelligence", logo: "/images/logo/companies-logo/bone-intel.png", url: "https://www.bonintel.com/en/" },
  { name: "LineUp", logo: "/images/logo/companies-logo/line-up.png", url: "https://lineup.direct/" },
  { name: "Crystallum", logo: "/images/logo/companies-logo/crystallium.png", url: "https://www.crystalium.hr/" },
  { name: "AgriAssure", logo: "/images/logo/companies-logo/agri-assure.png", url: "https://agriassure.com/" },
  { name: "PZAZ", logo: "/images/logo/companies-logo/pzaz.png", url: "http://www.pzaz.io" },
  { name: "Symbiosis", logo: "/images/logo/companies-logo/symbiosis.png", url: "https://symbiosai.se/" },
  { name: "Smicolon", logo: "/images/logo/companies-logo/smicolon.png", url: "https://smicolon.com/" },
];

const duplicatedPartners = [...partners, ...partners];

export default function PartnersSection({ className = "" }: { className?: string }) {
  return (
    <section className={`relative bg-white pt-5 pb-12 md:pt-40 md:pb-16 lg:py-28 overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 md:mb-12 lg:mb-16"
      >
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight px-2">
          Global Companies Grow with Stafflink
        </h2>
      </motion.div>

      <div className="relative group">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div className="flex overflow-hidden">
          <div
            className="flex items-center gap-6 md:gap-16 lg:gap-24 animate-marquee"
            style={{ animation: "marquee 50s linear infinite" }}
            onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = "paused"; }}
            onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = "running"; }}
          >
            {duplicatedPartners.map((partner, index) => (
              <a
                key={`${partner.name}-${index}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 flex items-center justify-center min-w-[150px] lg:min-w-[220px] h-20 transition-opacity hover:opacity-80 cursor-pointer"
              >
                <img src={partner.logo} alt={partner.name} className="max-h-8 lg:max-h-14 w-auto object-contain" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
