// MarqueeStrip.jsx - Infinite horizontally scrolling text strip
// Inspired by barcoopbevy.com's animated tagline strip

const MarqueeStrip = ({ text = 'HANDCRAFTED WITH LOVE • AUTHENTIC ARTISTRY • MADE TO LAST • ', bgClass = 'bg-black', textClass = 'text-white/40' }) => {
  // Repeat text enough to fill the screen seamlessly during animation
  const repeated = Array(6).fill(text).join('');

  return (
    <div className={`${bgClass} py-3 overflow-hidden`}>
      <div className="marquee-container flex">
        {/* Two copies of the text strip to create seamless loop */}
        <span className={`animate-marquee inline-block whitespace-nowrap ${textClass} font-accent font-semibold text-sm tracking-widest uppercase`}>
          {repeated}
        </span>
        <span className={`animate-marquee2 inline-block whitespace-nowrap ${textClass} font-accent font-semibold text-sm tracking-widest uppercase`}>
          {repeated}
        </span>
      </div>
    </div>
  );
};

export default MarqueeStrip;
