import React from 'react';
import GlareHover from './GlareHover';
import TextType from './TextType';
import { Calendar, Clock } from 'lucide-react';

const InputField = ({ label, subLabel, placeholder, icon: Icon, className = "", noBorderRight }) => (
  <div className={`flex flex-col justify-end h-[68px] pb-[6px] px-6 w-full ${noBorderRight ? '' : 'border-r border-[#e0dcd3]'} ${className}`}>
    <div className="flex flex-col">
      <label className="block text-[10px] font-bold uppercase tracking-[1.5px] text-[#8b847a]">
        {label}
      </label>
      {subLabel && (
        <span className="block text-[10px] lowercase font-medium text-[#a39c92] tracking-normal -mt-[2px]">
          {subLabel}
        </span>
      )}
    </div>
    <div className="flex items-center justify-between w-full mt-2">
      <input 
        className="w-full bg-transparent border-none outline-none text-[15px] font-sans text-textDark placeholder-[#c2bdbc]" 
        placeholder={placeholder} 
      />
      {Icon && <Icon className="w-[15px] h-[15px] text-[#b5b0a6] ml-2 flex-shrink-0" strokeWidth={1.5} />}
    </div>
  </div>
);

const BirthForm = () => {
  return (
    <div className="relative w-full bg-background flex flex-col items-center py-20 overflow-hidden" id="birth-form">
      
      {/* Headings */}
      <div className="relative z-10 text-center mb-16 h-[60px]">
        <TextType 
          text={["Get your free reading", "Decode your birth chart", "Find your lucky places", "Map your daily rhythms"]}
          as="h2"
          className="font-serif text-[42px] leading-tight text-textDark tracking-normal"
          typingSpeed={60}
          deletingSpeed={30}
          pauseDuration={2000}
        />
        <div className="flex items-center justify-center gap-[6px] text-[10px] font-bold tracking-[1.5px] uppercase text-[#8b847a] mt-4">
          <span>Enter your birth details</span>
          <span className="text-[6px] px-1 text-[#b5b0a6]">•</span>
          <span>10 seconds</span>
          <span className="text-[6px] px-1 text-[#b5b0a6]">•</span>
          <span className="flex items-center gap-[4px] text-[#a47b4d]">
            <span className="text-[8px]">●</span> LIVE
          </span>
        </div>
      </div>

      {/* Form Grid Area */}
      <div className="relative z-10 w-full flex justify-center mb-16 h-[72px]">
        
        {/* The Exact Wheel Centered on the Input Horizontal Grid */}
        <div className="absolute w-[1500px] h-[1500px] flex items-center justify-center bottom-0 translate-y-1/2 pointer-events-none z-[-2] opacity-[0.35]">
          <div className="absolute w-[1100px] h-[1100px] rounded-full border-[1px] border-[#d6d0c4]"></div>
          <div className="absolute w-[800px] h-[800px] rounded-full border-[1px] border-[#d6d0c4]"></div>
          <div className="absolute w-[500px] h-[500px] rounded-full border-[1px] border-[#d6d0c4]"></div>
          
          {[0, 30, 60, 90, 120, 150].map((angle, i) => (
            <div 
              key={i} 
              className="absolute w-full h-[1px] bg-[#d6d0c4]" 
              style={{ transform: `rotate(${angle}deg)` }} 
            />
          ))}
        </div>

        {/* Master horizontal bounding line */}
        <div className="absolute w-[100vw] h-[1px] bg-[#e0dcd3] bottom-0 z-[-1]"></div>
        
        {/* Form Container */}
        <div className="w-full max-w-[1040px] flex flex-col md:flex-row items-end justify-center px-4 md:px-0 h-full">
          
          {/* Inputs */}
          <div className="flex flex-1 w-full justify-center h-full">
            <InputField label="Your Name" subLabel="(optional)" placeholder="e.g. Priya" className="flex-1 max-w-[210px]" />
            <InputField label="Date of Birth" placeholder="MM/DD/YYYY" icon={Calendar} className="flex-1 max-w-[210px]" />
            <InputField label="Time of Birth" placeholder="00:00 AM" icon={Clock} className="flex-1 max-w-[210px]" />
            <InputField label="City of Birth" placeholder="City, Country" noBorderRight={true} className="flex-1 max-w-[210px]" />
          </div>

          <GlareHover className="rounded-none ml-6 flex-shrink-0" width="auto">
            <button className="bg-[#0f0e0d] text-background text-[11px] font-bold tracking-[0.5px] px-8 h-[48px] flex items-center justify-center hover:bg-[#34312f] transition-all whitespace-nowrap relative z-0">
              Calculate Chart →
            </button>
          </GlareHover>

        </div>
      </div>

      {/* Footnotes */}
      <div className="relative z-10 flex flex-col items-center gap-4 text-[#9a9185]">
        <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.5px]">
          <span className="text-[#a47b4d] text-[10px]">✦</span>
          <span>Always free</span>
          <span className="text-[#a47b4d] text-[10px]">✦</span>
          <span>Only you see it</span>
          <span className="text-[#a47b4d] text-[10px]">✦</span>
          <span>No sign-up</span>
        </div>
        <p className="text-[12px] font-normal tracking-wide">
          Not sure of the exact time? A close guess still works.
        </p>
      </div>

    </div>
  );
};

export default BirthForm;
