import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Calendar, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { ProjectData } from '../data';
import MediaRenderer from './MediaRenderer';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8">
        {/* Backdrop glass overlay */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="absolute inset-0 bg-[#0C0C0C]/85 backdrop-blur-md cursor-pointer"
        />

        {/* Modal body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 35 }}
          className="relative bg-[#111111] border border-[#D7E2EA]/20 rounded-2xl sm:rounded-[40px] w-full max-w-6xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col md:flex-row z-10 select-none max-h-[90vh] overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-5 sm:right-5 text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 z-50 cursor-pointer p-2 rounded-full bg-[#1c1c1c]/85 hover:bg-[#2c2c2c] shadow-lg"
          >
            <X size={18} />
          </button>

          {/* Left: Media Column */}
          <div className="flex-[1.4] bg-[#0b0b0b] p-4 sm:p-6 md:p-8 flex flex-col border-b md:border-b-0 md:border-r border-[#D7E2EA]/10 gap-4 sm:gap-6 overflow-y-auto min-h-0">
            {/* Hero Video or Image */}
            <div className="relative rounded-2xl sm:rounded-[24px] overflow-hidden border border-[#D7E2EA]/10 shadow-lg flex-1 min-h-[200px] sm:min-h-[260px] md:min-h-0">
              <MediaRenderer
                src={project.media.heroVideo || project.media.heroImage}
                alt={project.name}
                className="w-full h-full object-cover"
                controls={!!project.media.heroVideo}
                muted={!project.media.heroVideo}
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 uppercase text-[9px] sm:text-[10px] tracking-widest font-bold bg-[#0C0C0C]/80 px-2.5 py-1 rounded-full text-[#D7E2EA]">
                {project.media.heroVideo ? 'Project Demo' : 'Hero Showcase Render'}
              </div>
            </div>

            {/* Grid thumbnails */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 shrink-0">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-[#D7E2EA]/10 h-[80px] sm:h-[130px] md:h-[160px]">
                <MediaRenderer src={project.media.thumbnail1} alt="Preview 1" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-[#D7E2EA]/10 h-[80px] sm:h-[130px] md:h-[160px]">
                <MediaRenderer src={project.media.thumbnail2} alt="Preview 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Right: Info Column */}
          <div className="flex-1 p-4 sm:p-6 md:p-8 flex flex-col justify-between gap-6 overflow-y-auto min-h-0">
            <div className="space-y-5">
              <div className="pr-10">
                <span className="inline-block text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-[#B600A8] bg-[#B600A8]/10 px-3 py-1.5 rounded-full border border-[#B600A8]/20">{project.num} // {project.category}</span>
                <h3 className="text-xl sm:text-3xl md:text-4xl font-black uppercase text-[#D7E2EA] tracking-tight leading-none mt-3">
                  {project.name}
                </h3>
              </div>

              {/* Specs metadata */}
              <div className="space-y-3 border-t border-[rgba(215,226,234,0.1)] pt-4">
                <div className="flex gap-3 text-xs text-[#D7E2EA]/80 font-light">
                  <Calendar size={14} className="text-[#B600A8] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-[#D7E2EA] block uppercase tracking-wider text-[10px] mb-0.5">Client / Partner</span>
                    <p className="opacity-90">{project.client}</p>
                  </div>
                </div>

                <div className="flex gap-3 text-xs text-[#D7E2EA]/80 font-light">
                  <Layers size={14} className="text-[#7621B0] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-[#D7E2EA] block uppercase tracking-wider text-[10px] mb-0.5">Role / Discipline</span>
                    <p className="opacity-90">{project.role}</p>
                  </div>
                </div>

                <div className="flex gap-3 text-xs text-[#D7E2EA]/80 font-light">
                  <Cpu size={14} className="text-[#BE4C00] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-[#D7E2EA] block uppercase tracking-wider text-[10px] mb-0.5">Software Stack</span>
                    <p className="opacity-90">{project.software}</p>
                  </div>
                </div>
              </div>

              {/* Narrative */}
              <div className="space-y-2 border-t border-[rgba(215,226,234,0.1)] pt-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D7E2EA]/40">Chronicle</span>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/80">
                  {project.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D7E2EA]/40 block">Key Benchmarks</span>
                <ul className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs font-light text-[#D7E2EA]/70">
                      <ShieldCheck size={14} className="text-[#B600A8] shrink-0 mt-0.5" />
                      <span className="leading-tight">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Bottom */}
            <div className="border-t border-[rgba(215,226,234,0.1)] pt-5 shrink-0">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#D7E2EA] text-[#0C0C0C] font-bold text-center uppercase tracking-widest text-xs inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(215,226,234,0.3)] hover:-translate-y-0.5 active:scale-95"
              >
                Launch Live View <ExternalLink size={14} />
              </a>
              {project.media.videoUrl && (
                <a
                  href={project.media.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full mt-3 py-3 px-6 rounded-2xl border border-[#D7E2EA]/20 text-[#D7E2EA] font-semibold text-center uppercase tracking-widest text-[10px] inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-[#D7E2EA]/5 hover:border-[#D7E2EA]/40"
                >
                  Watch Demo Video
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
