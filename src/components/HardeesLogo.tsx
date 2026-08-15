import React, { useState } from 'react';

export const HardeesLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className={`relative rounded-2xl bg-white flex items-center justify-center overflow-hidden shadow-sm ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Hardee's"
    >
      {!imgError ? (
        <img 
          src="/Hardees-Logo-20171.png" 
          alt="Hardee's" 
          className="w-[85%] h-auto object-contain" 
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
        />
      ) : (
        <svg 
          viewBox="0 0 400 200" 
          className="w-full h-full p-2"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Simple star shape fallback */}
          <path 
            d="M50 20L63 70H115L73 100L86 150L50 120L14 150L27 100L-15 70H37L50 20Z" 
            fill="#FFC107" 
            transform="translate(20, 20) scale(0.8)"
          />
          <text 
            x="220" 
            y="120" 
            textAnchor="middle" 
            fill="black" 
            fontFamily="cursive, serif" 
            fontWeight="bold" 
            fontSize="60"
          >
            Hardee's
          </text>
        </svg>
      )}
    </div>
  );
};
