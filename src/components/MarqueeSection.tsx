import { useRef, useState, useEffect } from 'react';

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // Calculate sectionTop as top position in page
      const sectionTop = rect.top + window.scrollY;
      
      // Formula: (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load to initialize position
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const row1Images = [
    '/assets/marquee/row1/space-voyage.gif',
    '/assets/marquee/row1/codenest.gif',
    '/assets/marquee/row1/vex-ventures.gif',
    '/assets/marquee/row1/stellar-ai-v2.gif',
    '/assets/marquee/row1/asme.gif',
    '/assets/marquee/row1/transform-data.gif',
    '/assets/marquee/row1/vitara.gif',
    '/assets/marquee/row1/terra.gif',
    '/assets/marquee/row1/skyelite.gif',
    '/assets/marquee/row1/aethera.gif',
    '/assets/marquee/row1/designpro.gif',
  ];

  const row2Images = [
    '/assets/marquee/row2/stellar-ai.gif',
    '/assets/marquee/row2/xportfolio.gif',
    '/assets/marquee/row2/orbit-web3.gif',
    '/assets/marquee/row2/nexora.gif',
    '/assets/marquee/row2/evr-ventures.gif',
    '/assets/marquee/row2/planet-orbit.gif',
    '/assets/marquee/row2/new-era.gif',
    '/assets/marquee/row2/wealth.gif',
    '/assets/marquee/row2/luminex.gif',
    '/assets/marquee/row2/celestia.gif',
  ];

  // Tripled images for seamless rendering
  const r1Tripled = [...row1Images, ...row1Images, ...row1Images];
  const r2Tripled = [...row2Images, ...row2Images, ...row2Images];

  // Translation offsets
  // Row 1: Moves RIGHT on scroll (translateX(offset - 200))
  const translateRow1 = `${scrollOffset - 200}px`;
  // Row 2: Moves LEFT on scroll (translateX(-(offset - 200)))
  const translateRow2 = `${-(scrollOffset - 200)}px`;

  return (
    <section
      ref={sectionRef}
      id="marquee-scroll"
      className="bg-[#0C0C0C] pt-16 sm:pt-24 md:pt-32 pb-10 overflow-hidden w-full select-none"
    >
      <div className="flex flex-col gap-6">
        
        {/* Row 1 Container */}
        <div className="w-full overflow-hidden flex flex-nowrap">
          <div
            style={{
              transform: `translateX(${translateRow1})`,
              willChange: 'transform',
            }}
            className="flex gap-4 transition-transform duration-100 ease-out flex-row shrink-0"
          >
            {r1Tripled.map((url, i) => (
              <div
                key={`r1-${i}`}
                className="w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
              >
                <img
                  src={url}
                  alt={`Marquee item 1-${i}`}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 Container */}
        <div className="w-full overflow-hidden flex flex-nowrap">
          <div
            style={{
              transform: `translateX(${translateRow2})`,
              willChange: 'transform',
            }}
            className="flex gap-4 transition-transform duration-100 ease-out flex-row shrink-0"
          >
            {r2Tripled.map((url, i) => (
              <div
                key={`r2-${i}`}
                className="w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
              >
                <img
                  src={url}
                  alt={`Marquee item 2-${i}`}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
