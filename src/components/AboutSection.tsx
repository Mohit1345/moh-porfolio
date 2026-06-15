import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';

interface AboutSectionProps {
  onContactClick: () => void;
  id?: string;
}

export default function AboutSection({ onContactClick, id }: AboutSectionProps) {
  const animatedParagraph = 
    "I'm Mohit, an AI Engineer specializing in intelligent automation and robust software solutions. From establishing AI-driven video startups to crafting enterprise CRM systems and smart virtual agents, I thrive on automating complex workflows and creating sophisticated AI tools tailored directly to modern business needs.";

  return (
    <section
      id={id || "about"}
      className="relative min-h-screen w-full flex flex-col justify-center items-center bg-[#0C0C0C] overflow-hidden px-6 sm:px-16 md:px-24 lg:px-32 py-20 sm:py-32 md:py-40 z-10"
    >
      {/* 4 Decorative 3D images positioned absolutely in corners */}
      
      {/* 1. Moon Icon (Top-Left) */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="/assets/about/moon-icon.png"
            alt="Decorative Moon"
            className="w-[120px] sm:w-[160px] md:w-[210px] object-contain drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
            referrerPolicy="no-referrer"
          />
        </FadeIn>
      </div>

      {/* 2. 3D Object (Bottom-Left) */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="/assets/about/3d-object.png"
            alt="Decorative Object"
            className="w-[100px] sm:w-[140px] md:w-[180px] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            referrerPolicy="no-referrer"
          />
        </FadeIn>
      </div>

      {/* 3. Lego Icon (Top-Right) */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="/assets/about/lego-icon.png"
            alt="Decorative Lego"
            className="w-[120px] sm:w-[160px] md:w-[210px] object-contain drop-shadow-[0_10px_30px_rgba(255,255,255,0.05)]"
            referrerPolicy="no-referrer"
          />
        </FadeIn>
      </div>

      {/* 4. 3D Group (Bottom-Right) */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 select-none pointer-events-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="/assets/about/3d-group.png"
            alt="Decorative 3D Group"
            className="w-[130px] sm:w-[170px] md:w-[220px] object-contain drop-shadow-[0_15px_40px_rgba(182,0,168,0.15)]"
            referrerPolicy="no-referrer"
          />
        </FadeIn>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-4xl w-full flex flex-col items-center justify-center text-center z-10 relative">
        
        {/* Heading: "About me" */}
        <FadeIn delay={0} y={40} duration={0.8}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[3.5rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem]">
            About me
          </h2>
        </FadeIn>

        {/* Gap spacing: gap-10 sm:gap-14 md:gap-16 to next element */}
        <div className="h-10 sm:h-14 md:h-16" />

        {/* Character-by-character Animated Text block */}
        <div className="max-w-[560px] w-full">
          <AnimatedText
            text={animatedParagraph}
            className="font-medium text-[#D7E2EA] leading-relaxed text-base sm:text-lg md:text-[1.35rem]"
          />
        </div>

        {/* Gap spacing: gap-16 sm:gap-20 md:gap-24 to ContactButton */}
        <div className="h-16 sm:h-20 md:h-24" />

        {/* ContactButton */}
        <FadeIn delay={0.2} y={20} duration={0.6}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>

      </div>
    </section>
  );
}
