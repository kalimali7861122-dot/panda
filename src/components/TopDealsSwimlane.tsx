import React, { useState, useEffect, useMemo } from 'react';
import { Flame, Plus, ArrowUpDown } from 'lucide-react';
import { ALL_RESTAURANTS_DATA } from '../data/foodpandaData';
import { Restaurant, MenuItem } from '../types';
import { getItemPrices } from '../lib/priceUtils';

interface TopDealsSwimlaneProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onAddToCart?: (restaurant: Restaurant, item: MenuItem, quantity?: number) => void;
}

type DealTab = 'all' | 'kfc' | 'family' | 'budget' | 'demand';
type SortMode = 'featured' | 'price-asc' | 'price-desc';

interface CuratedDeal {
  restaurant: Restaurant;
  item: MenuItem;
  dealType: string;
  badgeTone?: 'kfc' | 'budget' | 'family' | 'demand';
  tabs: DealTab[];
  priority: number;
}

const findMenuItem = (restaurant: Restaurant | undefined, target: string): MenuItem | undefined => {
  if (!restaurant?.menu) return undefined;
  const lower = target.toLowerCase();
  return (
    restaurant.menu.find(m => m.name.toLowerCase() === lower) ||
    restaurant.menu.find(m => m.name.toLowerCase().includes(lower))
  );
};

