import React, { useState } from 'react';

export const PapaJohnsLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className={`relative rounded-2xl bg-[#005a36] flex items-center justify-center overflow-hidden shadow-md ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Papa John's Pizza"
    >
      {!imgError ? (
        <img 
          src="https://pbs.twimg.com/profile_images/1938574123401146368/94CxeMMl_400x400.jpg" 
          alt="Papa John's" 
          className="w-full h-full object-cover" 
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full bg-[#005a36] flex flex-col items-center justify-center p-1 text-white select-none">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#e31837] leading-tight drop-shadow-xs bg-white px-1 py-0.5 rounded">PAPA JOHNS</span>
          <span className="text-[8px] font-bold text-white tracking-widest mt-0.5">PIZZA</span>
        </div>
      )}
    </div>
  );
};
