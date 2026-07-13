import React from 'react';
import ShinyText from './ShinyText';
import GlareHover from './GlareHover';
import Logo from './Logo';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-16 py-6 border-b border-borderLight relative z-10">
      <Logo />
      
      <div className="flex gap-8 text-[11px] font-bold tracking-[1.5px] uppercase text-textMuted">
        <div className="text-textDark border-b border-textDark pb-1 cursor-pointer">Birth Chart</div>
        <div className="pb-1 cursor-pointer hover:text-textDark transition-colors duration-200">Daily Horoscope</div>
        <div className="pb-1 cursor-pointer hover:text-textDark transition-colors duration-200">Consultations</div>
        <div className="pb-1 cursor-pointer hover:text-textDark transition-colors duration-200">Archives</div>
      </div>
      
      <div>
        <GlareHover className="rounded-none">
          <button className="border border-textDark px-7 py-2.5 text-[11px] font-bold tracking-[1px] uppercase text-textDark transition-all duration-300 hover:bg-textDark hover:text-background">
            Sign In
          </button>
        </GlareHover>
      </div>
    </nav>
  );
};

export default Navbar;
