import React from 'react';

export const KababjeesLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-white border border-red-100 flex items-center justify-center overflow-hidden shadow-sm p-1 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Kababjees Fried Chicken"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <div className="text-[10px] font-black leading-tight tracking-tighter">
          <span className="text-red-600">K</span>
          <span className="text-black">ABABJEES</span>
        </div>
        <div className="text-[7px] font-extrabold text-black uppercase tracking-wider flex items-center gap-0.5">
          <span>FRIED</span>
          <span className="text-red-600 font-black">C</span>
          <span className="text-[6px]">🐔</span>
          <span className="text-black">ICKEN</span>
        </div>
      </div>
    </div>
  );
};

