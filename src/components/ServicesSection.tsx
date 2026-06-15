import React, { useState } from 'react';
import FadeIn from './FadeIn';

interface ServicesSectionProps {
  id?: string;
}

const engineeringServices = [
  {
    num: "01",
    name: "AI Orchestration & Agents",
    desc: "Architecting autonomous multi-agent pipelines using LangGraph, CrewAI, AutoGen, and MCP tools with deterministic rule engines for complex operations in real-world environments."
  },
  {
    num: "02",
    name: "Multimodal RAG Systems",
    desc: "Building enterprise-grade retrieval pipelines extracting rich knowledge graphs with citation-backed validation, handling complex cross-modal data like videos, PDFs, and internal docs."
  },
  {
    num: "03",
    name: "LLM Engineering & Fine-Tuning",
    desc: "Deploying and fine-tuning domain-specific models using LoRA/QLoRA via PyTorch and SFTTrainer for exact structured output alignment and hallucination mitigation."
  },
  {
    num: "04",
    name: "Enterprise Automation",
    desc: "Connecting disparate systems natively via FastAPI, Next.js, and Salesforce, deploying Chrome extensions and smart Playwright scrapers for zero-touch workflows."
  }
];

const smeServices = [
  {
    num: "01",
    name: "Billing & Inventory Management",
    desc: "Complete billing management software with customer records, real-time inventory tracking, credit (udhari) management, and integrated barcode scanning system — built for shops of any size."
  },
  {
    num: "02",
    name: "Product Showcase Website",
    desc: "Beautiful, fast product showcase websites for your shop. Customers can browse your catalog online, get AI-powered personalized suggestions based on occasion and preferences — for jewelry, clothing, and more."
  },
  {
    num: "03",
    name: "Social Media & Marketing Automation",
    desc: "Automated pipeline from WhatsApp to Instagram, Facebook & your website. AI-powered product photography, sale campaigns, smart product combinations, and educational content tailored to your domain — with auto-reply on every inquiry."
  },
  {
    num: "04",
    name: "WhatsApp Outreach & Campaigns",
    desc: "Reach your customers instantly when new stock arrives, sales go live, or special offers drop. Automated WhatsApp broadcast campaigns that drive footfall and repeat purchases."
  },
  {
    num: "05",
    name: "WhatsApp AI Chatbot",
    desc: "24/7 intelligent chatbot for your customers on WhatsApp. Answers product questions, checks availability, shares prices, and handles inquiries automatically — so you never miss a sale."
  },
  {
    num: "06",
    name: "Meeting & Appointment Booking",
    desc: "Let customers book meetings, consultations, or store visits directly from WhatsApp. Automated scheduling with reminders — no back-and-forth needed."
  }
];

export default function ServicesSection({ id }: ServicesSectionProps) {
  const [isSmeMode, setIsSmeMode] = useState(true);
  const services = isSmeMode ? smeServices : engineeringServices;

  return (
    <section
      id={id || "services"}
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-6 sm:px-16 md:px-24 lg:px-32 py-20 sm:py-32 md:py-40 relative z-10 select-none"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Header Heading */}
        <div className="text-center">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2 className="text-[#0C0C0C] font-black uppercase tracking-tight text-[2.5rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[10rem] leading-none mb-8 sm:mb-14 md:mb-20">
              Services
            </h2>
          </FadeIn>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mb-12 sm:mb-20 md:mb-28">
          <span className={`text-xs sm:text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${!isSmeMode ? 'text-[#0C0C0C]' : 'text-[#0C0C0C]/30'}`}>
            For Enterprises
          </span>
          <button
            onClick={() => setIsSmeMode(!isSmeMode)}
            className="relative w-14 h-7 sm:w-16 sm:h-8 rounded-full cursor-pointer transition-colors duration-300 focus:outline-none"
            style={{ backgroundColor: isSmeMode ? '#B600A8' : '#0C0C0C' }}
            aria-label="Toggle SME services"
          >
            <div
              className="absolute top-1 sm:top-1 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-md transition-transform duration-300"
              style={{ transform: isSmeMode ? 'translateX(32px)' : 'translateX(4px)' }}
            />
          </button>
          <span className={`text-xs sm:text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${isSmeMode ? 'text-[#B600A8]' : 'text-[#0C0C0C]/30'}`}>
            For SMEs & Shops
          </span>
        </div>

        {/* Services List with borders */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {services.map((svc, idx) => (
            <FadeIn
              key={`${isSmeMode ? 'sme' : 'eng'}-${svc.num}`}
              delay={idx * 0.1}
              y={30}
              duration={0.7}
              className="border-b border-[rgba(12,12,12,0.15)]"
            >
              <div className="flex flex-col sm:flex-row items-baseline sm:items-center py-6 sm:py-10 md:py-12 gap-3 sm:gap-10 md:gap-14 group hover:bg-[#0C0C0C]/[0.02] transition-colors duration-300 px-2 sm:px-4 rounded-lg">

                {/* 01 Number Column */}
                <div className="font-black text-[#0C0C0C] leading-none text-[2.5rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[8.75rem] w-full sm:w-[25%] shrink-0">
                  {svc.num}
                </div>

                {/* Name & Description Stack Column */}
                <div className="flex flex-col gap-1.5 sm:gap-3 flex-1">
                  <h3 className="font-medium uppercase text-base sm:text-[1.5rem] md:text-[1.85rem] lg:text-[2.1rem] text-[#0C0C0C] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                    {svc.name}
                  </h3>
                  <p className="font-light leading-relaxed max-w-2xl text-xs sm:text-base md:text-[1.25rem] text-[#0C0C0C] opacity-60">
                    {svc.desc}
                  </p>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
