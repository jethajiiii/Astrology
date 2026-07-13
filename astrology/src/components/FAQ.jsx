import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AstroChartSVG = ({ className, style }) => (
  <svg viewBox="0 0 500 500" className={className} style={style} stroke="var(--color, #c87941)" fill="none">
    {/* Outer rings */}
    <circle cx="250" cy="250" r="240" strokeWidth="2.5" />
    <circle cx="250" cy="250" r="225" strokeWidth="1" />
    <circle cx="250" cy="250" r="160" strokeWidth="1" />
    <circle cx="250" cy="250" r="90" strokeWidth="2.5" />
    <circle cx="250" cy="250" r="85" strokeWidth="1" />
    
    {/* 12 divisions */}
    {[...Array(12)].map((_, i) => (
      <line key={`div-${i}`} x1="250" y1="25" x2="250" y2="225" strokeWidth="1" transform={`rotate(${i * 30} 250 250)`} />
    ))}
    
    {/* Hexagram */}
    <polygon points="250,90 388.5,330 111.5,330" strokeWidth="1.5" />
    <polygon points="250,410 111.5,170 388.5,170" strokeWidth="1.5" />
    
    {/* Central sunburst */}
    <circle cx="250" cy="250" r="30" strokeWidth="1.5" />
    {[...Array(16)].map((_, i) => (
      <line key={`ray-${i}`} x1="250" y1="220" x2="250" y2="205" strokeWidth="1.5" transform={`rotate(${i * 22.5} 250 250)`} />
    ))}
    
    {/* Abstract Zodiac / Constellation markers orbiting the wheel */}
    <g strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 120 120 L 100 140 L 130 160 L 140 180" />
      <circle cx="120" cy="120" r="3" fill="var(--color)" />
      <circle cx="100" cy="140" r="2" fill="var(--color)" />
      <circle cx="130" cy="160" r="3" fill="var(--color)" />
      <circle cx="140" cy="180" r="2" fill="var(--color)" />

      <path d="M 380 120 L 400 130 L 410 160 L 390 190" />
      <circle cx="380" cy="120" r="2.5" fill="var(--color)" />
      <circle cx="400" cy="130" r="2" fill="var(--color)" />
      <circle cx="410" cy="160" r="3" fill="var(--color)" />
      <circle cx="390" cy="190" r="2" fill="var(--color)" />

      <path d="M 100 350 L 130 380 L 170 370 L 190 400" />
      <circle cx="100" cy="350" r="2" fill="var(--color)" />
      <circle cx="130" cy="380" r="3" fill="var(--color)" />
      <circle cx="170" cy="370" r="2.5" fill="var(--color)" />
      <circle cx="190" cy="400" r="2" fill="var(--color)" />

      <path d="M 380 380 L 350 400 L 320 370" />
      <circle cx="380" cy="380" r="2" fill="var(--color)" />
      <circle cx="350" cy="400" r="2.5" fill="var(--color)" />
      <circle cx="320" cy="370" r="2" fill="var(--color)" />
    </g>
  </svg>
);

const faqs = [
  {
    question: "Is RahuNow free?",
    answer: "Yes — the Life Reading, charts, panchang and daily companion are free and run on your device. No account or email required.",
    index: "01",
  },
  {
    question: "What can this engine tell me?",
    answer: "It translates complex planetary positions into clear, plain-language statements about life areas, timing, and potentials — no astrology knowledge required.",
    index: "02",
  },
  {
    question: "Is this AI astrology?",
    answer: "It uses classical astrological rules (like BPHS) parsed algorithmically, combined with AI for natural language. It's continuously backtested for accuracy.",
    index: "03",
  },
  {
    question: "Do you store my birth data?",
    answer: "No. The engine runs entirely locally in your browser. Your birth details never leave your device — ever.",
    index: "04",
  },
  {
    question: "Which zodiac & ayanamsa?",
    answer: "We use the sidereal zodiac with Lahiri ayanamsa — the standard for Vedic (Jyotish) astrology, the most precise system for real-life timing.",
    index: "05",
  },
  {
    question: "Can I use this for decisions?",
    answer: "It's designed as a research and self-reflection tool — not as advice. Use it as one thoughtful input.",
    index: "06",
  },
];

