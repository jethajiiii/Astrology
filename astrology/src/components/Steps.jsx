import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    icon: '☷',
    title: 'Enter your birth details',
    desc: 'Date, time and place — once. No account, no email. The only input the engine ever needs.'
  },
  {
    num: '02',
    icon: '✦',
    title: 'We rebuild your sky',
    desc: 'The engine reconstructs every planet\'s exact position at your birth minute — real astronomy, in milliseconds, on your device.'
  },
  {
    num: '03',
    icon: '◎',
    title: 'Explore, decide, return',
    desc: 'Read your life, time a decision, map a move, check a match. Come back for the next question — your chart\'s already here.'
  }
];

const Steps = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.steps-header-elem', {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true }
      });

      // Steps animation
      gsap.from('.step-item', {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.steps-container', start: 'top 80%', once: true }
      });
      
      // Step numbers scale up
      gsap.from('.step-num', {
        scale: 0.8, opacity: 0, duration: 1, stagger: 0.2, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.steps-container', start: 'top 80%', once: true }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-background py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8 md:px-16">
        
        {/* Header */}
        <div className="text-center mb-24 flex flex-col items-center">
          <p className="steps-header-elem text-[10px] font-bold uppercase tracking-[2px] text-[#c87941] mb-6">
            ● It takes about a minute
          </p>
          <h2 className="steps-header-elem font-serif text-[48px] sm:text-[60px] font-light text-textDark leading-tight tracking-tight">
            Three Steps, And You'll Know.
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="steps-container grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-16">
          {steps.map((step, i) => (
            <div key={i} className="step-item flex flex-col items-start relative">
              
              {/* Background oversized number */}
              <div className="step-num font-serif text-[120px] lg:text-[160px] font-light leading-none text-[#ede9e0] absolute -top-[40px] lg:-top-[60px] -left-[10px] z-0 select-none pointer-events-none">
                {step.num}
              </div>

              {/* Content overlay */}
              <div className="relative z-10 pt-10 lg:pt-16">
                <div className="w-10 h-10 rounded-full border border-[#d6d0c4] flex items-center justify-center text-[18px] text-[#c87941] mb-8 bg-background">
                  {step.icon}
                </div>
                <h3 className="font-serif text-[24px] font-medium text-textDark leading-snug mb-4">
                  {step.title}
                </h3>
                <p className="text-[14px] font-light text-[#645e57] leading-relaxed">
                  {step.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Steps;