export const TopDealsSwimlane: React.FC<TopDealsSwimlaneProps> = ({ onSelectRestaurant, onAddToCart }) => {
  const [timeLeft, setTimeLeft] = useState(29 * 60); // 29 minutes in seconds
  const [activeTab, setActiveTab] = useState<DealTab>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 29 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const allCuratedDeals = useMemo<CuratedDeal[]>(() => {
    const kfc = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase() === 'kfc');
    const marrybrown = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('marrybrown'));
    const mcdonalds = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('mcdonald'));
    const pizzaHut = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('pizza hut'));
    const dominos = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('domino'));
    const burgerKing = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('burger king'));
    const starbucks = ALL_RESTAURANTS_DATA.find(r => r.name.toLowerCase().includes('starbucks'));

    const list: CuratedDeal[] = [];
    const seen = new Set<string>();

    const addDeal = (
      restaurant: Restaurant | undefined,
      itemName: string,
      dealType: string,
      tabs: DealTab[],
      badgeTone: CuratedDeal['badgeTone'] = 'demand'
    ) => {
      if (!restaurant) return;
      const item = findMenuItem(restaurant, itemName);
      if (!item) return;
      const key = `${restaurant.id}-${item.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        restaurant,
        item,
        dealType,
        badgeTone,
        tabs,
        priority: list.length
      });
    };

    // === 1. KFC ON TOP (Only 3 Bucket & Box Deals) ===
    addDeal(kfc, '6-pc Holiday Bucket', 'KFC #1 Bucket', ['all', 'kfc', 'family', 'demand'], 'kfc');
    addDeal(kfc, '10-pc Holiday Bucket', 'KFC Family Bucket', ['all', 'kfc', 'family', 'demand'], 'kfc');
    addDeal(kfc, 'Variety Box A', 'KFC Variety Box', ['all', 'kfc', 'family', 'demand'], 'kfc');

    // === 2. OTHER TOP MALAYSIA FAMILY & SHARING PACKS ===
    addDeal(marrybrown, '6-pc Holiday Bucket', 'Family Bucket', ['all', 'family', 'demand'], 'family');
    addDeal(pizzaHut, 'WeCombo Party Box 4', 'Party Pack (4 Pax)', ['all', 'family', 'demand'], 'family');
    addDeal(dominos, 'B1F1 - Regular Pizza', 'Buy 1 Free 1', ['all', 'family', 'demand'], 'family');
    addDeal(burgerKing, 'Kongsi (3-4 pax) C', 'Kongsi (3-4 Pax)', ['all', 'family', 'demand'], 'family');
    addDeal(dominos, '2 Pizza Deal - (Favourite)', '2 Pizza Pack', ['all', 'family'], 'family');
    addDeal(pizzaHut, 'WeCombo Party Box 6', 'Party Pack (6 Pax)', ['all', 'family'], 'family');

    // === 3. HIGH-DEMAND MALAYSIA FAVORITES ===
    addDeal(mcdonalds, 'Ayam Combo F', 'Hot Demand', ['all', 'demand'], 'demand');
    addDeal(mcdonalds, 'Beef Prosperity Burger Medium McValue Meal', 'MY Favourite', ['all', 'demand'], 'demand');
    addDeal(marrybrown, 'Nasi Lemak MB - Combo', 'Local Favourite', ['all', 'demand', 'budget'], 'demand');

    // === 4. LOW-BUDGET JIMAT PICKS (in default All view) ===
    addDeal(marrybrown, 'Chick-O-Rice - Combo', 'Low Budget', ['all', 'budget'], 'budget');
    addDeal(burgerKing, 'Whopper + 6pcs Nuggets', 'Value Deal', ['all', 'budget', 'demand'], 'budget');
    addDeal(starbucks, 'Java Chip Frappuccino + Donut', 'Top Bundle', ['all', 'demand'], 'demand');

    // === Extra Family Packs (for Family Packs tab) ===
    addDeal(marrybrown, '10-pc Holiday Bucket', '10-pc Bucket', ['family'], 'family');
    addDeal(marrybrown, 'Family Meals', '12-pc Family Meal', ['family'], 'family');
    addDeal(dominos, '3 Pizza Deal - Favourite', '3 Pizza Family', ['family'], 'family');
    addDeal(burgerKing, 'Kongsi (2 pax) A', 'Kongsi (2 Pax)', ['family'], 'family');
    addDeal(starbucks, 'Share Share - Muffins', 'Share Pack', ['family'], 'family');

    // === Extra Low-Budget Jimat Deals (for Low Budget tab) ===
    addDeal(marrybrown, 'Minang Chicken Rice Bowl', 'Super Jimat', ['budget'], 'budget');
    addDeal(marrybrown, 'Nasi Kari - Combo', 'Low Budget', ['budget'], 'budget');
    addDeal(mcdonalds, 'Chicken Burger Medium McValue Meal', 'McValue Meal', ['budget'], 'budget');
    addDeal(mcdonalds, 'McChicken Medium McValue Meal', 'McValue Meal', ['budget', 'demand'], 'budget');
    addDeal(burgerKing, 'Chick n Crisp + Fries (M)', 'Low Budget', ['budget'], 'budget');
    addDeal(dominos, 'BoxKu Aloha Chicken', 'BoxKu Jimat', ['budget'], 'budget');
    addDeal(dominos, 'BoxKu Beef Pepperoni', 'BoxKu Jimat', ['budget'], 'budget');
    addDeal(pizzaHut, 'MyBox Crispy Fries', 'MyBox Value', ['budget'], 'budget');
    addDeal(starbucks, 'Share Share - Donut', 'Share Box', ['budget', 'family'], 'budget');
    addDeal(pizzaHut, 'My Party Box', 'Value Box', ['budget'], 'budget');

    // === Extra High-Demand Malaysia Picks (for High Demand tab) ===
    addDeal(marrybrown, 'Nasi Ayam Gepuk Combo', 'Trending MY', ['demand'], 'demand');
    addDeal(dominos, 'Mac & Cheesy The OG', 'Trending MY', ['demand'], 'demand');
    addDeal(pizzaHut, 'Regular Creamy Grilled Chicken', 'Top Pizza', ['demand'], 'demand');
    addDeal(starbucks, 'Hot Caramel Macchiato + Curry Puff with Potato & Egg', 'Local Pairing', ['demand'], 'demand');

    return list;
  }, []);

  const displayedDeals = useMemo(() => {
    const filtered = allCuratedDeals.filter(d => d.tabs.includes(activeTab));

    if (sortMode === 'price-asc') {
      return [...filtered].sort((a, b) => a.item.price - b.item.price);
    }
    if (sortMode === 'price-desc') {
      return [...filtered].sort((a, b) => b.item.price - a.item.price);
    }
    // Featured order: for Low Budget tab default to cheapest first so budget deals are sorted
    if (activeTab === 'budget') {
      return [...filtered].sort((a, b) => a.item.price - b.item.price);
    }
    return filtered;
  }, [allCuratedDeals, activeTab, sortMode]);

  if (allCuratedDeals.length === 0) return null;

  const tabs: { id: DealTab; label: string }[] = [
    { id: 'all', label: 'All Top Deals' },
    { id: 'kfc', label: 'KFC Top' },
    { id: 'family', label: 'Family Packs' },
    { id: 'budget', label: 'Low Budget' },
    { id: 'demand', label: 'High Demand MY' }
  ];

  const getBadgeClass = (tone?: CuratedDeal['badgeTone']) => {
    switch (tone) {
      case 'kfc':
        return 'bg-[#e4002b]/90 text-white';
      case 'budget':
        return 'bg-emerald-600/90 text-white';
      case 'family':
        return 'bg-[#ff2b85]/90 text-white';
      default:
        return 'bg-black/75 text-white';
    }
  };

  return (
    <section className="my-6" id="top-10-deals-section">
      {/* Featured Deals Full Size Banner with Simple Countdown */}
      <div className="relative rounded-3xl overflow-hidden shadow-sm mb-6">
        <div className="relative w-full">
          <img
            src="https://i.ibb.co/3ymwTTsb/Foodpanda-40-Off-Feast-1.jpg"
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
              KFC Top Deals, Malaysia Family Packs, Low Budget Jimat & High-Demand Bestsellers
            </p>
          </div>
        </div>
      </div>

      {/* Deals Filter, Sort & 3-Column Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5 px-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {tabs.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300 hover:text-[#ff2b85]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 self-end sm:self-auto flex-shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
            <select
              value={sortMode}
              onChange={e => setSortMode(e.target.value as SortMode)}
              aria-label="Sort top deals"
              className="text-xs font-bold text-gray-700 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#ff2b85] cursor-pointer"
            >
              <option value="featured">Top Demand (KFC First)</option>
              <option value="price-asc">Budget: Low to High</option>
              <option value="price-desc">Family: High to Low</option>
            </select>
          </div>
        </div>

        {/* 3 items in a row layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {displayedDeals.map((deal, idx) => {
            const { original, discounted } = getItemPrices(deal.item);
            const formattedOriginal = Number.isInteger(original) ? original : original.toFixed(2);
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
                  <div className={`absolute top-1 left-1 backdrop-blur-sm text-[9px] font-black px-1.5 py-0.5 rounded ${getBadgeClass(deal.badgeTone)}`}>
                    {deal.dealType}
                  </div>
                </div>

                {/* Item text & details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between h-24 sm:h-28">
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      <img src={deal.restaurant.logo} className="w-3.5 h-3.5 rounded-full object-cover" alt="" referrerPolicy="no-referrer" />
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
                        <span className="text-[9px] text-gray-400 line-through font-bold">RM {formattedOriginal}</span>
                      )}
                      <span className="text-xs sm:text-sm font-black text-[#ff2b85]">RM {discounted}</span>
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
      </div>
    </section>
  );
};
