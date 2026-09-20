import React, { useState, useEffect } from 'react';
import { Flame, Plus, Timer } from 'lucide-react';
import { ALL_RESTAURANTS_DATA } from '../data/foodpandaData';
import { Restaurant, MenuItem } from '../types';
import { getItemPrices } from '../lib/priceUtils';

interface TopDealsSwimlaneProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onAddToCart?: (restaurant: Restaurant, item: MenuItem, quantity?: number) => void;
}

export const TopDealsSwimlane: React.FC<TopDealsSwimlaneProps> = ({ onSelectRestaurant, onAddToCart }) => {
  const [timeLeft, setTimeLeft] = useState(29 * 60); // 29 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 29 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const topDeals: { restaurant: Restaurant; item: MenuItem; dealType: string }[] = [];

  const kfc = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase() === 'kfc');
  const hardees = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('hardee'));
  const broadway = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('broadway'));
  const street14 = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('14th street'));
  const mcdonalds = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('mcdonald'));
  const pizzaMax = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('pizza max'));
  const simplySufi = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('simply sufi'));
  const papaJohns = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('papa john'));

  // 1. KFC Family Deals on top
  if (kfc) {
    const fam1 = kfc.menu.find(m => m.name.includes('Family Festival 1')) || kfc.menu.find(m => /family.*1/i.test(m.name));
    if (fam1) topDeals.push({ restaurant: kfc, item: fam1, dealType: 'Family Feast 1' });

    const fam2 = kfc.menu.find(m => m.name.includes('Family Festival 2')) || kfc.menu.find(m => /family.*2/i.test(m.name));
    if (fam2) topDeals.push({ restaurant: kfc, item: fam2, dealType: 'Family Feast 2' });

    const fam3 = kfc.menu.find(m => m.name.includes('Family Festival 3')) || kfc.menu.find(m => /family.*3/i.test(m.name));
    if (fam3) topDeals.push({ restaurant: kfc, item: fam3, dealType: 'Family Feast 3' });
  }

  // 2. Hardee's Feast Deal
  if (hardees) {
    const feast = hardees.menu.find(m => m.name.toLowerCase().includes('double feast')) || hardees.menu.find(m => /feast|deal/i.test(m.name));
    if (feast) topDeals.push({ restaurant: hardees, item: feast, dealType: 'Hardee\'s Feast' });
  }

  // 3. Broadway Pizza Deal
  if (broadway) {
    const bwayDeal = broadway.menu.find(m => /exclusive deal|crazy doubles|azaadi/i.test(m.name)) || broadway.menu[0];
    if (bwayDeal) topDeals.push({ restaurant: broadway, item: bwayDeal, dealType: 'Broadway Deal' });
  }

  // 4. 14th Street Pizza Deal
  if (street14) {
    const fspDeal = street14.menu.find(m => /exclusive offer|xtreme|pan crust/i.test(m.name)) || street14.menu[0];
    if (fspDeal) topDeals.push({ restaurant: street14, item: fspDeal, dealType: '14th Street Deal' });
  }

  // 5. Hardee's Delicious / Super Saver Deal
  if (hardees) {
    const hDeal2 = hardees.menu.find(m => m.name.toLowerCase().includes('delicious deal')) || hardees.menu[1];
    if (hDeal2 && !topDeals.some(d => d.item.id === hDeal2.id)) {
      topDeals.push({ restaurant: hardees, item: hDeal2, dealType: 'Super Saver Feast' });
    }
  }

  // 6. McDonald's Deal
  if (mcdonalds) {
    const mcdDeal = mcdonalds.menu.find(m => /saver|match|deal|share/i.test(m.name)) || mcdonalds.menu[0];
    if (mcdDeal) topDeals.push({ restaurant: mcdonalds, item: mcdDeal, dealType: 'Mega Deal' });
  }

  // 7. Pizza Max Deal
  if (pizzaMax) {
    const pmDeal = pizzaMax.menu.find(m => /deal|bogo|max/i.test(m.name)) || pizzaMax.menu[0];
    if (pmDeal) topDeals.push({ restaurant: pizzaMax, item: pmDeal, dealType: 'Max Pizza Feast' });
  }

  // 8. Simply Sufi Deal
  if (simplySufi) {
    const sufiDeal = simplySufi.menu.find(m => /deal|chips|chicken/i.test(m.name)) || simplySufi.menu[0];
    if (sufiDeal) topDeals.push({ restaurant: simplySufi, item: sufiDeal, dealType: 'Family Saver' });
  }

  // 9. Papa John's Delicious Deal
  if (papaJohns) {
    const pjDeal = papaJohns.menu?.find(m => /delicious deal|good 2 go/i.test(m.name)) || papaJohns.menu?.[0];
    if (pjDeal) topDeals.push({ restaurant: papaJohns, item: pjDeal, dealType: "Papa's Delicious Deal" });
  }

  const displayedDeals = topDeals.slice(0, 12); // Up to 12 items for 3 items in a row (4 balanced rows)

  if (displayedDeals.length === 0) return null;

  return (
    <section className="my-6" id="top-10-deals-section">
      {/* Featured Deals Full Size Banner with Simple Countdown */}
      <div className="relative rounded-3xl overflow-hidden shadow-sm mb-6">
        <div className="relative w-full">
          <img
            src="https://i.ibb.co/XryF0TCV/Chat-GPT-Image-Aug-17-2026-01-12-55-AM-1.jpg"
            alt="Deals Banner"
            className="w-full h-auto block object-cover rounded-3xl"
            referrerPolicy="no-referrer"
          />

          {/* Simple 29-Minute Countdown Text on Banner */}
          <div className="absolute bottom-2.5 right-3 sm:bottom-3.5 sm:right-4 z-10">
            <div className="flex items-center gap-1.5 text-white font-mono font-black text-xs sm:text-sm drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#ff2b85] animate-ping" />
              <span>{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Header with Title */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff2b85] to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20 flex-shrink-0">
            <Flame className="w-5 h-5 text-white fill-current animate-bounce" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2 flex-wrap">
              Best Deals & Family Offers 
              <span className="text-xs bg-pink-100 text-[#ff2b85] py-0.5 px-2 rounded-full font-black uppercase tracking-wider">
                40% OFF
              </span>
            </h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-0.5">
              KFC Family Festivals, Hardee's Feasts, Broadway & 14th Street Deals
            </p>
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



