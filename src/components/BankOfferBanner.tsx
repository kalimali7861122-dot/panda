import React from 'react';
import { CreditCard, Zap } from 'lucide-react';

export const BankOfferBanner: React.FC = () => {
  return (
    <div className="bg-[#1a1a1a] text-white overflow-hidden rounded-2xl my-6 relative group">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -ml-24 -mb-24" />
      
      <div className="relative z-10 px-6 py-8 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 text-center md:text-left">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10 shadow-xl flex-shrink-0">
            <CreditCard className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <span className="bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">Limited Time</span>
              <div className="flex items-center text-pink-400 gap-1 text-[11px] font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3 fill-current" /> Online Payment Exclusive
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Get <span className="text-pink-500 italic">50% OFF</span> with your Bank Cards!
            </h2>
            <p className="text-sm text-gray-400 mt-1.5 max-w-md">
              Pay online using partner bank Visa or Mastercard (Meezan, HBL, UBL, Alfalah, ABL, Faysal &amp; BOP) and save big!
            </p>
          </div>
        </div>
        
        <div className="flex-shrink-0 flex flex-col items-center">
          <div className="text-4xl sm:text-5xl font-black text-white/5 absolute -right-2 top-0 select-none pointer-events-none transform -rotate-12 group-hover:rotate-0 transition-transform duration-700">
            50% OFF
          </div>
          <button 
            id="bank-offer-cta"
            className="px-8 py-3 bg-white text-black font-black rounded-full hover:bg-[#ff2b85] hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl"
          >
            ORDER NOW
          </button>
          <span className="text-[10px] text-gray-500 mt-2 font-medium">Terms & conditions apply</span>
        </div>
      </div>
    </div>
  );
};
