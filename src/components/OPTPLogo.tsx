import React from 'react';

export const OPTPLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-black border border-gray-900 flex items-center justify-center overflow-hidden shadow-sm ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="OPTP"
    >
      <div className="flex items-center justify-center p-1 relative">
        <span className="text-[#ffd700] font-serif font-black text-xs sm:text-base tracking-tighter">optp</span>
        <span className="absolute top-1 right-0 text-[7px] text-[#ffd700] font-bold">®</span>
      </div>
    </div>
  );
};

