import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    text: "I kept asking everyone whether to take the offer. The reading gave me an actual window — I moved in that month and it worked out.",
    author: "Ananya R.",
    meta: "Bengaluru • Life Reading",
    stars: 5,
  },
  {
    text: "I've paid astrologers for years. This showed me the same dashas and strengths, with the sloka behind each call. Finally something I can check.",
    author: "Vikram S.",
    meta: "Pune • Your Chart",
    stars: 5,
  },
  {
    text: "The good-hours guide sounds small but it changed how I plan my day. Ask Guruji is the part my mum now uses every morning.",
    author: "Meera J.",
    meta: "Chennai • Daily Companion",
    stars: 5,
  }
];

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(['.test-eyebrow', '.test-heading'], {
        y: 30, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true }
      });

      // Reviews stagger animation
      gsap.from('.review-item', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.reviews-grid', start: 'top 80%', once: true }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-background py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8 md:px-16">
        
        {/* Header */}
        <div className="text-center mb-20 flex flex-col items-center">
          <p className="test-eyebrow text-[10px] font-bold uppercase tracking-[2px] text-[#c87941] mb-6">
            ● From people who asked
          </p>
          <h2 className="test-heading font-serif text-[48px] sm:text-[60px] font-light text-textDark leading-tight tracking-tight">
            A Question, Answered.
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid grid grid-cols-1 md:grid-cols-3 gap-0 border-y border-[#e6e1d6] divide-y md:divide-y-0 md:divide-x divide-[#e6e1d6]">
          {reviews.map((review, i) => (
            <div key={i} className="review-item flex flex-col p-10 lg:p-14 transition-colors hover:bg-[#fcfbfa]">
              <div className="text-[#d6d0c4] font-serif text-[60px] leading-none mb-6 h-[40px]">
                “
              </div>
              <p className="font-serif text-[18px] sm:text-[20px] font-light text-textDark leading-relaxed mb-12 flex-1">
                {review.text}
              </p>
              
              <div className="flex flex-col gap-2">
                <div className="flex gap-1 mb-2">
                  {[...Array(review.stars)].map((_, idx) => (
                    <span key={idx} className="text-[#c87941] text-[12px]">★</span>
                  ))}
                </div>
                <p className="text-[13px] font-bold text-textDark uppercase tracking-[1px]">{review.author}</p>
                <p className="text-[10px] font-medium text-[#a39c92] tracking-[1px] uppercase">{review.meta}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
