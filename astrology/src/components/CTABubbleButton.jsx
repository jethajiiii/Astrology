import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import GlareHover from './GlareHover';
import CircularText from './CircularText';

/**
 * CTABubbleButton — adapted from React Bits BubbleMenu.
 * Symmetric fan layout: 4 pills on top row, 3 on bottom row,
 * perfectly balanced left ↔ right around the button center.
 */

// Symmetrical 2-row grid layout — emits BELOW button, no rotation, equal spacing
const ROW1 = [-300, 0, 300];          // 3 items, first row below button
const ROW2 = [-420, -140, 140, 420];  // 4 items, second row below
const OFFSETS = [
  ...ROW1.map(x => ({ x, y: 100, rot: 0 })),
  ...ROW2.map(x => ({ x, y: 210, rot: 0 })),
];

const CTABubbleButton = ({
  label,
  subItems = [],
  primary = false,
  useCircularText = false,
  animationEase = 'back.out(1.7)',
  animationDuration = 0.5,
  staggerDelay = 0.07,
}) => {
  const [open, setOpen] = useState(false);
  const bubblesRef = useRef([]);
  const containerRef = useRef(null);

  const toggle = () => setOpen(v => !v);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Animate bubbles in / out
  useEffect(() => {
    const bubbles = bubblesRef.current.filter(Boolean);
    if (!bubbles.length) return;

    if (open) {
      bubbles.forEach((el, i) => {
        const off = OFFSETS[i] || OFFSETS[OFFSETS.length - 1];
        gsap.set(el, { x: 0, y: 0, scale: 0, opacity: 0, rotation: 0, display: 'flex' });
        gsap.to(el, {
          x: off.x,
          y: off.y,
          rotation: off.rot,
          scale: 1,
          opacity: 1,
          duration: animationDuration,
          ease: animationEase,
          delay: i * staggerDelay,
        });
      });
    } else {
      const bs = bubblesRef.current.filter(Boolean);
      gsap.to(bs, {
        scale: 0, opacity: 0, duration: 0.18,
        ease: 'power2.in',
        stagger: { each: 0.03, from: 'end' },
        onComplete: () => {
          bs.forEach(el => { if (el) gsap.set(el, { display: 'none', x: 0, y: 0 }); });
        }
      });
    }
  }, [open, animationDuration, animationEase, staggerDelay]);

  return (
    <div ref={containerRef} className="relative inline-flex flex-col items-center">
      {/* Main Button */}
      {useCircularText ? (
        <div 
          onClick={toggle} 
          className={`relative z-30 flex items-center justify-center transition-opacity duration-300 ${open ? 'opacity-50' : ''}`}
        >
          <CircularText 
            text={label} 
            spinDuration={20} 
            onHover="speedUp" 
            className="w-[110px] h-[110px] text-[#8b847a]"
          />
          <span className="absolute text-[18px] text-[#c87941] pointer-events-none">
            {open ? '×' : '↗'}
          </span>
        </div>
      ) : (
        <GlareHover className="rounded-none" glareOpacity={0.25}>
          <button
            onClick={toggle}
            className={[
              'text-[10px] font-bold tracking-[2px] uppercase px-10 py-[18px] transition-all duration-300 relative z-30',
              primary
                ? 'bg-[#12100e] text-[#f7f4eb] hover:bg-[#2d2927]'
                : 'bg-transparent border border-[#d6d0c4] text-[#12100e] hover:border-[#12100e]',
              open ? 'opacity-60' : '',
            ].join(' ')}
            aria-expanded={open}
          >
            {label} {open ? '×' : '↗'}
          </button>
        </GlareHover>
      )}

      {/* Bubble Sub-Items — scattered from button center */}
      {subItems.map((item, i) => (
        <a
          key={i}
          href={item.href || '#'}
          ref={el => { bubblesRef.current[i] = el; }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden items-center justify-center whitespace-nowrap rounded-[18px] px-8 py-5 text-[15px] font-semibold shadow-xl border border-[#e6e1d6] bg-[#f7f4eb] text-[#12100e] hover:bg-[#12100e] hover:text-[#f7f4eb] hover:border-[#12100e] transition-colors duration-200 cursor-pointer z-20 overflow-hidden group"
          style={{ transformOrigin: 'center center', willChange: 'transform, opacity', minWidth: '130px' }}
          onClick={() => setOpen(false)}
        >
          <style>{`
            .pill-glare {
              background-image: linear-gradient(-45deg, transparent 40%, rgba(200,121,65,0.2) 50%, transparent 60%);
              background-size: 250% 250%;
              background-position: -100% -100%;
              transition: opacity 0.3s ease, background-position 0.65s ease;
            }
            .group:hover .pill-glare {
              opacity: 1;
              background-position: 100% 100%;
            }
          `}</style>
          {/* Inline glare overlay */}
          <span className="absolute inset-0 pointer-events-none rounded-[18px] opacity-0 pill-glare overflow-hidden z-50" />
          <span className="relative z-10">{item.label}</span>
        </a>
      ))}
    </div>
  );
};

export default CTABubbleButton;
