import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PromoBanner } from './components/PromoBanner';
import { CuisineSwimlane } from './components/CuisineSwimlane';
import { DailyDealsSwimlane } from './components/DailyDealsSwimlane';
import { HomechefsSwimlane } from './components/HomechefsSwimlane';
import { AppDownloadBanner } from './components/AppDownloadBanner';
import { RestaurantGrid } from './components/RestaurantGrid';
import { RestaurantPage } from './components/RestaurantPage';
import { CartDrawer } from './components/CartDrawer';
import { FavoritesModal } from './components/FavoritesModal';
import { AddressModal } from './components/AddressModal';
import { AuthModal } from './components/AuthModal';
import { CityBottomInfo } from './components/CityBottomInfo';
import { Footer } from './components/Footer';
import { CUISINES_DATA, HOMECHEFS_DATA, ALL_RESTAURANTS_DATA } from './data/foodpandaData';
import { Restaurant, MenuItem, CartItem, Order, FilterState } from './types';
import { BankOfferBanner } from './components/BankOfferBanner';
import { TopDealsSwimlane } from './components/TopDealsSwimlane';
import { getDiscountedPrice } from './lib/priceUtils';
import { CheckoutView } from './components/CheckoutView';
import { AdminPage } from './components/AdminPage';

export default function App() {
  // Global Filter State
  const [filterState, setFilterState] = useState<FilterState>({
    searchQuery: '',
    selectedCuisine: null,
    priceRange: null,
    minRating: null,
    superRestaurantOnly: false,
    dealsOnly: false,
    freeDeliveryOnly: false,
    maxDeliveryTime: null,
    sortBy: 'popular',
    serviceType: 'delivery'
  });

  // User and Address state
  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return localStorage.getItem('foodpanda_selected_city') || 'Islamabad';
  });
  const [selectedAddress, setSelectedAddress] = useState<string>(() => {
    return localStorage.getItem('foodpanda_selected_address') || 'H-83, Street 12, Phase 2';
  });
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Favorites & Cart
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['s4lc', 'w1e0', 'v6gt', 'txpe', 'crsk']));
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('foodpanda_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Sync cart items to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodpanda_cart_items', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  // Lock reload: disable pull-to-refresh sliding gestures, F5/Ctrl+R shortcuts, and reload prompts
  useEffect(() => {
    let touchStartY = 0;
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches || e.touches.length === 0) return;
      const touchY = e.touches[0].clientY;
      const touchX = e.touches[0].clientX;
      const deltaY = touchY - touchStartY;
      const deltaX = touchX - touchStartX;

      // Lock pull-down to refresh when scrolled at top of the page
      if (window.scrollY <= 0 && deltaY > 0) {
        if (e.cancelable) {
          e.preventDefault();
        }
      }

      // Lock screen slide gestures near edges
      if ((touchStartX < 25 || touchStartX > window.innerWidth - 25) && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (e.cancelable) {
          e.preventDefault();
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Lock F5 reload key
      if (e.key === 'F5' || e.keyCode === 116) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
      // Lock Ctrl+R / Cmd+R / Ctrl+Shift+R reload
      if ((e.ctrlKey || e.metaKey) && (e.key === 'r' || e.key === 'R' || e.keyCode === 82)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
      return '';
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Page Navigation State ('home' | 'restaurant' | 'checkout' | 'admin')
  const [currentPage, setCurrentPage] = useState<'home' | 'restaurant' | 'checkout' | 'admin'>('home');
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);

  // Auto popup on start if city/address not chosen
  useEffect(() => {
    const hasChosen = localStorage.getItem('foodpanda_chosen_address');
    if (!hasChosen) {
      setIsAddressModalOpen(true);
    }
  }, []);

  // Active Modals & Drawers
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Combine restaurants list for fast lookup
  const allAvailableRestaurants = [...HOMECHEFS_DATA, ...ALL_RESTAURANTS_DATA];

  // Handle browser URL path and hash for routing
  useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      if (path === '/admin' || hash === '#admin') {
        setCurrentPage('admin');
      } else if (path === '/checkout' || hash === '#checkout') {
        setCurrentPage('checkout');
      } else if (path.startsWith('/restaurant/') || hash.startsWith('#restaurant-')) {
        const id = path.startsWith('/restaurant/')
          ? path.replace('/restaurant/', '')
          : hash.replace('#restaurant-', '');
        const found = allAvailableRestaurants.find(r => r.id === id || r.slug === id);
        if (found) {
          setActiveRestaurant(found);
          setCurrentPage('restaurant');
        }
      } else if (path === '/' || path === '' || hash === '' || hash === '#') {
        setCurrentPage('home');
        setActiveRestaurant(null);
      }
    };

    handleRouteChange();
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Navigate to restaurant page
  const handleOpenRestaurantPage = (restaurant: Restaurant) => {
    setActiveRestaurant(restaurant);
    setCurrentPage('restaurant');
    window.history.pushState({}, '', `/restaurant/${restaurant.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Back to home page
  const handleBackToHome = () => {
    setCurrentPage('home');
    setActiveRestaurant(null);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle favorite
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Removed from favorites');
      } else {
        next.add(id);
        showToast('Added to your favorites ❤️');
      }
      return next;
    });
  };

  // Add to cart
  const handleAddToCart = (
    restaurant: Restaurant,
    item: MenuItem,
    quantity: number = 1,
    options?: { [key: string]: string }
  ) => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'AddToCart', {
        content_name: item.name,
        content_ids: [item.id],
        content_type: 'product',
        value: getDiscountedPrice(item.price) * quantity,
        currency: 'PKR'
      });
    }

    setCartItems(prev => {
      // Check if from another restaurant
      if (prev.length > 0 && prev[0].restaurantId !== restaurant.id) {
        showToast(`Cart switched to ${restaurant.name}`);
        return [{
          id: `${restaurant.id}-${item.id}-${Date.now()}`,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          menuItem: item,
          quantity,
          selectedOptions: options,
          itemTotal: getDiscountedPrice(item.price) * quantity
        }];
      }

      const existingIndex = prev.findIndex(p => p.menuItem.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          itemTotal: getDiscountedPrice(item.price) * newQty
        };
        showToast(`Added ${quantity}x ${item.name} to cart`);
        return updated;
      }

      showToast(`Added ${item.name} to cart`);
      return [
        ...prev,
        {
          id: `${restaurant.id}-${item.id}-${Date.now()}`,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          menuItem: item,
          quantity,
          selectedOptions: options,
          itemTotal: getDiscountedPrice(item.price) * quantity
        }
      ];
    });
  };

  // Update Cart Quantity
  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0
              ? { ...item, quantity: newQty, itemTotal: getDiscountedPrice(item.menuItem.price) * newQty }
              : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const totalCartCount = cartItems.reduce((acc, it) => acc + it.quantity, 0);

  if (currentPage === 'admin') {
    return (
      <AdminPage 
        onBack={() => {
          window.history.pushState({}, '', '/');
          window.dispatchEvent(new PopStateEvent('popstate'));
          setCurrentPage('home');
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans flex flex-col selection:bg-pink-100 selection:text-[#ff2b85]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-gray-900 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-gray-800 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-[#ff2b85]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Header (Hidden on Checkout page) */}
      {currentPage !== 'checkout' && (
        <Header
          filterState={filterState}
          onFilterChange={setFilterState}
          selectedAddress={
            selectedAddress.toLowerCase().endsWith(selectedCity.toLowerCase())
              ? selectedAddress
              : `${selectedAddress}, ${selectedCity}`
          }
          onOpenAddressModal={() => setIsAddressModalOpen(true)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onOpenFavorites={() => setIsFavoritesModalOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={totalCartCount}
          favoritesCount={favorites.size}
          user={user}
          onLogoClick={handleBackToHome}
        />
      )}

      {/* Page Routing Switch */}
      {currentPage === 'checkout' ? (
        <CheckoutView
          cartItems={cartItems}
          selectedAddress={selectedAddress}
          selectedCity={selectedCity}
          onBack={() => {
            if (activeRestaurant) {
              setCurrentPage('restaurant');
            } else {
              setCurrentPage('home');
            }
          }}
          onClearCart={() => setCartItems([])}
          onPlaceOrder={(order) => {
            setActiveOrder(order);
          }}
          onOpenAddressModal={() => setIsAddressModalOpen(true)}
        />
      ) : currentPage === 'restaurant' && activeRestaurant ? (
        // Dedicated Full Page Restaurant Menu View
        <RestaurantPage
          key={activeRestaurant.id}
          restaurant={activeRestaurant}
          onBack={handleBackToHome}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onUpdateCartQuantity={handleUpdateCartQuantity}
          onClearCart={() => setCartItems([])}
          onOpenCart={() => setIsCartOpen(true)}
          isFavorite={favorites.has(activeRestaurant.id)}
          onToggleFavorite={handleToggleFavorite}
          selectedAddress={selectedAddress}
          selectedCity={selectedCity}
        />
      ) : (
        // Home View
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-2">
          {/* Top Deals Section (Now 3-column grid with small 1x1 images and add to cart buttons) */}
          <TopDealsSwimlane 
            onSelectRestaurant={handleOpenRestaurantPage} 
            onAddToCart={handleAddToCart}
          />

          {/* Cuisines for you Swimlane */}
          <CuisineSwimlane
            cuisines={CUISINES_DATA}
            selectedCuisine={filterState.selectedCuisine}
            onSelectCuisine={(cuisine) =>
              setFilterState(prev => ({
                ...prev,
                selectedCuisine: cuisine
              }))
            }
          />

          {/* Your daily deals Swimlane */}
          <DailyDealsSwimlane
            onSelectDeal={(code) => {
              showToast(`Voucher code ${code} copied & applied!`);
              setIsCartOpen(true);
            }}
          />

          {/* Homechefs - flat 15% off Swimlane */}
          {!filterState.searchQuery && !filterState.selectedCuisine && (
            <HomechefsSwimlane
              restaurants={HOMECHEFS_DATA}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectRestaurant={handleOpenRestaurantPage}
            />
          )}

          {/* All restaurants Grid (Includes Pizza Max, Domino's, etc.) */}
          <RestaurantGrid
            restaurants={ALL_RESTAURANTS_DATA}
            filterState={filterState}
            onFilterChange={setFilterState}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectRestaurant={handleOpenRestaurantPage}
            cityName={selectedCity}
            userName={user?.name}
          />

          {/* Bottom City Information Article & FAQ */}
          <CityBottomInfo cityName={selectedCity} />
        </main>
      )}

      {/* Floating Cart Pill on Mobile (Home Page) */}
      {currentPage === 'home' && totalCartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 sm:hidden z-30 animate-fade-in">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-[#ff2b85] hover:bg-[#e02075] text-white py-3.5 px-5 rounded-full font-extrabold text-sm shadow-xl flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white text-[#ff2b85] text-xs font-black flex items-center justify-center">
                {totalCartCount}
              </span>
              <span>View Your Cart</span>
            </div>
            <span>
              Rs. {Math.round(cartItems.reduce((acc, it) => acc + it.itemTotal, 0))}
            </span>
          </button>
        </div>
      )}

      {/* Global Footer */}
      <Footer />

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={() => setCartItems([])}
        selectedAddress={selectedAddress}
        onPlaceOrder={(order) => {
          setActiveOrder(order);
          showToast('🎉 Order placed successfully!');
        }}
        activeOrder={activeOrder}
        onCloseActiveOrder={() => {
          setActiveOrder(null);
          setIsCartOpen(false);
        }}
        selectedCity={selectedCity}
        onGoToCheckout={() => {
          if (typeof window !== 'undefined' && window.fbq) {
            const total = cartItems.reduce((acc, it) => acc + it.itemTotal, 0);
            window.fbq('track', 'InitiateCheckout', {
              value: total,
              currency: 'PKR',
              num_items: cartItems.reduce((acc, it) => acc + it.quantity, 0)
            });
          }
          setIsCartOpen(false);
          setActiveOrder(null);
          window.history.pushState({}, '', '/checkout');
          window.dispatchEvent(new PopStateEvent('popstate'));
          setCurrentPage('checkout');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
      />

      {/* Favorites Modal */}
      <FavoritesModal
        isOpen={isFavoritesModalOpen}
        onClose={() => setIsFavoritesModalOpen(false)}
        favorites={favorites}
        allRestaurants={allAvailableRestaurants}
        onToggleFavorite={handleToggleFavorite}
        onSelectRestaurant={(restaurant) => {
          setIsFavoritesModalOpen(false);
          handleOpenRestaurantPage(restaurant);
        }}
      />

      {/* Address Selection Modal */}
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        currentAddress={selectedAddress}
        currentCity={selectedCity}
        onSelectAddress={(city, addr) => {
          setSelectedCity(city);
          setSelectedAddress(addr);
          localStorage.setItem('foodpanda_selected_city', city);
          localStorage.setItem('foodpanda_selected_address', addr);
          localStorage.setItem('foodpanda_chosen_address', 'true');
          showToast(`Location set to ${addr}, ${city}`);
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          showToast(`Welcome back, ${loggedInUser.name}!`);
        }}
        onLogout={() => {
          setUser(null);
          showToast('Logged out');
        }}
      />
    </div>
  );
}
