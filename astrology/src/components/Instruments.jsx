import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';

const instruments = [
  {
    num: '01', icon: '☽',
    tag: 'START HERE', tagColor: '#f0ebe2', tagText: '#8b847a',
    title: 'Life Reading',
    desc: 'Your whole life in plain sentences — love, work, money, health and nine more, each scored and explained, with the best dates to act.',
    image: '/life_reading.png',
  },
  {
    num: '02', icon: '⊕',
    tag: 'PRO BETA', tagColor: '#eae5f0', tagText: '#7b6fac',
    title: 'Your Chart',
    desc: 'Every chart, every timing cycle, every strength score — the depth a professional astrologer pays for, open and free in your browser.',
    image: '/birth_chart.png',
  },
  {
    num: '03', icon: '🌙',
    tag: 'FREE', tagColor: '#f0ebe2', tagText: '#8b847a',
    title: 'Daily Companion',
    desc: 'A pocket guide that reads each morning for you — good hours, hours to skip, and Ask Guruji, an AI astrologer you can just talk to.',
    image: '/daily_companion.png',
  },
  {
    num: '04', icon: '☰',
    tag: null,
    title: 'Lucky Places',
    desc: 'Love, work and money scored city by city across the world — drawn from your own birth moment, not a generic list.',
    image: '/lucky_places.png',
  },
  {
    num: '05', icon: '♄',
    tag: 'PREMIUM', tagColor: '#f9f3e2', tagText: '#c08040',
    title: 'World & Markets',
    desc: 'The same engine pointed at gold, silver and world events — every signal shows its reasoning, with honest accuracy numbers.',
    image: '/world_markets.png',
  },
];

function InstrumentRow({ item, isFirst, speed = 18 }) {
  const itemRef = useRef(null);
  const marqueeRef = useRef(null);
  const marqueeInnerRef = useRef(null);
  const animationRef = useRef(null);
  const [repetitions, setRepetitions] = useState(4);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const findClosestEdge = (mouseX, mouseY, width, height) => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
  };

  useEffect(() => {
    const calc = () => {
      if (!marqueeInnerRef.current) return;
      const part = marqueeInnerRef.current.querySelector('.marquee-part');
      if (!part) return;
      const cw = part.offsetWidth;
      const vw = window.innerWidth;
      setRepetitions(Math.max(4, Math.ceil(vw / cw) + 2));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [item.title]);

  useEffect(() => {
    const setup = () => {
      if (!marqueeInnerRef.current) return;
      const part = marqueeInnerRef.current.querySelector('.marquee-part');
      if (!part) return;
      const cw = part.offsetWidth;
      if (cw === 0) return;
      if (animationRef.current) animationRef.current.kill();
      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -cw, duration: speed, ease: 'none', repeat: -1,
      });
    };
    const t = setTimeout(setup, 50);
    return () => { clearTimeout(t); if (animationRef.current) animationRef.current.kill(); };
  }, [item.title, repetitions, speed]);

  const handleMouseEnter = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);
    gsap.timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' }, 0);
  };

  const handleMouseLeave = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);
    gsap.timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0);
  };

  return (
    <div
      ref={itemRef}
      className="relative overflow-hidden cursor-pointer group"
      style={{ borderTop: isFirst ? '1px solid #e6e1d6' : 'none' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static content */}
      <div className="flex items-center gap-8 px-10 md:px-16 py-10 border-b border-[#e6e1d6]">
        {/* Number + Icon */}
        <div className="flex flex-col items-center gap-1 w-10 shrink-0">
          <span className="text-[12px] font-bold text-[#c2baa6]">{item.num}</span>
          <span className="text-[18px] text-[#8b847a]">{item.icon}</span>
        </div>

        {/* Left text */}
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex items-center gap-3">
            <h3 className="font-serif text-[26px] md:text-[30px] font-medium text-textDark leading-tight">{item.title}</h3>
            {item.tag && (
              <span
                className="text-[9px] font-bold uppercase tracking-[1px] px-2.5 py-1 rounded-[20px]"
                style={{ backgroundColor: item.tagColor, color: item.tagText }}
              >
                {item.tag}
              </span>
            )}
          </div>
          <p className="text-[14px] font-light text-[#645e57] leading-relaxed max-w-[460px]">{item.desc}</p>
        </div>

        {/* Right preview */}
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <div className="w-[220px] h-[120px] rounded-[4px] overflow-hidden bg-[#ede9e0]">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
          </div>
          <span className="text-[11px] font-bold tracking-[1.5px] text-[#8b847a] group-hover:text-textDark transition-colors">OPEN →</span>
        </div>
      </div>

      {/* Marquee overlay — slides in on hover */}
      <div
        ref={marqueeRef}
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none translate-y-[101%] flex items-center"
        style={{ backgroundColor: '#1a1713' }}
      >
        <div ref={marqueeInnerRef} className="h-full w-fit flex items-center">
          {[...Array(repetitions)].map((_, idx) => (
            <div className="marquee-part flex items-center shrink-0" key={idx}>
              <span
                className="whitespace-nowrap uppercase font-serif font-light text-[4vh] leading-[1] px-[3vw]"
                style={{ color: '#f7f4eb' }}
              >
                {item.title}
              </span>
              <div
                className="w-[180px] h-[9vh] mx-[2vw] rounded-[50px] bg-cover bg-center shrink-0"
                style={{ backgroundImage: `url(${item.image})` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Instruments = () => {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.set(leftRef.current, { x: -100, opacity: 0 });
    gsap.set(rightRef.current, { x: 100, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        end: 'top 30%',
        scrub: 1, // Smoothly binds the animation to the scroll position
      }
    });

    tl.to(leftRef.current, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      .to(rightRef.current, { x: 0, opacity: 1, ease: 'power2.out' }, 0);

    // Un-scrubbed blast-in for the huge text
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

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section className="w-full bg-background" ref={containerRef}>
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-10 md:px-16 pt-20 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end border-b border-[#e6e1d6] overflow-hidden">
        <div ref={leftRef}>
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#c87941] mb-6">✦ The Instruments</p>
          <h2 className="font-sans font-bold text-[60px] lg:text-[72px] leading-[0.85] tracking-tighter uppercase text-textDark flex flex-col items-start mb-6 w-full -ml-2">
            <span className="overflow-hidden inline-block pb-2 self-start mr-10">
              <span ref={el => linesRef.current[0] = el} className="inline-block">FIVE</span>
            </span>
            <span className="overflow-hidden inline-block pb-2 self-center -ml-4">
              <span ref={el => linesRef.current[1] = el} className="inline-block">INSTRUMENTS.</span>
            </span>
            <span className="overflow-hidden inline-block pb-2 self-end mr-6">
              <span ref={el => linesRef.current[2] = el} className="inline-block">ONE SKY.</span>
            </span>
          </h2>
        </div>
        <div ref={rightRef}>
          <p className="text-[15px] font-light text-[#645e57] leading-relaxed max-w-sm lg:ml-auto">
            Enter your birth once. It follows you into every tool below — start with the Life Reading, wander the rest when you're curious.
          </p>
        </div>
      </div>

      {/* Instrument rows — each IS a flowing menu item */}
      <div className="w-full">
        {instruments.map((item, idx) => (
          <InstrumentRow key={item.num} item={item} isFirst={idx === 0} />
        ))}
      </div>
    </section>
  );
};

export default Instruments;
