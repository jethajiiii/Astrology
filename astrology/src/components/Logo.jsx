import React from 'react';
import ShinyText from './ShinyText';

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 cursor-pointer ${className}`}>
      {/* Geometric RA Monogram */}
      <svg 
        viewBox="0 0 100 100" 
        className="w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] text-textDark" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="9" 
        strokeMiterlimit="10"
        strokeLinecap="square"
      >
        {/* Left vertical stem + top bar */}
        <path d="M 12 90 V 10 H 60 C 82 10 92 22 92 40 C 92 58 82 70 60 70 H 12" />
        {/* Inner vertical divider */}
        <path d="M 42 10 V 70" />
        {/* Crossbar */}
        <path d="M 12 42 H 42" />
        {/* Diagonal leg */}
        <path d="M 42 70 L 68 90 H 84" />
      </svg>

      {/* Wordmark with ShinyText */}
      <ShinyText
        text="RahuNow"
        className="font-sans text-[22px] sm:text-[26px] font-bold tracking-[-0.04em] leading-none"
        color="#12100e"
        shineColor="#c87941"
        speed={5}
        delay={2}
        pauseOnHover={true}
      />
    </div>
  );
};

export default Logo;
