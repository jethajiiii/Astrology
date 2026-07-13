import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* --- Animated number counter --- */
function Counter({ to, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => gsap.to(obj, {
        val: parseFloat(to), duration: 1.8, ease: 'power3.out',
        onUpdate: () => {
          el.textContent = prefix + obj.val.toFixed(decimals) + suffix;
        },
      }),
    });
  }, [to]);
  return <span ref={ref}>{prefix}0{suffix}</span>;
}

/* --- Animated divider line --- */
function DrawLine({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { scaleX: 0, transformOrigin: 'left center' });
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(el, { scaleX: 1, duration: 1.2, ease: 'power3.inOut' }),
    });
  }, []);
  return <div ref={ref} className={`h-[1px] bg-[#d6d0c4] ${className}`} />;
}

const engineDesc = "The Mundane engine's commodity signals are tested against public price data across calm, volatile and recent windows — and we publish the weak ones too.";

const proofs = [
  {
    index: '01',
    label: 'Backtested against real markets',
    description: engineDesc,
    stats: [
      { value: '50.5', suffix: '%', decimals: 1, caption: 'avg directional accuracy' },
      { value: '60.5', suffix: '%', decimals: 1, caption: 'in calm-market windows' },
      { value: '19', prefix: '+', suffix: 'pts', decimals: 0, caption: 'over the legacy model' },
    ],
    footnote: 'Random chance = 50%. A research preview, not financial advice.',
  },
  {
    index: '02',
    label: 'Calibrated on documented cases',
    description: 'The medical/Ayu longevity module is tuned against 21 public figures with strict, sourced birth data — a retrospective calibration tool, transparent about its error bands.',
    stats: [
      { value: '21', suffix: '', decimals: 0, caption: 'validation cases' },
      { value: '8', suffix: '-phase', decimals: 0, caption: 'cross-checked scoring' },
      { value: '3', suffix: 'x', decimals: 0, caption: 'caste systems must agree' },
    ],
    footnote: 'For research & self-reflection — not medical guidance.',
  },
];

const Receipts = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading words stagger
      gsap.from('.receipts-word', {
        y: '100%', opacity: 0, stagger: 0.06, duration: 0.75, ease: 'power3.out',
        scrollTrigger: { trigger: '.receipts-heading', start: 'top 85%', once: true },
      });

      // Label + desc reveal
      gsap.from('.proof-label', {
        y: 20, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.proof-grid', start: 'top 80%', once: true },
      });

      // Stats stagger
      gsap.from('.stat-block', {
        y: 24, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.proof-grid', start: 'top 78%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-background pt-24 pb-32 overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-8 md:px-16">
        {/* Eyebrow */}
        <div className="mb-10">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#c87941]">● Why you can believe it</span>
        </div>

        {/* Oversized heading — clipped reveal */}
        <div className="receipts-heading overflow-hidden mb-6">
          <h2 className="font-serif text-[56px] sm:text-[72px] md:text-[88px] font-light text-textDark leading-none tracking-tight flex flex-wrap gap-x-5">
            {'Receipts, not promises.'.split(' ').map((w, i) => (
              <span key={i} className="block overflow-hidden leading-[1.05]">
                <span className="receipts-word block">{w}</span>
              </span>
            ))}
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-[#8b847a] text-[15px] font-light max-w-md leading-relaxed mb-20">
          Every claim is grounded in something you can verify — a classical source, a backtest, or the rule itself.
        </p>

        <DrawLine className="mb-0" />

        {/* Two proof rows */}
        <div className="proof-grid divide-y divide-[#e6e1d6]">
          {proofs.map((proof) => (
            <div key={proof.index} className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-0">
              {/* Left: index + label */}
              <div className="proof-label pt-10 pb-6 lg:pb-10 lg:pr-12 lg:border-r border-[#e6e1d6] flex flex-col justify-between">
                <span className="text-[11px] font-bold text-[#d6d0c4] tracking-[1px] mb-4 block">{proof.index}</span>
                <div className="flex-1">
                  <p className="font-serif text-[22px] font-medium text-textDark leading-snug mb-4">{proof.label}</p>
                  <p className="text-[13px] font-light text-[#7a7470] leading-relaxed">{proof.description}</p>
                </div>
              </div>

              {/* Right: stats */}
              <div className="proof-label pt-10 pb-10 lg:pl-12 flex flex-col justify-between gap-10">
                {/* Big stats row */}
                <div className="flex flex-wrap gap-x-12 gap-y-8">
                  {proof.stats.map((s, i) => (
                    <div key={i} className="stat-block flex flex-col gap-2">
                      <p className="font-serif text-[52px] sm:text-[60px] font-light text-textDark leading-none tracking-tight">
                        <Counter to={s.value} prefix={s.prefix || ''} suffix={s.suffix} decimals={s.decimals} />
                      </p>
                      <p className="text-[10px] uppercase tracking-[1.2px] text-[#a39c92] font-bold">{s.caption}</p>
                    </div>
                  ))}
                </div>
                {/* Dots row for visual texture */}
                <div className="flex items-center gap-1.5">
                  {[...Array(proof.index === '01' ? 12 : 21)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: i < (proof.index === '01' ? 6 : 8) ? '#c87941' : '#ddd8d0',
                      }}
                    />
                  ))}
                  <span className="ml-3 text-[10px] italic text-[#b5b0a6]">{proof.footnote}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Receipts;
