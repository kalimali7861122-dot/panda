import React from 'react';
import { SlidersHorizontal, Star, Sparkles, Percent, Clock, DollarSign, X } from 'lucide-react';
import { Restaurant, FilterState } from '../types';
import { RestaurantCard } from './RestaurantCard';

interface RestaurantGridProps {
  restaurants: Restaurant[];
  filterState: FilterState;
  onFilterChange: (updater: (prev: FilterState) => FilterState) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  cityName?: string;
  userName?: string;
}

export const RestaurantGrid: React.FC<RestaurantGridProps> = ({
  restaurants,
  filterState,
  onFilterChange,
  favorites,
  onToggleFavorite,
  onSelectRestaurant,
  cityName = 'Kuala Lumpur',
  userName
}) => {
  // Filter logic
  const filtered = restaurants.filter(r => {
    // Search query
    if (filterState.searchQuery) {
      const q = filterState.searchQuery.toLowerCase();
      
      // User name search Easter Egg
      if (userName && q === userName.toLowerCase() && q.length > 2) return true;

      const matchName = r.name.toLowerCase().includes(q);
      const matchCuisine = (r.cuisines || []).some(c => c.toLowerCase().includes(q));
      const matchMenu = r.menu?.some(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
      if (!matchName && !matchCuisine && !matchMenu) return false;
    }

    // Cuisine filter
    if (filterState.selectedCuisine && filterState.selectedCuisine !== 'All') {
      const selected = filterState.selectedCuisine.toLowerCase();
      const matchCuisine = (r.cuisines || []).some(c => c.toLowerCase().includes(selected));
      if (!matchCuisine) return false;
    }

    // Price range
    if (filterState.priceRange && r.priceRange !== filterState.priceRange) {
      return false;
    }

    // Rating
    if (filterState.minRating && r.rating < filterState.minRating) {
      return false;
    }

    // Super restaurant
    if (filterState.superRestaurantOnly && !r.isSuperRestaurant) {
      return false;
    }

    // Deals only
    if (filterState.dealsOnly && !r.dealTag) {
      return false;
    }

    // Free delivery only
    if (filterState.freeDeliveryOnly && !r.freeDeliveryFirstOrder && r.deliveryFee > 0) {
      return false;
    }

    // Fast delivery (<20 min)
    if (filterState.maxDeliveryTime) {
      const mins = parseInt((r.deliveryTime || '').replace(/\D/g, '') || '30', 10);
      if (mins > filterState.maxDeliveryTime) return false;
    }

    return true;
  });

  // Sorting logic
  const sorted = [...filtered].sort((a, b) => {
    if (filterState.sortBy === 'rating') {
      return (b.rating || 0) - (a.rating || 0);
    }
    if (filterState.sortBy === 'fastest') {
      const timeA = parseInt((a.deliveryTime || '').replace(/\D/g, '') || '99', 10);
      const timeB = parseInt((b.deliveryTime || '').replace(/\D/g, '') || '99', 10);
      return timeA - timeB;
    }
    if (filterState.sortBy === 'price_low') {
      const pMap: Record<string, number> = { '$': 1, '$$': 2, '$$$': 3 };
      return (pMap[a.priceRange || '$'] || 1) - (pMap[b.priceRange || '$'] || 1);
    }
    // Default popular: Ads & high reviews first
    const revA = parseInt((a.reviewCount || '').replace(/\D/g, '') || '0', 10);
    const revB = parseInt((b.reviewCount || '').replace(/\D/g, '') || '0', 10);
    return revB - revA;
  });

  const hasActiveFilters = 
    Boolean(filterState.selectedCuisine ||
    filterState.priceRange ||
    filterState.minRating ||
    filterState.superRestaurantOnly ||
    filterState.dealsOnly ||
    filterState.freeDeliveryOnly ||
    filterState.maxDeliveryTime ||
    filterState.searchQuery);

  const clearAllFilters = () => {
    onFilterChange(prev => ({
      ...prev,
      selectedCuisine: null,
      priceRange: null,
      minRating: null,
      superRestaurantOnly: false,
      dealsOnly: false,
      freeDeliveryOnly: false,
      maxDeliveryTime: null,
      searchQuery: ''
    }));
  };

  return (
    <section id="organic-list-vds" className="my-8" data-testid="open-section">
      {/* Title + Filter summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-1">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              {userName && filterState.searchQuery.toLowerCase() === userName.toLowerCase() ? (
                <span className="flex items-center gap-2 text-[#ff2b85]">
                  <Sparkles className="w-6 h-6 animate-spin-slow" />
                  Special for {userName}
                </span>
              ) : 'All restaurants'}
            </h2>
            <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
              {sorted.length} {sorted.length === 1 ? 'place' : 'places'}
            </span>
          </div>
          {filterState.selectedCuisine && (
            <p className="text-xs text-gray-500 mt-0.5">
              Showing top spots for <span className="font-semibold text-gray-800">{filterState.selectedCuisine}</span>
            </p>
          )}
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs text-gray-500 font-medium">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={filterState.sortBy}
            onChange={(e) => onFilterChange(prev => ({ ...prev, sortBy: e.target.value as any }))}
            className="text-xs font-semibold text-gray-800 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#ff2b85]"
          >
            <option value="popular">Popularity</option>
            <option value="rating">Rating (Highest first)</option>
            <option value="fastest">Delivery Time (Fastest)</option>
            <option value="price_low">Price (Inexpensive first)</option>
          </select>
        </div>
      </div>

      {/* Filter Chips Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 px-1 no-scrollbar text-xs">
        {/* Reset Filters button if any active */}
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-900 text-white font-semibold flex-shrink-0 hover:bg-black transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}

        {/* Deals Filter */}
        <button
          onClick={() => onFilterChange(prev => ({ ...prev, dealsOnly: !prev.dealsOnly }))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 border ${
            filterState.dealsOnly
              ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm font-semibold'
              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
          }`}
        >
          <Percent className="w-3.5 h-3.5" />
          <span>Offers & Deals</span>
        </button>

        {/* Super Restaurant Badge */}
        <button
          onClick={() => onFilterChange(prev => ({ ...prev, superRestaurantOnly: !prev.superRestaurantOnly }))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 border ${
            filterState.superRestaurantOnly
              ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm font-semibold'
              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Super Restaurants</span>
        </button>

        {/* High Rating 4.5+ */}
        <button
          onClick={() => onFilterChange(prev => ({ ...prev, minRating: prev.minRating === 4.5 ? null : 4.5 }))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 border ${
            filterState.minRating === 4.5
              ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm font-semibold'
              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
          }`}
        >
          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
          <span>Rating 4.5+</span>
        </button>

        {/* Free Delivery */}
        <button
          onClick={() => onFilterChange(prev => ({ ...prev, freeDeliveryOnly: !prev.freeDeliveryOnly }))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 border ${
            filterState.freeDeliveryOnly
              ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm font-semibold'
              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
          }`}
        >
          <span>Free delivery</span>
        </button>

        {/* Fast Delivery (<20 mins) */}
        <button
          onClick={() => onFilterChange(prev => ({ ...prev, maxDeliveryTime: prev.maxDeliveryTime === 15 ? null : 15 }))}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all flex-shrink-0 border ${
            filterState.maxDeliveryTime === 15
              ? 'bg-[#ff2b85] text-white border-[#ff2b85] shadow-sm font-semibold'
              : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Under 15 mins</span>
        </button>

        {/* Price Range Pills */}
        <div className="flex items-center bg-gray-100 p-0.5 rounded-full border border-gray-200 flex-shrink-0">
          {(['$', '$$', '$$$'] as const).map(p => (
            <button
              key={p}
              onClick={() => onFilterChange(prev => ({ ...prev, priceRange: prev.priceRange === p ? null : p }))}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                filterState.priceRange === p
                  ? 'bg-[#ff2b85] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Restaurant Cards */}
      {sorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-2">
          {sorted.map(restaurant => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              isFavorite={favorites.has(restaurant.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={onSelectRestaurant}
              layout="large"
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center my-6 max-w-md mx-auto shadow-sm">
          <div className="w-16 h-16 bg-pink-50 text-[#ff2b85] rounded-full flex items-center justify-center mx-auto mb-4">
            <SlidersHorizontal className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            No restaurants found
          </h3>
          <p className="text-xs text-gray-500 mb-5">
            We couldn't find any spots matching your current search and filters in {cityName}.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-5 py-2 rounded-full bg-[#ff2b85] text-white text-xs font-bold shadow hover:bg-[#e02075] transition-all"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
};
