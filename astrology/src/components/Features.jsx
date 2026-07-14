import React, { useEffect, useRef } from 'react';
import ElectricBorder from './ElectricBorder';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScoreRow = ({ score, title, text, isLast }) => (
  <div className={`flex items-start gap-6 px-8 sm:px-10 py-8 ${!isLast ? 'border-b border-[#e6e1d6]' : ''}`}>
    <div className="font-serif text-[60px] sm:text-[68px] text-[#c2baa6] leading-none shrink-0 font-light -mt-2">
      {score}
    </div>
    <div className="flex flex-col pt-1">
      <h4 className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#5e5852] mb-1.5">
        {title}
      </h4>
      <p className="text-[#8b847a] text-[13px] sm:text-[14px] font-light leading-snug">
        {text}
      </p>
    </div>
  </div>
);

const Features = () => {
  const containerRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      linesRef.current,
      { y: '110%' },
      { 
        y: '0%', 
        duration: 1.2, 
        ease: 'expo.out', 
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-background py-24 px-6 md:px-12 flex justify-center">
      <div className="max-w-[1100px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        {/* Left Column */}
        <div className="flex flex-col items-start pr-0 lg:pr-10">
          <span className="text-[#a8a196] text-[10px] uppercase tracking-[1.5px] font-bold mb-6">
            A real answer, not a horoscope
          </span>
          <h2 className="font-sans font-bold text-[60px] lg:text-[72px] leading-[0.85] tracking-tighter uppercase text-textDark flex flex-col items-start mb-10 w-full">
            <span className="overflow-hidden inline-block pb-2 self-center mr-16">
              <span ref={el => linesRef.current[0] = el} className="inline-block">FORM.</span>
            </span>
            <span className="overflow-hidden inline-block pb-2 self-start -ml-2">
              <span ref={el => linesRef.current[1] = el} className="inline-block">INTENTION.</span>
            </span>
            <span className="overflow-hidden inline-block pb-2 self-end mr-4">
              <span ref={el => linesRef.current[2] = el} className="inline-block">PRESENCE.</span>
            </span>
          </h2>
          <p className="text-[#645e57] text-[15px] font-light leading-relaxed mb-10 max-w-[420px]">
            No jargon, no wheels to decode. Thirteen life areas, each scored and explained — with the exact windows to act. Here's a glimpse of what lands the moment you press reveal.
          </p>
          
          {/* Badges */}
          <div className="flex flex-wrap gap-3">
            {['13 LIFE AREAS', 'BEST DATES TO ACT', 'MARRIAGE MATCH', 'PLAIN WORDS'].map((text, i) => (
              <span key={i} className="border border-[#d6d0c4] rounded-[20px] px-4 py-2 text-[9px] font-bold uppercase tracking-[1px] text-[#8b847a]">
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex justify-center lg:justify-end">
          <ElectricBorder 
            color="#c87941" 
            speed={2} 
            chaos={0.10} 
            borderRadius={4} 
            className="w-[540px] max-w-[540px] h-full"
          >
            <div className="border border-[#e6e1d6] flex flex-col w-full h-full bg-background pb-[2px]" style={{ minHeight: '100%' }}>
              
              <ScoreRow score="82" title="LOVE & MARRIAGE" text="Strong 7th house — a committed window opens 2026-27." />
              <ScoreRow score="74" title="CAREER & WORK" text="Saturn maturing — steady climb, a real step-up mid-2026." />
              <ScoreRow score="68" title="MONEY & WEALTH" text="Build reserves now; the freer phase begins next spring." />
              <ScoreRow score="79" title="HEALTH & VITALITY" text="Solid baseline — watch rest cycles through the eclipse." isLast={true} />
              
              {/* Box Footer */}
              <div className="border-t border-[#e6e1d6] px-8 sm:px-10 py-6 text-[8px] sm:text-[9px] uppercase tracking-[1.5px] text-[#a39c92] leading-[1.8] font-bold bg-[#fcfbfa]/20 rounded-b-[4px] mt-auto">
                VERDICT: MARRIAGE. WINDOW OPENS 2026-27 · FAVOURABLE. 7TH LORD IN KENDRA · JUPITER ASPECTS 7TH · BPHS 7.42 · WEIGHT 0.82
              </div>

            </div>
          </ElectricBorder>
        </div>

      </div>
    </section>
  );
};

export default Features;
