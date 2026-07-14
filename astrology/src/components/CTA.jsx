import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CTABubbleButton from './CTABubbleButton';
import MagnetLines from './MagnetLines';
import GlareHover from './GlareHover';
import SplitHeading from './SplitHeading';

gsap.registerPlugin(ScrollTrigger);

const pills = [
  "Life Reading",
  "Your Chart",
  "Daily Companion",
  "Lucky Places",
  "World & Markets",
  "Child charts tomorrow",
  "Astrology For Dogs"
];

const readChartItems = [
  { label: '✦ Life Reading', href: '#birth-form' },
  { label: '⊙ Birth Chart', href: '#birth-form' },
  { label: '◎ Panchang Today', href: '#birth-form' },
  { label: '✧ Dasha Timeline', href: '#birth-form' },
];

const askItems = [
  { label: '↝ Love & Relationships' },
  { label: '↝ Career & Purpose' },
  { label: '↝ Health & Vitality' },
  { label: '↝ Wealth & Luck' },
  { label: '↝ World Markets' },
];

const CTA = () => {
  const sectionRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.cta-bg-wheel', {
        rotation: 360, duration: 180, repeat: -1, ease: 'none',
        transformOrigin: '50% 50%'
      });

      gsap.fromTo(
        linesRef.current,
        { y: '110%' },
        { 
          y: '0%', 
          duration: 1.2, 
          ease: 'expo.out', 
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true }
        }
      );

      gsap.from('.cta-elem', {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true }
      });
      
      gsap.from('.cta-pill', {
        scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.cta-pills-container', start: 'top 90%', once: true }
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-background pt-40 pb-58 overflow-hidden flex flex-col items-center justify-center">
      
      {/* MagnetLines — top-right corner decoration */}
      <div className="absolute top-0 right-0 pointer-events-none z-0 opacity-60">
        <MagnetLines
          rows={7}
          columns={7}
          containerSize="280px"
          lineColor="#c8a96e"
          lineWidth="0.6vmin"
          lineHeight="3.5vmin"
          baseAngle={-10}
        />
      </div>

      {/* MagnetLines — bottom-left corner decoration */}
      <div className="absolute bottom-0 left-0 pointer-events-none z-0 opacity-60">
        <MagnetLines
          rows={7}
          columns={7}
          containerSize="280px"
          lineColor="#c8a96e"
          lineWidth="0.6vmin"
          lineHeight="3.5vmin"
          baseAngle={20}
        />
      </div>

      {/* Background Subtle Graphic */}

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="cta-bg-wheel relative w-[600px] h-[600px] flex items-center justify-center opacity-30">
          <div className="absolute w-[400px] h-[400px] rounded-full border border-[#d6d0c4]"></div>
          <div className="absolute w-[500px] h-[500px] rounded-full border border-[#d6d0c4] border-dashed"></div>
          <div className="absolute w-full h-[1px] bg-[#d6d0c4]"></div>
          <div className="absolute w-[1px] h-full bg-[#d6d0c4]"></div>
          <div className="absolute top-0 w-1.5 h-1.5 rounded-full bg-[#c87941]"></div>
          <div className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-[#c87941]"></div>
          <div className="absolute left-0 w-1.5 h-1.5 rounded-full bg-[#c87941]"></div>
          <div className="absolute right-0 w-1.5 h-1.5 rounded-full bg-[#c87941]"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center flex flex-col items-center max-w-[800px] px-8">
        <h2 className="font-sans font-bold text-[60px] md:text-[80px] lg:text-[100px] leading-[0.85] tracking-tighter uppercase text-textDark flex flex-col items-center mb-12 w-full z-10 relative">
          <span className="overflow-hidden inline-block pb-2 self-start ml-[5%] md:ml-[15%]">
            <span ref={el => linesRef.current[0] = el} className="inline-block">YOUR CHART</span>
          </span>
          <span className="overflow-hidden inline-block pb-2 self-end mr-[5%] mt-1">
            <span ref={el => linesRef.current[1] = el} className="inline-flex items-center gap-4">
              IS <span className="text-[#c87941]">WAITING.</span>
            </span>
          </span>
        </h2>
        {/* Action Buttons + Explore together in one group */}
        <div className="cta-elem flex flex-col items-center gap-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start justify-center gap-6">
            <GlareHover className="rounded-[4px]" glareOpacity={0.25}>
              <button className="bg-[#12100e] text-[#f7f4eb] text-[10px] font-bold tracking-[2px] uppercase px-10 py-[18px] hover:bg-[#2d2927] transition-colors w-[240px] sm:w-auto relative z-0">
                Read My Chart →
              </button>
            </GlareHover>
            <GlareHover className="rounded-[4px]" glareOpacity={0.25}>
              <button className="bg-transparent border border-[#d6d0c4] text-[#12100e] text-[10px] font-bold tracking-[2px] uppercase px-10 py-[18px] hover:border-[#12100e] transition-colors w-[240px] sm:w-auto relative z-0">
                See what you can ask
              </button>
            </GlareHover>
          </div>

          {/* Explore all features — sits just below the two main buttons */}
          <div className="flex justify-center mt-6">
            <CTABubbleButton
              label="EXPLORE * ALL * FEATURES * "
              useCircularText={true}
              primary={false}
              subItems={pills.map(p => ({ label: p }))}
              animationEase="back.out(2)"
              staggerDelay={0.07}
            />
          </div>
        </div>
      </div>

    </section>
  );
};

export default CTA;


