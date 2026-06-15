import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import MediaRenderer from './MediaRenderer';
import { ProjectData, projectsData } from '../data';

interface ProjectsSectionProps {
  onProjectClick: (project: ProjectData) => void;
  id?: string;
}

export default function ProjectsSection({ onProjectClick, id }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const projects: ProjectData[] = projectsData;

  return (
    <section
      ref={containerRef}
      id={id || "projects"}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pb-32 pt-20 sm:pt-24 px-4 sm:px-16 md:px-24 lg:px-32 -mt-10 sm:-mt-12 md:-mt-14 z-20 relative select-none"
    >
      <div className="w-full max-w-[1400px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-20 md:mb-24">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[2.5rem] sm:text-[6.5rem] md:text-[8.5rem] lg:text-[10rem]">
              Project
            </h2>
          </FadeIn>
        </div>

        {/* Sticky-Stacking Cards Container */}
        <div className="w-full flex flex-col gap-10">
          {projects.map((proj, idx) => (
            <StickyCard
              key={proj.num}
              project={proj}
              idx={idx}
              totalCards={projects.length}
              onLiveClick={() => onProjectClick(proj)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface StickyCardProps {
  project: ProjectData;
  idx: number;
  totalCards: number;
  onLiveClick: () => void;
  key?: any;
}

function StickyCard({ project, idx, totalCards, onLiveClick }: StickyCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [hoveredThumb, setHoveredThumb] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start start", "end start"]
  });

  const targetScale = 1 - (totalCards - 1 - idx) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.9], [1, 0.85]);
  const offsetTop = `${idx * 28 + 120}px`;

  return (
    <div
      ref={frameRef}
      className="relative w-full h-[85vh] flex items-start justify-center"
      style={{
        position: 'sticky',
        top: offsetTop,
        zIndex: idx,
      }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          willChange: 'transform, opacity',
        }}
        className="w-full h-[76vh] md:h-[73vh] rounded-2xl sm:rounded-[40px] md:rounded-[50px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-3 sm:p-5 md:p-6 lg:p-7 flex flex-col justify-between shadow-[0_-20px_40px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        {/* Top row */}
        <div className="flex flex-row flex-wrap justify-between items-center gap-3 sm:gap-4 w-full border-b border-[#D7E2EA]/10 pb-3 sm:pb-5 md:pb-6 shrink-0">
          <div className="flex items-center gap-2 sm:gap-5">
            <span className="font-semibold text-[2rem] sm:text-[3.5rem] md:text-[5rem] text-[#D7E2EA] leading-none">
              {project.num}
            </span>
            <div className="flex flex-col">
              <span className="text-[9px] sm:text-[10px] md:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium leading-none mb-1">
                {project.category}
              </span>
              <h3 className="text-sm sm:text-xl md:text-2xl lg:text-[1.7rem] font-black uppercase text-[#D7E2EA] tracking-normal leading-tight">
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton label="Live Project" onClick={onLiveClick} />
        </div>

        {/* Bottom row: Two column image grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 md:gap-5 mt-3 sm:mt-5 md:mt-6 overflow-hidden flex-1 min-h-0">

          {/* Left column (40% width) has 2 stacked images/videos */}
          <div className="md:col-span-4 flex flex-col justify-between gap-3 sm:gap-4 h-full min-h-0">
            <div
              className="w-full overflow-hidden rounded-xl sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/10 h-[90px] sm:h-[160px] md:h-[43%] shrink-0 md:shrink cursor-pointer"
              onMouseEnter={() => setHoveredThumb(project.media.thumbnail1)}
              onMouseLeave={() => setHoveredThumb(null)}
            >
              <MediaRenderer
                src={project.media.thumbnail1}
                alt={`${project.name} graphic 1`}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 ease-out hover:scale-[1.03]"
              />
            </div>

            <div
              className="w-full overflow-hidden rounded-xl sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/10 h-[110px] sm:h-[200px] md:h-[53%] flex-1 md:flex-none min-h-0 cursor-pointer"
              onMouseEnter={() => setHoveredThumb(project.media.thumbnail2)}
              onMouseLeave={() => setHoveredThumb(null)}
            >
              <MediaRenderer
                src={project.media.thumbnail2}
                alt={`${project.name} graphic 2`}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right column (60% width) — shows hovered thumbnail or default hero video/image */}
          <div className="md:col-span-6 rounded-xl sm:rounded-[30px] md:rounded-[40px] border border-[#D7E2EA]/15 overflow-hidden h-[160px] sm:h-[300px] md:h-full min-h-0 relative">
            {/* Default hero video/image */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredThumb ? 'opacity-0' : 'opacity-100'}`}>
              <MediaRenderer
                src={project.media.heroVideo || project.media.heroImage}
                alt={`${project.name} showcase`}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Hovered thumbnail preview */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredThumb ? 'opacity-100' : 'opacity-0'}`}>
              {hoveredThumb && (
                <MediaRenderer
                  src={hoveredThumb}
                  alt={`${project.name} preview`}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
