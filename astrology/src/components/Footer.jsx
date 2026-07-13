import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ShinyText from './ShinyText';
import GlareHover from './GlareHover';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'Service', links: ['Pricing', 'Contact', 'Blog'] },
  { label: 'Company', links: ['Privacy Policy', 'Terms', 'About Us'] },
  { label: 'Connect', links: ['Twitter', 'Discord', 'Instagram'] },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const taglineRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!taglineRef.current || !gridRef.current) return;

    gsap.fromTo(
      taglineRef.current,
      { y: 50, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out',
        scrollTrigger: { trigger: taglineRef.current, start: 'top 90%', once: true },
      }
    );

    gsap.fromTo(
      Array.from(gridRef.current.children),
      { y: 24, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: gridRef.current, start: 'top 90%', once: true },
      }
    );
  }, []);

  return (
    <footer className="relative w-full bg-background overflow-hidden z-10">

      {/* ── Giant faded watermark ── */}
      <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none select-none z-0">
        <span
          className="font-serif font-black text-[20vw] leading-none text-[#b5ae9f] opacity-[0.45] tracking-tighter whitespace-nowrap"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 80%)',
            maskImage: 'linear-gradient(to bottom, black 10%, transparent 80%)',
          }}
        >
          RAHUNOW
        </span>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-10 md:px-16">

        {/* ── Big editorial tagline strip ── */}
        <div
          ref={taglineRef}
          className="border-b border-[#cbc5ba] pt-28 pb-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
        >
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#c87941]">
              ✦ Read by the stars
            </span>
            <h2 className="font-serif text-[52px] sm:text-[68px] font-light text-textDark leading-[1.0] tracking-tight">
              Your sky.<br />
              <em className="font-medium">Your story.</em>
            </h2>
          </div>

          {/* Newsletter pill */}
          <div className="flex flex-col gap-3 shrink-0 max-w-[340px] w-full">
            <p className="text-[12px] text-[#8b847a] font-light tracking-wide">
              Get weekly sky notes — no noise, just signal.
            </p>
            <form
              onSubmit={e => e.preventDefault()}
              className="flex border border-[#d6d0c4] overflow-hidden"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 text-[13px] bg-transparent text-textDark placeholder:text-[#b5b0a6] outline-none font-light"
              />
              <GlareHover className="rounded-none shrink-0" glareOpacity={0.2}>
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#12100e] text-[#f7f4eb] text-[10px] font-bold uppercase tracking-[1.5px] hover:bg-[#2d2927] transition-colors whitespace-nowrap relative z-0"
                >
                  Subscribe
                </button>
              </GlareHover>
            </form>
          </div>
        </div>

        {/* ── Link grid ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 py-16 border-b border-[#cbc5ba]"
        >
          {/* Brand blurb */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <span className="font-serif font-bold text-[22px] tracking-tight text-textDark">RahuNow</span>
            <p className="text-[12px] text-[#8b847a] font-light leading-relaxed max-w-[200px]">
              Vedic astrology decoded into plain words — for decisions, not horoscopes.
            </p>
            <p className="text-[11px] text-[#b5b0a6] font-medium mt-2">
              © {new Date().getFullYear()} RahuNow
            </p>
          </div>

          {NAV_LINKS.map(col => (
            <div key={col.label} className="flex flex-col gap-4">
              <h4 className="text-[9px] font-bold uppercase tracking-[2px] text-[#b5b0a6]">
                {col.label}
              </h4>
              {col.links.map(link => (
                <a
                  key={link}
                  href="#"
                  className="text-[14px] font-light text-[#645e57] hover:text-textDark transition-colors duration-200 leading-none"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex items-center justify-between py-5 gap-4">
          <ShinyText
            text="Designed with intention. Built on stars."
            className="text-[11px] font-medium tracking-[0.5px]"
          />

          <GlareHover className="rounded-full -mr-4" glareOpacity={0.25}>
            <button
              onClick={scrollToTop}
              className="w-14 h-14 rounded-full border border-[#cbc5ba] flex items-center justify-center text-[18px] text-[#8b847a] hover:bg-textDark hover:border-textDark hover:text-[#f7f4eb] transition-all duration-300 relative z-0"
              aria-label="Scroll to top"
            >
              ↑
            </button>
          </GlareHover>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
