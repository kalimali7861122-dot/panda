import React from 'react';
import { X, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { Restaurant } from '../types';
import { RestaurantCard } from './RestaurantCard';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Set<string>;
  allRestaurants: Restaurant[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  allRestaurants,
  onToggleFavorite,
  onSelectRestaurant
}) => {
  if (!isOpen) return null;

  const favoriteRestaurants = allRestaurants.filter(r => favorites.has(r.id));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative max-h-[85vh] flex flex-col my-auto border border-gray-100">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current text-[#ff2b85]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                My Favorites ({favoriteRestaurants.length})
              </h2>
              <p className="text-xs text-gray-500">Your hand-picked top spots</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {favoriteRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteRestaurants.map(restaurant => (
                <div key={restaurant.id} onClick={onClose}>
                  <RestaurantCard
                    restaurant={restaurant}
                    isFavorite={true}
                    onToggleFavorite={onToggleFavorite}
                    onClick={onSelectRestaurant}
                    layout="medium"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center mx-auto mb-3">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1">
                No favorites saved yet
              </h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mb-4">
                Click the heart icon on any restaurant or homechef to quickly access them here anytime.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[#ff2b85] text-white text-xs font-bold shadow hover:bg-[#e02075] transition-colors"
              >
                Browse Restaurants
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
