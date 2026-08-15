import React, { useState } from 'react';
import { Search, MapPin, Bike, ShoppingBag, Heart, User, ChevronDown, Store } from 'lucide-react';
import { FilterState } from '../types';

interface HeaderProps {
  filterState: FilterState;
  onFilterChange: (updater: (prev: FilterState) => FilterState) => void;
  selectedAddress: string;
  onOpenAddressModal: () => void;
  onOpenAuthModal: () => void;
  onOpenFavorites: () => void;
  onOpenCart: () => void;
  cartCount: number;
  favoritesCount: number;
  user: { name: string; email: string } | null;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  filterState,
  onFilterChange,
  selectedAddress,
  onOpenAddressModal,
  onOpenAuthModal,
  onOpenFavorites,
  onOpenCart,
  cartCount,
  favoritesCount,
  user,
  onLogoClick
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all">
      {/* Top Navbar Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-2 sm:gap-4">
          
          {/* Left: User Profile Icon */}
          <div className="flex items-center gap-3">
            <button
              id="account-menu-button"
              onClick={onOpenAuthModal}
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-50 hover:text-[#ff2b85] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff2b85]/30 relative"
              aria-label="Account and Login"
              title={user ? `Signed in as ${user.name}` : "Log in / Sign up"}
            >
              {user ? (
                <div className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              ) : (
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="fill-current text-gray-800 hover:text-[#ff2b85]"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 11.5C13.933 11.5 15.5 9.933 15.5 8C15.5 6.067 13.933 4.5 12 4.5C10.067 4.5 8.50001 6.067 8.50001 8C8.50001 9.933 10.067 11.5 12 11.5ZM10.0566 14.2045C10.679 14.071 11.33 14.0001 12 14C12.0003 14 12.0007 14 12.001 14C12.6709 14 13.3218 14.0708 13.9442 14.2042C17.1008 14.881 19.5251 17.1688 19.9907 20.0041C20.0802 20.5491 19.6241 21 19.0718 21H4.93021C4.37792 21 3.92177 20.5491 4.01127 20.0041C4.47684 17.1692 6.90063 14.8815 10.0566 14.2045ZM10.1743 12.6562C8.31584 11.9269 7.00001 10.1171 7.00001 8C7.00001 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8C17 10.1169 15.6845 11.9265 13.8263 12.656C13.2609 12.8779 12.6452 12.9999 12.001 13C12.0007 13 12.0003 13 12 13C11.3557 13 10.7399 12.8781 10.1773 12.6562ZM18.3216 19.5C17.5644 17.2951 15.1351 15.5 12.001 15.5C8.86687 15.5 6.43759 17.2951 5.6804 19.5H18.3216Z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex items-center justify-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onFilterChange(prev => ({
                  ...prev,
                  selectedCuisine: null,
                  searchQuery: '',
                  priceRange: null,
                  superRestaurantOnly: false,
                  dealsOnly: false
                }));
                if (onLogoClick) onLogoClick();
              }}
              className="flex items-center gap-2 group cursor-pointer focus:outline-none"
              aria-label="Navigate to homepage"
            >
              {/* Pink Panda Badge */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#ff2b85] rounded-xl flex items-center justify-center p-1 shadow-sm transition-transform group-hover:scale-105">
                <svg fill="none" viewBox="0 0 40 40" className="w-full h-full text-white" aria-hidden="true">
                  <path d="M14.58 17.53c.41-.04.71-.4.68-.81a.756.756 0 0 0-.81-.68c-.39.03-.68.35-.68.74.02.43.38.76.81.75Zm10.44-1.33c.12-.09.25-.14.4-.16.43-.02.79.32.81.75 0 .41-.33.75-.75.75s-.75-.33-.75-.75c0-.23.11-.45.29-.59Z" fill="#fff" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M33.51 14.52v-.03c-.15-.3-.1-.65.12-.9a4.983 4.983 0 0 0 .89-4.78c-.06-.19-.34-.24-.61-.29-.26-.05-.52-.09-.62-.26-.09-.15-.06-.38 0-.63.02-.07.03-.13.04-.2.05-.26.07-.51-.06-.64s-.28-.26-.42-.37l-.09-.07c-1-.74-2.23-1.1-3.47-1.03-1.08.05-2.23.41-3.06 1.14-.4.29-.92.37-1.39.22l-.07-.02c-.84-.3-1.7-.52-2.58-.66a14.28 14.28 0 0 0-6.95.66h-.05c-.45.18-.96.1-1.35-.19-1.55-1.37-4.68-1.71-6.72.01-2.23 1.88-2.36 5.17-.71 7.1.22.25.26.6.12.9-.98 2-1.5 4.2-1.51 6.43 0 7.97 6.72 13.77 15 13.77 8.28 0 15-5.8 15-13.77 0-2.22-.52-4.41-1.49-6.41 0 0 0 .02-.01.02h-.01ZM19.9 20.19c1.19 0 2.15.26 2.15.72 0 .46-.96 1.5-2.15 1.5s-2.15-1.04-2.15-1.5c0-.46.96-.72 2.15-.72ZM7.86 11.8a.578.578 0 0 1-.18-.2c-.02-.03-.04-.07-.06-.1-.36-.66-.45-1.44-.23-2.16.42-1.41 1.92-2.24 3.35-2.05.37.05.74.17 1.07.35.14.08.26.17.37.28.04.04.08.09.1.15.02.09 0 .18-.07.25-.06.06-.14.11-.22.15-1.37.8-2.49 1.95-3.52 3.14-.17.19-.35.37-.61.19Zm3.66 11.33c-1.24-.14-2.32-1.45-2.73-2.77-.18-.58-.61-3.26 1.31-5.2.64-.64 1.54-1.21 2.79-1.59.41-.1.82-.15 1.24-.15.62 0 1.36.1 1.95.53 1.24.91 1.26 2.44.52 3.23s-2.4 2.59-2.83 4.06c-.42 1.47-1.01 2.04-2.26 1.9 0 0 .01-.01.01 0v-.01Zm8.4 4.43h-.04c-2.39-.01-4.32-1.7-4.32-3.4 0-.59.26-.89.89-.73.37.09 1.89.48 3.27.48h.35c1.35 0 2.82-.37 3.24-.48h.03c.64-.16.89.14.89.72 0 1.7-1.93 3.39-4.32 3.4h.01v.01Zm11.09-7.22c-.41 1.32-1.49 2.63-2.73 2.77-1.24.14-1.83-.42-2.26-1.9-.43-1.47-2.09-3.28-2.83-4.07-.74-.78-.72-2.32.52-3.23.58-.43 1.33-.53 1.95-.53.42 0 .83.05 1.24.15 1.25.38 2.15.94 2.79 1.58 1.92 1.94 1.49 4.62 1.31 5.2 0 0 .01.03 0 .03h.01Zm1.37-8.84-.06.1a.86.86 0 0 1-.18.2c-.26.18-.44 0-.61-.19-1.03-1.19-2.15-2.34-3.52-3.14a1.07 1.07 0 0 1-.22-.15.33.33 0 0 1-.08-.25c.02-.06.05-.11.1-.15.11-.11.23-.21.37-.28.33-.18.7-.3 1.07-.35 1.43-.19 2.93.64 3.35 2.05.21.72.13 1.5-.23 2.16h.01Z" fill="#fff" />
                </svg>
              </div>

              {/* Exact Foodpanda Wordmark in #ff2b85 */}
              <span className="text-[#ff2b85] font-black text-2xl tracking-tight hidden xs:inline-block font-sans select-none">
                foodpanda
              </span>
            </a>
          </div>

          {/* Right: Favorites & Cart Buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Favorites Icon */}
            <button
              id="favorite-entry-btn"
              onClick={onOpenFavorites}
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-50 hover:text-[#ff2b85] transition-colors relative focus:outline-none"
              aria-label="My Favorites"
              title="My Favorites"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                className={`w-6 h-6 transition-colors ${favoritesCount > 0 ? 'fill-[#ff2b85] text-[#ff2b85]' : 'fill-none stroke-current'}`}
                strokeWidth="1.75"
                viewBox="0 0 24 24"
              >
                <path
                  d="M18.338 4.438c2.764 1.316 4.015 4.757 2.795 7.686-1.548 3.243-4.436 5.835-8.665 7.776-.254.114-.543.13-.807.05l-.13-.05c-4.228-1.94-7.116-4.533-8.664-7.776-1.22-2.93.031-6.37 2.795-7.686 1.89-.9 3.826-.315 5.378.855.112.084.246.195.403.333l.286.257a.4.4 0 00.542 0l.315-.283c.145-.125.27-.228.374-.307 1.555-1.171 3.49-1.754 5.378-.855zm-.644 1.355c-1.178-.56-2.506-.3-3.831.699l-.151.12c-.115.096-.258.222-.427.376-.207.19-.553.467-1.038.83a.4.4 0 01-.487-.007 99.836 99.836 0 00-.909-.708l-.13-.11-.158-.143a7.024 7.024 0 00-.426-.36c-1.323-.997-2.652-1.258-3.83-.697-2.032.966-2.972 3.553-2.086 5.685 1.335 2.798 3.822 5.087 7.52 6.863l.259.122.259-.121c3.561-1.711 5.998-3.895 7.34-6.493l.149-.301c.888-2.133.034-4.627-1.867-5.66l-.187-.095z"
                  fill="currentColor"
                  fillRule="evenodd"
                />
              </svg>
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff2b85] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="cart-button"
              onClick={onOpenCart}
              className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all text-sm font-semibold relative focus:outline-none ${
                cartCount > 0
                  ? 'bg-[#ff2b85] text-white shadow-md hover:bg-[#e02075]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              aria-label="View Shopping Cart"
              title={cartCount > 0 ? `${cartCount} items in cart` : "Your cart is empty"}
            >
              <div className="relative">
                {/* Multi-cart shopping bag SVG */}
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-[#ff2b85] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline-block">
                {cartCount > 0 ? `${cartCount} item${cartCount > 1 ? 's' : ''}` : 'Cart'}
              </span>
            </button>
          </div>
        </div>

        {/* Second Row: Location selector bar */}
        <div className="flex items-center justify-center pb-2.5 pt-0.5">
          <button
            id="location-picker-btn"
            onClick={onOpenAddressModal}
            className="group flex items-center gap-2 text-sm text-gray-800 font-medium px-3 py-1.5 rounded-full hover:bg-pink-50 hover:text-[#ff2b85] transition-colors focus:outline-none max-w-full truncate"
          >
            <MapPin className="w-4 h-4 text-[#ff2b85] flex-shrink-0" />
            <span className="truncate max-w-[260px] sm:max-w-[400px]">
              {selectedAddress || 'Select your address'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#ff2b85] transition-colors flex-shrink-0" />
          </button>
        </div>

        {/* Third Row: Service Mode (Delivery / Pick-up / pandamart) + Live Search */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pb-3">
          {/* Service Selector Tabs */}
          <div className="flex items-center bg-gray-100/90 p-1 rounded-full w-full sm:w-auto self-stretch sm:self-auto border border-gray-200/80">
            <button
              id="tab-delivery"
              onClick={() => onFilterChange(prev => ({ ...prev, serviceType: 'delivery' }))}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filterState.serviceType === 'delivery'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Bike className={`w-4 h-4 ${filterState.serviceType === 'delivery' ? 'text-[#ff2b85]' : 'text-gray-500'}`} />
              <span>Delivery</span>
            </button>

            <button
              id="tab-pickup"
              onClick={() => onFilterChange(prev => ({ ...prev, serviceType: 'pickup' }))}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filterState.serviceType === 'pickup'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${filterState.serviceType === 'pickup' ? 'text-[#ff2b85]' : 'text-gray-500'}`} />
              <span>Pick-up</span>
            </button>

            <button
              id="tab-pandamart"
              onClick={() => onFilterChange(prev => ({ ...prev, serviceType: 'pandamart', selectedCuisine: 'pandamart' }))}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filterState.serviceType === 'pandamart'
                  ? 'bg-[#ff2b85] text-white shadow-sm font-bold'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>pandamart</span>
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="relative flex-1 w-full">
            <div
              className={`flex items-center w-full bg-gray-100 rounded-full px-4 py-2 border transition-all ${
                isSearchFocused
                  ? 'bg-white border-[#ff2b85] ring-2 ring-[#ff2b85]/20 shadow-sm'
                  : 'border-transparent hover:bg-gray-100/80'
              }`}
            >
              <Search className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
              <input
                id="search-restaurants-input"
                type="text"
                value={filterState.searchQuery}
                onChange={(e) => onFilterChange(prev => ({ ...prev, searchQuery: e.target.value }))}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search for restaurants, cuisines, or dishes..."
                className="w-full bg-transparent border-none text-sm text-gray-800 placeholder-gray-500 focus:outline-none"
              />
              {filterState.searchQuery && (
                <button
                  onClick={() => onFilterChange(prev => ({ ...prev, searchQuery: '' }))}
                  className="text-xs text-gray-400 hover:text-gray-600 px-1 font-semibold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
