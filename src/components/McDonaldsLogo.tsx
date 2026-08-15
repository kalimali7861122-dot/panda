import React from 'react';

export const McDonaldsLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-[#DA291C] flex items-center justify-center overflow-hidden shadow-md ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="McDonald's"
    >
      <svg 
        viewBox="0 0 300 300" 
        className="w-full h-full p-2"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="300" height="300" rx="40" fill="#DA291C" />
        
        {/* Golden Arches (M) */}
        <path
          d="M60 250V160C60 90 95 40 135 145C175 40 210 90 210 160V250H185V160C185 110 160 80 135 155C110 80 85 110 85 160V250H60Z"
          fill="#FFC72C"
        />

        {/* McDonald's Text */}
        <text 
          x="150" 
          y="225" 
          textAnchor="middle" 
          fill="#ffffff" 
          fontFamily="system-ui, -apple-system, 'Arial Rounded MT Bold', sans-serif" 
          fontWeight="900" 
          fontSize="36"
          letterSpacing="-0.5px"
        >
          McDonald's
        </text>

        {/* Registered symbol */}
        <circle cx="250" cy="225" r="7" stroke="#FFC72C" strokeWidth="2" fill="none" />
        <text 
          x="250" 
          y="228" 
          textAnchor="middle" 
          fill="#FFC72C" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          fontSize="9"
        >
          R
        </text>
      </svg>
    </div>
  );
};
