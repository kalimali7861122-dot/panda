import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Tag, ArrowRight } from 'lucide-react';
import { DAILY_DEALS_BANNERS } from '../data/foodpandaData';

interface DailyDealsSwimlaneProps {
  onSelectDeal: (code: string) => void;
}

export const DailyDealsSwimlane: React.FC<DailyDealsSwimlaneProps> = ({ onSelectDeal }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section data-testid="campaign-swimlane" className="my-7 relative">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <h2
            id="Your-daily-deals-swimlane-title"
            className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight"
          >
            Your daily deals
          </h2>
          <span className="bg-[#ff2b85]/10 text-[#ff2b85] text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Tag className="w-3 h-3" /> Exclusive
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] transition-all focus:outline-none"
            aria-label="Scroll deals left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] transition-all focus:outline-none"
            aria-label="Scroll deals right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel of Deals */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-4 overflow-x-auto pb-2 pt-1 px-1 snap-x scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {DAILY_DEALS_BANNERS.map((deal) => (
          <div
            key={deal.id}
            onClick={() => onSelectDeal(deal.code)}
            className="w-[280px] sm:w-[360px] flex-shrink-0 snap-start bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          >
            {/* Banner Image or Gradient Header */}
            <div className="relative h-36 sm:h-40 overflow-hidden bg-gray-900">
              <picture>
                <source media="(max-width: 767px)" srcSet={deal.mobileImg} />
                <source media="(min-width: 768px)" srcSet={deal.desktopImg} />
                <img
                  src={deal.desktopImg}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.deliveryhero.io/image/fd-pk/campaign-assets/b12b900c-8b3f-11f1-b792-7e7ccaf3d15f/desktop_tile_EnCvcc.png';
                  }}
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <span className="bg-[#ff2b85] text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                  {deal.discount}
                </span>
                <span className="text-[11px] text-white/90 font-mono bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                  Code: {deal.code}
                </span>
              </div>
            </div>

            {/* Content Bottom */}
            <div className="p-3.5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900 text-sm group-hover:text-[#ff2b85] transition-colors">
                  {deal.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                  {deal.subtitle}
                </p>
              </div>
              <div className="w-7 h-7 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center group-hover:bg-[#ff2b85] group-hover:text-white transition-colors flex-shrink-0 ml-2">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
