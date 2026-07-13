import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitHeading — editorial masked word-reveal heading.
 * 
 * Each word is wrapped in an overflow-hidden mask. The inner span slides
 * up from y:110% to y:0 with a stagger, creating a clean film-like reveal.
 * 
 * Props:
 *  - lines: string[]  — each entry is a line of the heading
 *  - weights: ('light'|'medium'|'bold'|'black'|'italic')[] — one per line
 *  - className: string — extra classes on the wrapper
 *  - size: 'hero' | 'section' | 'sub' — font size preset
 *  - trigger: 'scroll' | 'load' — when to start
 *  - delay: number — initial delay in seconds
 */
const SIZES = {
  hero: 'text-[72px] sm:text-[90px] md:text-[108px] leading-[0.97]',
  section: 'text-[44px] sm:text-[56px] leading-[1.05]',
  sub: 'text-[32px] sm:text-[40px] leading-[1.1]',
};

const WEIGHT_MAP = {
  light: 'font-light font-serif',
  medium: 'font-medium font-serif italic',
  bold: 'font-bold font-serif',
  black: 'font-black font-serif',
  italic: 'italic font-light font-serif',
};

const SplitHeading = ({
  lines = [],
  weights = [],
  className = '',
  size = 'section',
  trigger = 'scroll',
  delay = 0,
}) => {
  const containerRef = useRef(null);
  const wordRefs = useRef([]);

  useEffect(() => {
    const els = wordRefs.current.filter(Boolean);
    if (!els.length) return;

    gsap.set(els, { y: '110%' });

    const anim = () => {
      gsap.to(els, {
        y: '0%',
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.065,
        delay,
      });
    };

    let st;
    if (trigger === 'scroll') {
      st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 82%',
        onEnter: anim,
        // once: true
      });
    } else {
      anim();
    }

    return () => {
      if (st) st.kill();
    };
  }, [trigger, delay]);

  let wordIndex = 0;

  return (
    <div ref={containerRef} className={`flex flex-col ${className}`}>
      {lines.map((line, li) => {
        const weight = weights[li] || 'light';
        const words = line.split(' ');
        return (
          <div key={li} className="flex flex-wrap gap-x-[0.25em]">
            {words.map((word, wi) => {
              const idx = wordIndex++;
              return (
                <span key={wi} className="overflow-hidden inline-block leading-[1.05]">
                  <span
                    ref={el => { wordRefs.current[idx] = el; }}
                    className={`inline-block tracking-tight text-textDark ${SIZES[size]} ${WEIGHT_MAP[weight]}`}
                    style={{ display: 'inline-block' }}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default SplitHeading;
