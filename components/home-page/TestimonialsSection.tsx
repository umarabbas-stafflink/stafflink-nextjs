"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote:
      "Stafflink helped us build and launch Lineup. They brought in a solid, reliable team that made everything smooth. We've got an amazing crew now – all thanks to Stafflink.",
    name: "Antun Nakić",
    company: "lineup.direct",
    image: "/images/testimonials/antun.png",
    backgroundColor: "#DAE2FB",
    accentColor: "#213781",
  },
  {
    id: 2,
    quote:
      "We started working with Stafflink while still a seed stage company. When we raised our $20 million Series A, almost half our tech team was from Stafflink! Needless to say, they have truly helped us scale.",
    name: "Andy Wilson",
    company: "rocketreach.co",
    image: "/images/testimonials/andy.png",
    backgroundColor: "#CFEADF",
    accentColor: "#306657",
  },
  {
    id: 3,
    quote:
      "The attention to detail and unwavering dedication of the team at Stafflink truly set them apart. Their creative eye, combined with an innovative vision, makes working with them a genuinely impressive experience.",
    name: "Amit Pannu",
    company: "bonintel.com",
    image: "/images/testimonials/amit.png",
    backgroundColor: "#F3E9FE",
    accentColor: "#4A1D6E",
  },
];

export default function TestimonialSection() {
  const containerRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom center",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.from(".testimonial-carousel", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative pt-0 pb-12 md:py-16 lg:py-28 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ background: "#E4EAFF" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[#212121] text-sm font-normal mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#213781]" />
            Customer Stories
          </motion.div>

          <h2 className="text-2xl md:text-3xl lg:text-3xl font-medium text-[#212121] mb-6 font-poppins">
            Proven success, backed by our customers
          </h2>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm md:text-base text-[#616161] font-normal">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8C7FA]" />
              1000+ Customers
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8C7FA]" />
              1000+ Talent Hired
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8C7FA]" />
              2 M+ Saved by Customers
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="testimonial-carousel">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div
                  className="rounded-[2rem] lg:rounded-[3rem] p-6 md:p-10 lg:p-16 border relative pb-10 md:pb-20"
                  style={{
                    backgroundColor: testimonial.backgroundColor,
                    borderColor: testimonial.accentColor + "30",
                  }}
                >
                  <div className="grid grid-cols-1 mb-4 md:mb-0 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="flex flex-col justify-center">
                      <div className="mb-6 md:mb-8">
                        <Quote
                          className="w-16 h-16 md:w-20 md:h-20 fill-transparent stroke-2"
                          style={{ color: testimonial.accentColor }}
                        />
                      </div>

                      <blockquote className="text-sm md:text-lg lg:text-xl text-gray-900 leading-relaxed md:leading-normal mb-8 md:mb-10 font-poppins">
                        {testimonial.quote}
                      </blockquote>

                      <div>
                        <h4
                          className="text-base md:text-lg lg:text-xl font-semibold font-poppins mb-1"
                          style={{ color: testimonial.accentColor }}
                        >
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-900 text-xs md:text-sm lg:text-base font-medium">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>

                    <div className="relative w-full flex justify-center lg:justify-end">
                      <div className="w-full max-w-md aspect-square lg:aspect-[4/4.5] overflow-hidden rounded-[2rem] lg:rounded-[3rem]">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center items-center gap-2">
                    {testimonials.map((_, index) => {
                      const activeTestimonial = testimonials[activeIndex];
                      const dotColor = activeTestimonial?.accentColor ?? "#213781";
                      return (
                        <button
                          key={index}
                          onClick={() => swiperRef.current?.slideToLoop(index)}
                          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                            activeIndex === index ? "w-8" : ""
                          }`}
                          style={{
                            backgroundColor:
                              activeIndex === index ? dotColor : dotColor + "40",
                          }}
                          onMouseEnter={(e) => {
                            if (activeIndex !== index) {
                              e.currentTarget.style.backgroundColor = dotColor + "70";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (activeIndex !== index) {
                              e.currentTarget.style.backgroundColor = dotColor + "40";
                            }
                          }}
                          aria-label={`Go to testimonial ${index + 1}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
