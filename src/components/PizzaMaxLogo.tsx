import React from 'react';

export const PizzaMaxLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-[#ff3008] flex items-center justify-center overflow-hidden shadow-md ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Pizza Max"
    >
      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-full p-2"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="200" height="200" rx="28" fill="#ff2e00" />
        {/* Drop Shadows */}
        <text 
          x="102" 
          y="93" 
          textAnchor="middle" 
          fill="#801000" 
          fontFamily="system-ui, -apple-system, 'Arial Rounded MT Bold', sans-serif" 
          fontWeight="900" 
          fontSize="56"
          letterSpacing="-1px"
        >
          Pizza
        </text>
        <text 
          x="97" 
          y="157" 
          textAnchor="middle" 
          fill="#801000" 
          fontFamily="system-ui, -apple-system, 'Arial Rounded MT Bold', sans-serif" 
          fontWeight="900" 
          fontSize="66"
          letterSpacing="-1px"
        >
          Max.
        </text>
        {/* Main White Text */}
        <text 
          x="100" 
          y="90" 
          textAnchor="middle" 
          fill="#ffffff" 
          fontFamily="system-ui, -apple-system, 'Arial Rounded MT Bold', sans-serif" 
          fontWeight="900" 
          fontSize="56"
          letterSpacing="-1px"
        >
          Pizza
        </text>
        <text 
          x="94" 
          y="154" 
          textAnchor="middle" 
          fill="#ffffff" 
          fontFamily="system-ui, -apple-system, 'Arial Rounded MT Bold', sans-serif" 
          fontWeight="900" 
          fontSize="66"
          letterSpacing="-1px"
        >
          Max.
        </text>
        {/* Registered symbol */}
        <circle cx="166" cy="112" r="7" stroke="#ffffff" strokeWidth="2" fill="none" />
        <text 
          x="166" 
          y="115" 
          textAnchor="middle" 
          fill="#ffffff" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          fontSize="8"
        >
          R
        </text>
      </svg>
    </div>
  );
};
