import React from 'react';

export const KFCLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-white border-2 border-red-600 flex items-center justify-center overflow-hidden shadow-sm p-1 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="KFC"
    >
      <div className="absolute inset-y-0 left-0 w-2.5 bg-[#e4002b]" />
      <div className="absolute inset-y-0 right-0 w-2.5 bg-[#e4002b]" />
      <div className="flex flex-col items-center justify-center z-10">
        <span className="text-xl">🍗</span>
        <span className="text-black font-black text-xs italic tracking-tighter">KFC</span>
      </div>
    </div>
  );
};

