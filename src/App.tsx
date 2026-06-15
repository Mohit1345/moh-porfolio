import { useState } from 'react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactModal from './components/ContactModal';
import ProjectModal from './components/ProjectModal';
import { Sparkles, Copyright, Mail, ArrowUp } from 'lucide-react';
import { ProjectData } from './data';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans antialiased overflow-x-clip relative select-none selection:bg-[#B600A8] selection:text-white">
      
      {/* 1. Hero Section */}
      <HeroSection 
        onContactClick={() => setIsContactOpen(true)} 
        id="hero"
      />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection 
        onContactClick={() => setIsContactOpen(true)} 
        id="about"
      />

      {/* 4. Services Section */}
      <ServicesSection id="services" />

      {/* 5. Projects Section */}
      <ProjectsSection 
        onProjectClick={(proj) => setSelectedProject(proj)} 
        id="projects"
      />

      {/* 6. Footer bar */}
      <footer className="bg-[#0C0C0C] py-16 sm:py-20 md:py-24 px-6 sm:px-16 md:px-24 lg:px-32 border-t border-[rgba(215,226,234,0.08)] z-20 relative overflow-hidden">
        {/* Subtle grid blur sphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#B600A8]/5 blur-[120px] pointer-events-none z-0" />
        
        <div className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          
          {/* Copyright details */}
          <div className="flex flex-col gap-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[#D7E2EA]">
              <Sparkles size={16} className="text-[#B600A8]" />
              <span className="font-bold tracking-wider uppercase text-sm">Mohit // AI Engineer</span>
            </div>
            <p className="text-[#D7E2EA]/40 text-xs font-light max-w-sm">
              Developing intelligent automated systems, complete product pipelines, and seamless CRM integrations to power ambitious businesses.
            </p>
          </div>

          {/* Quick links to scroll back to top */}
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer font-medium"
            >
              Scroll to top <ArrowUp size={12} />
            </button>
            <button 
              onClick={() => setIsContactOpen(true)}
              className="hover:text-[#B600A8] transition-colors cursor-pointer font-semibold"
            >
              Get in Touch
            </button>
          </div>

          {/* Direct channels */}
          <div className="flex flex-col items-center md:items-end gap-1.5 text-xs text-[#D7E2EA]/50 font-light text-center md:text-right">
            <span>AVAILABLE FOR COMMISSION // 2026</span>
            <a 
              href="mailto:chawlamohit45@gmail.com" 
              className="text-[#D7E2EA] hover:text-[#B600A8] transition-colors flex items-center gap-2 font-medium"
            >
              <Mail size={14} /> chawlamohit45@gmail.com
            </a>
            <span className="text-[#D7E2EA]/60">+91 878 804 8237</span>
            <div className="flex gap-4 mt-2">
              <a href="https://www.linkedin.com/in/mohit-chawla13/" target="_blank" rel="noreferrer" className="text-[#D7E2EA] hover:text-[#B600A8] transition-colors font-bold tracking-widest uppercase">LinkedIn</a>
              <a href="https://github.com/mohit1345" target="_blank" rel="noreferrer" className="text-[#D7E2EA] hover:text-[#B600A8] transition-colors font-bold tracking-widest uppercase">GitHub</a>
            </div>
          </div>

        </div>

        {/* Legal micro bar */}
        <div className="w-full mx-auto mt-10 pt-6 border-t border-[rgba(215,226,234,0.05)] flex items-center justify-center gap-1.5 text-[10px] text-[#D7E2EA]/30 tracking-widest uppercase">
          <Copyright size={10} /> 2026 Mohit AI Solutions. All Rights Reserved.
        </div>
      </footer>

      {/* Interactive Forms and Project spec drawers */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

    </div>
  );
}
