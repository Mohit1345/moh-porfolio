import { useRef, useEffect, useState } from 'react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import ContactButton from './ContactButton';

interface HeroSectionProps {
  onContactClick: () => void;
  id?: string;
}

export default function HeroSection({ onContactClick, id }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const unmute = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
      window.removeEventListener('click', unmute);
      window.removeEventListener('scroll', unmute);
      window.removeEventListener('keydown', unmute);
    };
    window.addEventListener('click', unmute);
    window.addEventListener('scroll', unmute);
    window.addEventListener('keydown', unmute);
    return () => {
      window.removeEventListener('click', unmute);
      window.removeEventListener('scroll', unmute);
      window.removeEventListener('keydown', unmute);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 1.2) {
        video.currentTime = 0;
      }
    };
    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id={id || "hero"}
      className="relative h-screen w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none"
    >
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} duration={0.8} className="w-full">
        <nav className="flex justify-between items-center w-full max-w-[1400px] mx-auto px-6 sm:px-16 md:px-24 lg:px-32 pt-6 sm:pt-8 md:pt-10 text-[#D7E2EA] font-semibold uppercase tracking-widest text-[11px] sm:text-sm md:text-base">
          <span
            className="cursor-pointer font-black tracking-tighter text-lg sm:text-xl md:text-2xl hover:opacity-85 transition-opacity shrink-0 mr-4"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            MOHIT / AI
          </span>
          <div className="flex items-center gap-3 sm:gap-8 md:gap-12 flex-wrap justify-end">
            <button
              onClick={() => scrollToSection('about')}
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer text-[#D7E2EA]"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer text-[#D7E2EA]"
            >
              Price
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer text-[#D7E2EA]"
            >
              Projects
            </button>
            <button
              onClick={onContactClick}
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer text-[#B600A8] font-bold"
            >
              Contact
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* 2. Hero Heading */}
      <div className="flex-1 flex items-center justify-center relative w-full pt-4 md:pt-0 overflow-hidden">
        <div className="w-full overflow-hidden text-center select-none pointer-events-none px-4">
          <FadeIn delay={0.15} y={40} duration={0.9} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11vw] sm:text-[11.5vw] md:text-[12vw] mt-6 sm:mt-4 md:-mt-5">
              Hi, i&apos;m mohit
            </h1>
          </FadeIn>
          <FadeIn delay={0.25} y={20} duration={0.9}>
            <p className="text-[#D7E2EA]/80 font-semibold tracking-widest uppercase text-[10px] sm:text-xs md:text-sm mt-4 md:mt-2">Claude Certified Architect</p>
          </FadeIn>
        </div>

        {/* 3. Hero Avatar — large, centered, overlapping the text */}
        <div className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-[85vw] sm:w-[60vw] md:w-[50vw] lg:w-[42vw] max-w-[800px] transition-[z-index] duration-700 z-10`}>
          {/* Top-left floating accent */}
          <FadeIn delay={0.8} y={15} duration={1}>
            <div className="absolute -top-4 -left-6 sm:-top-6 sm:-left-10 md:-top-8 md:-left-14 z-20 flex flex-col items-start gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#B600A8] opacity-70 animate-pulse" />
              <div className="w-px h-10 sm:h-14 md:h-20 bg-gradient-to-b from-[#B600A8]/60 to-transparent" />
            </div>
          </FadeIn>

          {/* Top-right floating accent */}
          <FadeIn delay={0.9} y={15} duration={1}>
            <div className="absolute -top-4 -right-6 sm:-top-6 sm:-right-10 md:-top-8 md:-right-14 z-20 flex flex-col items-end gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#D7E2EA] opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="w-px h-10 sm:h-14 md:h-20 bg-gradient-to-b from-[#D7E2EA]/30 to-transparent" />
            </div>
          </FadeIn>

          <FadeIn delay={0.6} y={30} duration={1}>
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain pointer-events-none drop-shadow-[0_30px_60px_rgba(182,0,168,0.3)] hero-video"
              >
                <source src="/assets/hero/hero_transparent.webm" type="video/webm" />
                <source src="/assets/hero/hero_black.mp4" type="video/mp4" />
              </video>
          </FadeIn>

          {/* Mute/Unmute toggle */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 z-30 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors duration-300"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D7E2EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D7E2EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* 4. Bottom bar */}
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-16 md:px-24 lg:px-32 pb-8 sm:pb-14 md:pb-16 flex justify-between items-end z-20 gap-4">
        <FadeIn delay={0.35} y={20} duration={0.8} className="max-w-[140px] sm:max-w-[220px] md:max-w-[260px]">
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[0.65rem] sm:text-sm lg:text-[1.1rem]">
            an AI engineer building custom automations and intelligent systems
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} duration={0.8}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
