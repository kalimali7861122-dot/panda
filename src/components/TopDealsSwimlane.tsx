import React, { useState, useEffect } from 'react';
import { Flame, ShoppingBag, Plus, Clock } from 'lucide-react';
import { ALL_RESTAURANTS_DATA } from '../data/foodpandaData';
import { Restaurant, MenuItem } from '../types';
import { getItemPrices } from '../lib/priceUtils';

interface TopDealsSwimlaneProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onAddToCart?: (restaurant: Restaurant, item: MenuItem, quantity?: number) => void;
}

export const TopDealsSwimlane: React.FC<TopDealsSwimlaneProps> = ({ onSelectRestaurant, onAddToCart }) => {
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 30 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const targetBrands = [
    "McDonald's",
    'Subway',
    'Pizza Max',
    'Simply Sufi',
    'Broadway Pizza',
    "Hardee's"
  ];

  const topDeals: { restaurant: Restaurant; item: MenuItem; dealType: string }[] = [];
  const dealTypes = ['Family Deal', '2 Person Deal', '4 Person Deal', 'Super Saver Deal'];

  // Collect at least one item from each requested brand
  targetBrands.forEach((brandName, idx) => {
    const res = ALL_RESTAURANTS_DATA.find(r =>
      r.name.toLowerCase().includes(brandName.toLowerCase())
    );
    if (res && res.menu && res.menu.length > 0) {
      const item = res.menu.find(m => m.originalPrice || m.popular) || res.menu[0];
      const dealType = dealTypes[idx % dealTypes.length];
      topDeals.push({ restaurant: res, item, dealType });
    }
  });

  // Fill remaining slots up to 9 if needed from other popular spots
  ALL_RESTAURANTS_DATA.forEach(res => {
    if (topDeals.length < 9 && res.menu && res.menu.length > 0) {
      if (!topDeals.some(d => d.restaurant.id === res.id)) {
        const item = res.menu[0];
        topDeals.push({ restaurant: res, item, dealType: 'Super Saver Deal' });
      }
    }
  });

  const displayedDeals = topDeals.slice(0, 9); // Exactly 9 items for 3 items in a row

  if (displayedDeals.length === 0) return null;

  return (
    <section className="my-6" id="top-10-deals-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 px-1 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff2b85] to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Flame className="w-5 h-5 text-white fill-current animate-bounce" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-1.5 flex-wrap">
              Best Deals & Family Offers 
              <span className="text-xs bg-pink-100 text-[#ff2b85] py-0.5 px-2 rounded-full font-black uppercase tracking-wider">
                40% OFF
              </span>
            </h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-0.5">
              McDonald's, Subway, Pizza Max, Simply Sufi, Broadway Pizza & Hardee's
            </p>
          </div>
        </div>

        {/* 30-min countdown timer badge */}
        <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200/80 px-4 py-2 rounded-2xl flex items-center gap-2.5 shadow-xs self-start sm:self-auto">
          <div className="w-7 h-7 rounded-full bg-[#ff2b85] text-white flex items-center justify-center animate-pulse">
            <Clock className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Limited Time Offer</div>
            <div className="text-sm font-black text-[#ff2b85] font-mono tracking-tight">{formatTime(timeLeft)}</div>
          </div>
        </div>
      </div>

      {/* 3 items in a row layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {displayedDeals.map((deal, idx) => {
          const { original, discounted } = getItemPrices(deal.item);
          return (
            <div
              key={`${deal.restaurant.id}-${deal.item.id}-${idx}`}
              className="bg-white rounded-2xl border border-gray-100 p-3 shadow-sm hover:shadow-md hover:border-pink-200 transition-all duration-300 flex items-center gap-3 relative group"
              id={`best-deal-card-${deal.restaurant.id}-${deal.item.id}`}
            >
              {/* Small size 1x1 image */}
              <div 
                onClick={() => onSelectRestaurant(deal.restaurant)}
                className="relative w-24 h-24 sm:w-28 sm:h-28 aspect-square rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 cursor-pointer"
              >
                <img
                  src={deal.item.image || deal.restaurant.image}
                  alt={deal.item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-1 left-1 bg-black/70 backdrop-blur-sm text-[9px] font-black text-white px-1.5 py-0.5 rounded">
                  {deal.dealType}
                </div>
              </div>

              {/* Item text & details */}
              <div className="flex-1 min-w-0 flex flex-col justify-between h-24 sm:h-28">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <img src={deal.restaurant.logo} className="w-3 h-3 rounded-full object-contain" alt="" referrerPolicy="no-referrer" />
                    <span className="text-[10px] font-extrabold text-gray-500 truncate">{deal.restaurant.name}</span>
                  </div>
                  <h3 
                    onClick={() => onSelectRestaurant(deal.restaurant)}
                    className="font-extrabold text-gray-900 text-xs sm:text-sm line-clamp-1 hover:text-[#ff2b85] cursor-pointer transition-colors"
                  >
                    {deal.item.name}
                  </h3>
                  <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">
                    {deal.item.description || 'Freshly prepared delicious meal'}
                  </p>
                </div>

                {/* Price and Add to Cart order button */}
                <div className="flex items-center justify-between pt-1 border-t border-gray-100 mt-auto">
                  <div className="flex flex-col">
                    {original > discounted && (
                      <span className="text-[9px] text-gray-400 line-through font-bold">Rs. {original}</span>
                    )}
                    <span className="text-xs sm:text-sm font-black text-[#ff2b85]">Rs. {discounted}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onAddToCart) {
                        onAddToCart(deal.restaurant, deal.item, 1);
                      } else {
                        onSelectRestaurant(deal.restaurant);
                      }
                    }}
                    className="bg-[#ff2b85] hover:bg-[#e02075] text-white text-[11px] font-black px-3 py-1.5 rounded-xl shadow-sm hover:shadow flex items-center gap-1 transition-all active:scale-95"
                    title="Add to Cart"
                  >
                    <Plus className="w-3.5 h-3.5" /> Order
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};


