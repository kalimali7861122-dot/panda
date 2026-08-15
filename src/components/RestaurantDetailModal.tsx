import React, { useState, useMemo } from 'react';
import { X, Star, Clock, MapPin, Plus, Check, Percent, Sparkles, Heart, Search } from 'lucide-react';
import { Restaurant, MenuItem } from '../types';
import { getRestaurantAddress } from '../data/foodpandaData';
import { getDiscountedPrice } from '../lib/priceUtils';

interface RestaurantDetailModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
  onAddToCart: (restaurant: Restaurant, item: MenuItem, quantity: number, options?: { [key: string]: string }) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  selectedCity?: string;
}

export const RestaurantDetailModal: React.FC<RestaurantDetailModalProps> = ({
  restaurant,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
  selectedCity = 'Islamabad'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const menu = useMemo(() => restaurant?.menu || [], [restaurant]);
  const categories = useMemo(() => ['All', ...Array.from(new Set(menu.map(m => m.category)))], [menu]);

  const filteredMenu = useMemo(() => {
    return menu.filter(item => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = !searchQuery.trim() || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [menu, selectedCategory, searchQuery]);

  if (!restaurant) return null;

  const handleQuickAdd = (item: MenuItem) => {
    onAddToCart(restaurant, item, 1);
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative max-h-[92vh] flex flex-col my-auto border border-gray-100">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center transition-all shadow-md focus:outline-none"
          aria-label="Close restaurant details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Hero Image & Info */}
        <div className="relative h-48 sm:h-60 w-full flex-shrink-0 overflow-hidden bg-gray-900">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              {restaurant.isSuperRestaurant && (
                <span className="bg-amber-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" /> Super Restaurant
                </span>
              )}
              {restaurant.isHomechef && (
                <span className="bg-[#ff2b85] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  Homechef
                </span>
              )}
              {restaurant.dealTag && (
                <span className="bg-rose-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Percent className="w-3 h-3" /> {restaurant.dealTag}
                </span>
              )}
              <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {(restaurant.cuisines || []).join(', ')}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-tight">
                {restaurant.name}
              </h2>
              
              <button
                onClick={(e) => onToggleFavorite(restaurant.id, e)}
                className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[#ff2b85] flex items-center justify-center transition-all"
                title="Favorite"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#ff2b85] text-[#ff2b85]' : ''}`} />
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-200 mt-1.5 flex-wrap">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span className="font-bold text-white">{restaurant.rating}</span>
                <span>({restaurant.reviewCount})</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{getRestaurantAddress(restaurant.address, selectedCity)}</span>
              </div>
              <span>•</span>
              <div className="font-medium">
                {restaurant.deliveryFee === 0 ? (
                  <span className="text-emerald-300 font-bold">Free Delivery</span>
                ) : (
                  <span>Delivery: Rs. {restaurant.deliveryFee}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-header Controls: Search & Category Navigation Pills */}
        <div className="border-b border-gray-100 bg-gray-50/80 px-4 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 flex-shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#ff2b85] text-white shadow-sm ring-2 ring-pink-300'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px] sm:w-56">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in menu..."
              className="w-full bg-white pl-8 pr-3 py-1.5 text-xs rounded-full border border-gray-200 focus:outline-none focus:border-[#ff2b85] focus:ring-1 focus:ring-[#ff2b85]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Menu Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center gap-2">
              <span>{selectedCategory === 'All' ? 'Popular & All Menu Items' : selectedCategory}</span>
              {searchQuery && <span className="text-xs font-normal text-gray-500">matching "{searchQuery}"</span>}
            </h3>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
              {filteredMenu.length} {filteredMenu.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {filteredMenu.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p className="text-sm font-medium">No items found matching your selection.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-3 text-xs font-bold text-[#ff2b85] hover:underline"
              >
                View all items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredMenu.map(item => (
                <div
                  key={item.id}
                  className="border border-gray-100 hover:border-pink-200 rounded-2xl p-3.5 bg-white hover:shadow-md transition-all flex items-stretch justify-between gap-3 group relative"
                >
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-[#ff2b85] transition-colors leading-snug">
                          {item.name}
                        </h4>
                        {item.popular && (
                          <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-black text-gray-900 text-sm">
                          Rs. {getDiscountedPrice(item.price)}
                        </span>
                        <span className="text-xs line-through text-gray-400">
                          Rs. {item.price}
                        </span>
                        <span className="text-[10px] bg-pink-100 text-[#ff2b85] px-1 py-0.5 rounded font-black">
                          40% OFF
                        </span>
                      </div>

                      <button
                        onClick={() => handleQuickAdd(item)}
                        className={`flex items-center justify-center w-8 h-8 rounded-full transition-all shadow-sm ${
                          justAddedId === item.id
                            ? 'bg-emerald-600 text-white scale-110'
                            : 'bg-[#ff2b85] hover:bg-[#e02075] text-white hover:scale-105 active:scale-95'
                        }`}
                        title="Add to cart"
                      >
                        {justAddedId === item.id ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {item.image && (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 relative border border-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom footer notice */}
        <div className="bg-gray-50 p-3 px-6 flex items-center justify-between border-t border-gray-100 text-xs text-gray-500">
          <span>Orders prepared fresh by {restaurant.name}</span>
          <span className="font-semibold text-gray-700">Foodpanda Guarantee</span>
        </div>
      </div>
    </div>
  );
};

