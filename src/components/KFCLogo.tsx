import React, { useState } from 'react';

export const KFC_LOGO_URL = 'https://brandlogos.net/wp-content/uploads/2021/12/kfc-2018-2026-logo.png';

export const KFCLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-12 h-12', size }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className={`relative bg-white flex items-center justify-center overflow-hidden ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="KFC"
    >
      {!imgError ? (
        <img
          src={KFC_LOGO_URL}
          alt="KFC"
          className="w-full h-full object-contain p-0.5"
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full bg-[#e4002b] text-white">
          <span className="text-[10px] font-black italic tracking-tighter">KFC</span>
        </div>
      )}
    </div>
  );
};
