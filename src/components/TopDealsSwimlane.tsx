import React from 'react';
import { Flame, ArrowRight, Sparkles } from 'lucide-react';
import { ALL_RESTAURANTS_DATA } from '../data/foodpandaData';
import { Restaurant, MenuItem } from '../types';
import { getItemPrices } from '../lib/priceUtils';

interface TopDealsSwimlaneProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export const TopDealsSwimlane: React.FC<TopDealsSwimlaneProps> = ({ onSelectRestaurant }) => {
  // Brands specified by user or popular
  const popularRestaurantNames = [
    'KFC',
    "McDonald's",
    'Broadway Pizza',
    'Pizza Max',
    'Subway',
    'Kababjees',
    "Hardee's",
    'OPTP',
    'Simply Sufi',
    "Timmy's"
  ];

  const top10Deals: { restaurant: Restaurant; item: MenuItem }[] = [];

  // 1. First extract deals from the target popular restaurants
  ALL_RESTAURANTS_DATA.forEach(res => {
    if (!res.menu) return;

    const isPopular = popularRestaurantNames.some(name =>
      res.name.toLowerCase().includes(name.toLowerCase())
    );

    if (isPopular) {
      // Find a highly visual deal item
      let bestItem = res.menu.find(item => item.originalPrice && (item.originalPrice - item.price) > 50);

      if (!bestItem) {
        bestItem = res.menu.find(item =>
          item.category?.toLowerCase().includes('deal') ||
          item.category?.toLowerCase().includes('discount')
        );
      }

      if (!bestItem) {
        bestItem = res.menu.find(item => item.popular);
      }

      if (!bestItem && res.menu.length > 0) {
        bestItem = res.menu[0];
      }

      if (bestItem) {
        top10Deals.push({ restaurant: res, item: bestItem });
      }
    }
  });

  // 2. If we have fewer than 10, fill up with other high-quality restaurants
  if (top10Deals.length < 10) {
    ALL_RESTAURANTS_DATA.forEach(res => {
      if (!res.menu || res.menu.length === 0) return;
      if (top10Deals.some(d => d.restaurant.id === res.id)) return;

      const item = res.menu.find(item => item.originalPrice) || res.menu[0];
      if (item && top10Deals.length < 10) {
        top10Deals.push({ restaurant: res, item });
      }
    });
  }

  // Exact slice of 10 deals
  const displayedDeals = top10Deals.slice(0, 10);

  if (displayedDeals.length === 0) return null;

  return (
    <section className="my-6" id="top-10-deals-section">
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff2b85] to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Flame className="w-5 h-5 text-white fill-current animate-bounce" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-1.5">
              Top 10 Deals <span className="text-xs bg-pink-100 text-[#ff2b85] py-0.5 px-2 rounded-full font-black uppercase tracking-wider">Fast Order</span>
            </h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-0.5">
              People mostly order from KFC, McDonalds, Broadway, Subway, Kababjees & more
            </p>
          </div>
        </div>
      </div>

      {/* 2 items in 1 row layout */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
        {displayedDeals.map((deal, idx) => {
          const { original, discounted } = getItemPrices(deal.item);
          return (
            <div
              key={`${deal.restaurant.id}-${deal.item.id}-${idx}`}
              onClick={() => onSelectRestaurant(deal.restaurant)}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-pink-100 transition-all duration-300 cursor-pointer group flex flex-col relative"
              id={`top-deal-card-${deal.restaurant.id}-${deal.item.id}`}
            >
              {/* Image & Badges */}
              <div className="relative h-28 sm:h-44 md:h-52 overflow-hidden bg-gray-50 flex-shrink-0">
                <img
                  src={deal.item.image || deal.restaurant.image}
                  alt={deal.item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Brand Badge Overlaid on Left */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-sm py-1 px-2 rounded-lg shadow-sm flex items-center gap-1 sm:gap-1.5 border border-gray-100">
                  <img src={deal.restaurant.logo} className="w-3 h-3 sm:w-4 sm:h-4 object-contain rounded-full" alt="" referrerPolicy="no-referrer" />
                  <span className="text-[9px] sm:text-[10px] font-black text-gray-800 whitespace-nowrap">{deal.restaurant.name}</span>
                </div>

                {/* 40% OFF Promo Banner */}
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-gradient-to-r from-[#ff2b85] to-pink-600 text-white text-[9px] sm:text-[11px] font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-lg shadow-md uppercase tracking-wider">
                  40% OFF
                </div>

                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Item Info Content */}
              <div className="p-3 sm:p-4 md:p-5 flex-1 flex flex-col">
                <h3 className="font-extrabold text-gray-900 text-xs sm:text-base line-clamp-1 mb-1 group-hover:text-[#ff2b85] transition-colors">
                  {deal.item.name}
                </h3>
                <p className="text-[10px] sm:text-xs text-gray-500 line-clamp-2 mb-3 flex-1">
                  {deal.item.description || "Freshly cooked to order using quality ingredients."}
                </p>

                {/* Price and Action Section */}
                <div className="flex items-center justify-between mt-auto pt-2.5 sm:pt-4 border-t border-gray-100 gap-1">
                  <div className="flex flex-col">
                    <span className="text-[9px] sm:text-xs text-gray-400 line-through font-bold">
                      Rs. {original}
                    </span>
                    <span className="text-xs sm:text-lg font-black text-[#ff2b85] flex items-center gap-0.5">
                      Rs. {discounted}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs font-black text-white bg-[#ff2b85] hover:bg-[#e02075] px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-xl transition-all shadow-sm group-hover:shadow-md">
                    Order <span className="hidden sm:inline">Fast</span> <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
