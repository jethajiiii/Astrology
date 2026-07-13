import React from 'react';

const Ticker = () => {
  const items = [
    "☽ Moon 28°05' Leo",
    "☿ Mercury 02°11' Taurus",
    "♀ Venus 19°45' Pisces",
    "♂ Mars 08°33' Aquarius",
    "♃ Jupiter 05°12' Gemini",
    "♄ Saturn 19°58' Pisces",
    "♅ Uranus 20°44' Taurus",
    "♆ Neptune 27°18' Pisces",
    "♇ Pluto 01°22' Aquarius"
  ];

  // duplicate for seamless scroll
  const displayItems = [...items, ...items, ...items];

  return (
    <div className="border-b border-borderLight py-3 overflow-hidden flex whitespace-nowrap">
      <div className="flex w-max animate-marquee gap-12 pl-12">
        {displayItems.map((item, index) => (
          <div key={index} className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#978F85]">
             {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
