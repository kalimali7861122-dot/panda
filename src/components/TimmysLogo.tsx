import React from 'react';

export const TimmysLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  return (
    <div 
      className={`relative rounded-2xl bg-white border border-green-200 flex items-center justify-center overflow-hidden shadow-sm p-1 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Timmy's"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <span className="text-red-600 font-serif font-black text-xs sm:text-sm tracking-tight italic">Timmy's</span>
        <span className="text-[5px] text-green-600 font-extrabold uppercase tracking-widest mt-0.5">Burger • Pizza</span>
      </div>
    </div>
  );
};
