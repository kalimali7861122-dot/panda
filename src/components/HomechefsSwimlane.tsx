import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ChefHat } from 'lucide-react';
import { Restaurant } from '../types';
import { RestaurantCard } from './RestaurantCard';

interface HomechefsSwimlaneProps {
  restaurants: Restaurant[];
  favorites: Set<string>;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export const HomechefsSwimlane: React.FC<HomechefsSwimlaneProps> = ({
  restaurants,
  favorites,
  onToggleFavorite,
  onSelectRestaurant
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section data-testid="restaurant-swimlane" className="my-8 relative">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#ff2b85]/10 text-[#ff2b85] flex items-center justify-center">
            <ChefHat className="w-4 h-4" />
          </div>
          <h2
            id="Homechefs---flat-off-swimlane-title"
            className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight"
          >
            Homechefs - flat 15% off
          </h2>
          <span className="hidden sm:inline-block text-xs font-semibold text-gray-500">
            Homemade & verified
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] transition-all focus:outline-none"
            aria-label="Scroll homechefs left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-[#ff2b85] transition-all focus:outline-none"
            aria-label="Scroll homechefs right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-4 overflow-x-auto pb-3 pt-1 px-1 snap-x scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="w-[260px] sm:w-[280px] flex-shrink-0 snap-start">
            <RestaurantCard
              restaurant={restaurant}
              isFavorite={favorites.has(restaurant.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={onSelectRestaurant}
              layout="medium"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
