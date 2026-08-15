import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Cuisine } from '../types';

interface CuisineSwimlaneProps {
  cuisines: Cuisine[];
  selectedCuisine: string | null;
  onSelectCuisine: (cuisineName: string | null) => void;
}

export const CuisineSwimlane: React.FC<CuisineSwimlaneProps> = ({
  cuisines,
  selectedCuisine,
  onSelectCuisine
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section data-testid="cuisine-swimlane" className="my-6 relative">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2
          id="Cuisines-for-you-swimlane-title"
          className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight"
        >
          Cuisines for you
        </h2>
        
        {/* Navigation Buttons (Desktop) */}
        <div className="hidden sm:flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] hover:border-[#ff2b85]/30 transition-all focus:outline-none"
            aria-label="Scroll cuisines left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] hover:border-[#ff2b85]/30 transition-all focus:outline-none"
            aria-label="Scroll cuisines right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex items-start gap-4 overflow-x-auto scrollbar-none pb-2 pt-1 px-1 snap-x scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {cuisines.map((cuisine) => {
          const isSelected = selectedCuisine === cuisine.name;
          return (
            <button
              key={cuisine.id}
              onClick={() => onSelectCuisine(isSelected ? null : cuisine.name)}
              className={`flex flex-col items-center flex-shrink-0 group focus:outline-none snap-start transition-transform ${
                isSelected ? 'scale-105' : 'hover:scale-105'
              }`}
              style={{ width: '84px' }}
              title={cuisine.name}
            >
              {/* Image Circle/Squircle Container */}
              <div
                className={`w-20 h-20 rounded-2xl p-1 bg-white flex items-center justify-center overflow-hidden transition-all shadow-sm ${
                  isSelected
                    ? 'ring-3 ring-[#ff2b85] shadow-md bg-pink-50'
                    : 'border border-gray-100 group-hover:border-pink-200 group-hover:shadow-md'
                }`}
              >
                <img
                  src={cuisine.image}
                  alt={cuisine.name}
                  className="w-full h-full object-cover rounded-xl transition-transform group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback visual if external image fails
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/86.png`;
                  }}
                />
              </div>

              {/* Title */}
              <span
                className={`text-xs font-semibold mt-2 text-center line-clamp-1 transition-colors ${
                  isSelected
                    ? 'text-[#ff2b85] font-bold'
                    : 'text-gray-800 group-hover:text-[#ff2b85]'
                }`}
              >
                {cuisine.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
