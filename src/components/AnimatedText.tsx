import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  id?: string;
}

export default function AnimatedText({ text, className = "", id }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  // Split text into characters.
  const chars = text.split("");

  return (
    <p id={id} ref={containerRef} className={`${className} flex flex-wrap justify-center text-center relative`}>
      {chars.map((char, index) => {
        // Distribute progress range smoothly across characters
        const start = index / chars.length;
        const end = Math.min(1, (index + 4) / chars.length); // slight overlap for soft blending
        return (
          <Character key={index} progress={scrollYProgress} start={start} end={end} char={char} />
        );
      })}
    </p>
  );
}

function Character({
  char,
  progress,
  start,
  end
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  key?: any;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block cursor-default whitespace-pre">
      {/* Invisible placeholder / Background character at 0.2 opacity */}
      <span className="opacity-20 text-[#D7E2EA]">{char}</span>
      {/* Animated absolute position character */}
      <motion.span
        style={{ opacity }}
        className="absolute top-0 left-0 text-[#D7E2EA]"
      >
        {char}
      </motion.span>
    </span>
  );
}
