import React, { useEffect, useRef } from 'react';
import GlareHover from './GlareHover';
import SplitHeading from './SplitHeading';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const Hero = () => {
  const linesRef = useRef([]);

  useEffect(() => {
    // GSAP line-by-line stagger from bottom
    gsap.fromTo(
      linesRef.current,
      { y: '110%' },
      { y: '0%', duration: 1.2, ease: 'expo.out', stagger: 0.15, delay: 0.3 }
    );
  }, []);

  const signs = [
    '♐', '♑', '♒', '♓', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏'
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[88vh] overflow-hidden bg-background">
      
      {/* Background Graphic Chart */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 200, repeat: Infinity, ease: 'linear' }}
          className="relative w-[700px] h-[700px] flex items-center justify-center"
        >
          {/* Circles */}
          <div className="absolute w-[680px] h-[680px] rounded-full border-borderLight border-dashed" style={{ borderWidth: '3px' }}></div>
          <div className="absolute w-[500px] h-[500px] rounded-full border-[#d6d0c4]" style={{ borderWidth: '2px' }}></div>
          <div className="absolute w-[360px] h-[360px] rounded-full border-borderLight" style={{ borderWidth: '2px' }}></div>
          
          {/* Intersection lines */}
          {[0, 30, 60, 90, 120, 150].map((angle, i) => (
            <div 
              key={i} 
              className="absolute w-full h-[2px] bg-[#d6d0c4]" 
              style={{ transform: `rotate(${angle}deg)` }} 
            />
          ))}

          {/* Zodiac Signs */}
          {signs.map((sign, i) => {
            const angle = i * 30;
            return (
              <div 
                key={i}
                className="absolute w-full h-full flex justify-center"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                {/* 100px from top puts it exactly on the 500px diameter circle edge */}
                <div 
                  className="w-[26px] h-[26px] bg-[#c87941] text-[#f7f4eb] border border-[#d6d0c4] flex items-center justify-center text-[12px] mt-[87px]"
                  style={{ transform: 'translateY(-50%) rotate(45deg)' }}
                >
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 200, repeat: Infinity, ease: 'linear' }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <span style={{ transform: `rotate(-45deg) rotate(-${angle}deg)` }} className="block">
                      {sign}
                    </span>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full h-full">
        <h1 className="font-serif text-[84px] md:text-[96px] leading-[1.05] text-textDark mb-12 flex flex-col items-center tracking-tight">
          <span className="overflow-hidden inline-block pb-2">
            <span ref={el => linesRef.current[0] = el} className="font-light inline-block">The sky the minute</span>
          </span>
          <span className="overflow-hidden inline-block pb-2">
            <span ref={el => linesRef.current[1] = el} className="font-light inline-block">you were</span>
          </span>
          <span className="overflow-hidden inline-block pb-2">
            <span ref={el => linesRef.current[2] = el} className="italic font-medium inline-block pr-4 mt-2">born.</span>
          </span>
        </h1>
        
        <p className="text-[#645e57] text-[14px] md:text-[15px] font-sans font-light tracking-[0.02em] mb-12 text-center max-w-sm">
          Every planet, exactly where it stood at your first breath — read in plain words.
        </p>
        
        <GlareHover className="rounded-none mt-10 z-20 mx-auto sm:mx-0">
          <button className="border border-[#afa696] text-[#645e57] text-[11px] font-bold tracking-[2px] uppercase px-10 py-[18px] hover:bg-textDark hover:text-[#f7f4eb] hover:border-textDark transition-all duration-300 relative z-0">
            Get My Reading
          </button>
        </GlareHover>
      </div>

    </div>
  );
};

export default Hero;