const FlipCard = ({ faq }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="flex-shrink-0 w-[300px] sm:w-[360px] h-[460px] cursor-pointer"
      style={{ perspective: '1200px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div
        style={{
          position: 'relative', width: '100%', height: '100%',
          transformStyle: 'preserve-3d', transition: 'transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', position: 'absolute', inset: 0, borderRadius: '16px', overflow: 'hidden', background: '#191715' }}
          className="flex flex-col justify-end p-8 border border-[#e6e1d6]/10"
        >
          {/* Replaced broken API images with native golden SVG rotating charts */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen opacity-[0.25]" style={{ '--color': '#c87941' }}>
            <AstroChartSVG 
              className="absolute w-[180%] h-[180%] top-[-40%] left-[-40%] transition-transform duration-1000 origin-center" 
              style={{ transform: `rotate(${flipped ? 180 : parseInt(faq.index) * -45}deg)` }} 
            />
          </div>
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            <span className="text-[10px] font-bold text-[#c87941] tracking-[2px] uppercase block">{faq.index}</span>
            <div>
              <h3 className="font-serif text-[28px] font-light text-white leading-snug mb-6">{faq.question}</h3>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[1.5px] uppercase text-[#c87941]">
                Tap for answer
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)', position: 'absolute', inset: 0, borderRadius: '16px', background: '#12100e', overflow: 'hidden' }}
          className="flex flex-col justify-between p-8 border border-[#c87941]/20"
        >
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-[#c87941]/10" />
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full border border-[#c87941]/20" />

          <div className="relative z-10">
            <span className="text-[10px] font-bold text-[#c87941] tracking-[2px] uppercase block mb-6">{faq.index}</span>
            <div className="w-6 h-[1px] bg-[#c87941]/50 mb-6" />
            <p className="text-[16px] font-light text-[#e0dbcd] leading-relaxed">{faq.answer}</p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-2 text-[10px] font-bold tracking-[1.5px] uppercase text-[#c87941]/60">
            Tap to flip back
          </span>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const outerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    let ctx = gsap.context(() => {
      // Ensure calculation fires when ready
      const scrollDist = track.scrollWidth - window.innerWidth + 100;

      gsap.to(track, {
        x: -scrollDist,
        ease: 'none',
        scrollTrigger: {
          trigger: outer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1, // slight smoothing mapping track scroll to window scroll
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo('.faq-head-elem', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: outer, start: 'top 85%' }
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={outerRef} className="relative w-full bg-background" style={{ height: '250vh' }}>
      {/* Outer container assigns total vertical scrolling height (250vh provides smooth scrub speed) */}
      
      {/* Sticky Inner container completely avoids GSAP DOM pin mutations, freezing on screen natively */}
      <div className="sticky top-0 w-full h-screen flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="w-full pt-[12vh] pb-[4vh] text-center shrink-0 z-10 px-4">
          <p className="faq-head-elem text-[10px] font-bold uppercase tracking-[2px] text-[#c87941] mb-4">
            ● Before you ask
          </p>
          <h2 className="faq-head-elem font-serif text-[40px] sm:text-[50px] font-light text-textDark leading-[1.1] tracking-tight">
            The Stuff You're<br className="hidden sm:block" /> Probably Wondering
          </h2>
        </div>

        {/* Horizontal scroll track */}
        <div className="flex-1 w-full flex items-center">
          <div
            ref={trackRef}
            className="flex items-center gap-6 px-[8vw]"
            style={{ width: 'max-content' }}
          >
            {faqs.map((faq, i) => (
              <FlipCard key={i} faq={faq} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
