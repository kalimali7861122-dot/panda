import React, { useState } from 'react';

export const BroadwayPizzaLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className={`relative rounded-2xl bg-[#006837] flex items-center justify-center overflow-hidden shadow-md ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Broadway Pizza"
    >
      {!imgError ? (
        <img 
          src="/icon.jpg" 
          alt="Broadway Pizza" 
          className="w-full h-full object-cover" 
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
        />
      ) : (
        <svg 
          viewBox="0 0 300 300" 
          className="w-full h-full"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="300" height="300" rx="36" fill="#006837" />
          
          {/* Shadow beneath arrow */}
          <path
            d="M20 168L48 198H126V168H20Z"
            fill="#1A1A1A"
          />

          {/* Yellow PIZZA box */}
          <rect x="44" y="168" width="82" height="30" rx="4" fill="#FFC20E" stroke="#1A1A1A" strokeWidth="2.5" />
          <text 
            x="85" 
            y="190" 
            textAnchor="middle" 
            fill="#1A1A1A" 
            fontFamily="Arial Black, Impact, sans-serif" 
            fontWeight="900" 
            fontSize="18"
            letterSpacing="1px"
          >
            PIZZA
          </text>

          {/* White Broadway Sign Arrow */}
          <path
            d="M26 102C20.5 102 16 106.5 16 112V158C16 163.5 20.5 168 26 168H244L284 135L244 102H26Z"
            fill="#FFFFFF"
            stroke="#1A1A1A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          
          {/* BROADWAY Text */}
          <text 
            x="132" 
            y="153" 
            textAnchor="middle" 
            fill="#000000" 
            fontFamily="'Impact', 'Arial Black', sans-serif" 
            fontWeight="900" 
            fontSize="44"
            letterSpacing="0.5px"
            transform="scale(0.9, 1)"
          >
            BROADWAY
          </text>
        </svg>
      )}
    </div>
  );
};
