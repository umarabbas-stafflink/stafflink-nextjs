"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { question: "How quickly can I hire someone?", answer: "You can get matched with qualified candidates within 48 hours and start working together immediately after your selection." },
  { question: "What types of talent can I hire?", answer: "We offer a wide range of Vetted Talent including developers, designers, marketers, project managers, and more, across various expertise levels." },
  { question: "Do you handle payroll and compliance?", answer: "Yes, we handle all aspects of global payroll, taxes, benefits, and local employment compliance for talent in over 150+ countries, so you don't have to worry about the legalities." },
  { question: "What is your vetting process?", answer: "Our rigorous vetting process includes technical assessments, behavioral interviews, and soft skills evaluations. Only the top 2% of applicants are accepted into our talent network." },
  { question: "Is there a trial period?", answer: "Yes, we offer a risk-free 2-week trial period. If you're not completely satisfied with your hire, we'll help you find a replacement at no extra cost." },
  { question: "How does pricing work?", answer: "Our pricing is simple and transparent. You pay a single monthly fee that covers the talent's salary and our service fee. There are no hidden costs or hiring markups." },
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  const answerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (answerRef.current) {
      gsap.to(answerRef.current, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0, duration: 0.4, ease: "power2.inOut" });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, { rotate: isOpen ? 45 : 0, duration: 0.3, ease: "power2.inOut" });
    }
  }, [isOpen]);

  return (
    <div className={`gsap-faq-item bg-white rounded-2xl overflow-hidden transition-all duration-300 border border-gray-200 ${isOpen ? "shadow-lg" : "shadow-sm hover:shadow-md"}`}>
      <button onClick={onClick} className="w-full flex items-center justify-between p-6 text-left cursor-pointer">
        <h3 className="text-base md:text-lg lg:text-lg font-semibold text-gray-900 pr-4">{question}</h3>
        <div ref={iconRef} className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#213781] flex items-center justify-center text-white">
          <Plus className="w-5 h-5" />
        </div>
      </button>
      <div ref={answerRef} className="h-0 opacity-0 overflow-hidden">
        <div className="px-6 pb-6 pt-2">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState(0);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const q = gsap.utils.selector(containerRef);
      const header = q(".gsap-header");
      const faqItems = q(".gsap-faq-item");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top 75%", end: "bottom center", toggleActions: "play none none reverse" },
      });
      tl.from(header, { y: 40, opacity: 0, duration: 1.5, ease: "power3.out", immediateRender: false });
      tl.from(faqItems, { y: 60, opacity: 0, scale: 0.8, duration: 1.2, stagger: { amount: 0.8, from: "start" }, ease: "back.out(1.2)", immediateRender: false }, "-=1.0");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative bg-white pb-20 pt-12 md:py-16 lg:pt-28 lg:pb-40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="gsap-header text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg">Everything you need to know about hiring with Stafflink</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} isOpen={openIndex === index} onClick={() => setOpenIndex(openIndex === index ? -1 : index)} />
          ))}
        </div>
      </div>
    </section>
  );
}
