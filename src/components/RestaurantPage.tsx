import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  MapPin, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Check, 
  Heart, 
  Sparkles, 
  Percent, 
  Share2, 
  Info, 
  ShoppingBag, 
  ChevronRight,
  Flame,
  ShieldCheck,
  X,
  Bike
} from 'lucide-react';
import { Restaurant, MenuItem, CartItem } from '../types';
import { PizzaMaxLogo } from './PizzaMaxLogo';
import { McDonaldsLogo } from './McDonaldsLogo';
import { BroadwayPizzaLogo } from './BroadwayPizzaLogo';
import { KFCLogo } from './KFCLogo';
import { KababjeesLogo } from './KababjeesLogo';
import { OPTPLogo } from './OPTPLogo';
import { HardeesLogo } from './HardeesLogo';
import { TimmysLogo } from './TimmysLogo';
import { getRestaurantAddress } from '../data/foodpandaData';
import { getDiscountedPrice } from '../lib/priceUtils';

interface RestaurantPageProps {
  restaurant: Restaurant;
  onBack: () => void;
  cartItems: CartItem[];
  onAddToCart: (restaurant: Restaurant, item: MenuItem, quantity?: number) => void;
  onUpdateCartQuantity: (cartItemId: string, delta: number) => void;
  onClearCart: () => void;
  onOpenCart: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  selectedAddress: string;
  selectedCity?: string;
}

export const RestaurantPage: React.FC<RestaurantPageProps> = ({
  restaurant,
  onBack,
  cartItems,
  onAddToCart,
  onUpdateCartQuantity,
  onClearCart,
  onOpenCart,
  isFavorite,
  onToggleFavorite,
  selectedAddress,
  selectedCity = 'Islamabad'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [voucherCode, setVoucherCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [voucherSuccess, setVoucherSuccess] = useState<string | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [bannerImg, setBannerImg] = useState<string>(restaurant.image);
  const [bannerToast, setBannerToast] = useState<string | null>(null);

  // Scroll to top on restaurant change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [restaurant.id]);

  const menu = useMemo(() => restaurant.menu || [], [restaurant]);
  
  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(menu.map(m => m.category)));
    return ['All', ...uniqueCats];
  }, [menu]);

  const filteredMenu = useMemo(() => {
    return menu.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = !searchQuery.trim() || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menu, selectedCategory, searchQuery]);

  // Group items by category when showing "All"
  const groupedMenu = useMemo<Record<string, MenuItem[]>>(() => {
    if (selectedCategory !== 'All' || searchQuery.trim()) {
      return { [selectedCategory === 'All' ? 'Search Results' : selectedCategory]: filteredMenu };
    }
    const groups: Record<string, MenuItem[]> = {};
    for (const item of menu) {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    }
    return groups;
  }, [menu, selectedCategory, searchQuery, filteredMenu]);

  // Current restaurant cart items
  const currentRestaurantCart = cartItems.filter(item => item.restaurantId === restaurant.id);
  const subtotal = currentRestaurantCart.reduce((acc, item) => acc + item.itemTotal, 0);
  const deliveryFee = subtotal > 0 ? (restaurant.deliveryFee || 0) : 0;
  const platformFee = subtotal > 0 ? 10 : 0;
  const discountAmount = Math.round((subtotal * appliedDiscount) / 100);
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee + platformFee);

  const handleQuickAdd = (item: MenuItem) => {
    onAddToCart(restaurant, item, 1);
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1200);
  };

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError(null);
    setVoucherSuccess(null);
    const code = voucherCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'MAXBOGO' || code === 'FOODPANDA' || code === 'FEAST30' || code === 'OPTP30') {
      setAppliedDiscount(20);
      setVoucherSuccess('20% discount voucher applied!');
    } else if (code === 'WELCOME50' || code === 'HC50') {
      setAppliedDiscount(15);
      setVoucherSuccess('15% off voucher applied!');
    } else {
      setVoucherError('Invalid voucher code. Try MAXBOGO or FEAST30');
    }
  };

  const isPizzaMax = restaurant.id === 's4lc' || restaurant.name.toLowerCase().includes('pizza max');
  const isMcDonalds = restaurant.id === 'vflw' || restaurant.name.toLowerCase().includes('mcdonald');
  const isBroadway = restaurant.id === 's3mm' || restaurant.name.toLowerCase().includes('broadway');
  const isKfc = restaurant.id === 's6to' || restaurant.name.toLowerCase().includes('kfc');
  const isKababjees = restaurant.id === 'dtja' || restaurant.name.toLowerCase().includes('kababjees');
  const isOptp = restaurant.id === 'v7hv' || restaurant.name.toLowerCase().includes('optp');
  const isHardees = restaurant.id === 's8sp' || restaurant.name.toLowerCase().includes('hardee');
  const isTimmys = restaurant.id === 'timmys-1' || restaurant.name.toLowerCase().includes('timmy');

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-gray-900 pb-24">
      
      {/* Top Header Breadcrumb & Back Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 overflow-x-auto no-scrollbar">
            <button 
              onClick={onBack}
              className="flex items-center gap-1.5 font-bold text-gray-800 hover:text-[#ff2b85] px-2.5 py-1 rounded-lg hover:bg-pink-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to restaurants</span>
            </button>
            <span className="text-gray-300">/</span>
            <span className="hover:text-gray-700 cursor-pointer" onClick={onBack}>{selectedCity}</span>
            <span className="text-gray-300">/</span>
            <span className="hover:text-gray-700">{restaurant.cuisines?.[0] || 'Food'}</span>
            <span className="text-gray-300">/</span>
            <span className="font-bold text-gray-900 truncate max-w-[150px] sm:max-w-[250px]">{restaurant.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => onToggleFavorite(restaurant.id, e)}
              className={`p-2 rounded-full border transition-all ${
                isFavorite 
                  ? 'bg-rose-50 border-rose-200 text-[#ff2b85]' 
                  : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: restaurant.name, url: window.location.href }).catch(() => {});
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Restaurant link copied to clipboard!');
                }
              }}
              className="p-2 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-colors"
              title="Share restaurant"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Restaurant Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        
        {/* Restaurant Hero Banner Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xs border border-gray-100 mb-6">
          <div className="relative h-48 sm:h-64 lg:h-72 w-full bg-gray-900 overflow-hidden">
            <img
              src={bannerImg}
              alt={restaurant.name}
              className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

            {bannerToast && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full font-bold z-30 shadow-lg animate-fade-in">
                {bannerToast}
              </div>
            )}

            {/* Top Badges overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {restaurant.isSuperRestaurant && (
                  <span className="bg-amber-500 text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" /> Super Restaurant
                  </span>
                )}
                {restaurant.isHomechef && (
                  <span className="bg-[#ff2b85] text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                    Homechef
                  </span>
                )}
                {restaurant.dealTag && (
                  <span className="bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Percent className="w-3.5 h-3.5" /> {restaurant.dealTag}
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Header details on hero */}
            <div className="absolute bottom-4 left-4 right-4 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex items-center gap-4">
                {/* Logo badge */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white p-1 shadow-xl flex-shrink-0 border-2 border-white">
                  {isPizzaMax ? (
                    <PizzaMaxLogo className="w-full h-full rounded-xl" />
                  ) : isMcDonalds ? (
                    <McDonaldsLogo className="w-full h-full rounded-xl" />
                  ) : isBroadway ? (
                    <BroadwayPizzaLogo className="w-full h-full rounded-xl" />
                  ) : isKfc ? (
                    <KFCLogo className="w-full h-full rounded-xl" />
                  ) : isKababjees ? (
                    <KababjeesLogo className="w-full h-full rounded-xl" />
                  ) : isOptp ? (
                    <OPTPLogo className="w-full h-full rounded-xl" />
                  ) : isHardees ? (
                    <HardeesLogo className="w-full h-full rounded-xl" />
                  ) : isTimmys ? (
                    <TimmysLogo className="w-full h-full rounded-xl" />
                  ) : restaurant.logo ? (
                    <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                  ) : (
                    <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      {(restaurant.cuisines || []).join(' • ')}
                    </span>
                    {restaurant.inStorePrice && (
                      <span className="bg-emerald-500/90 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        In-store prices
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight drop-shadow-md">
                    {restaurant.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-200 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-pink-400" />
                    <span>{getRestaurantAddress(restaurant.address, selectedCity)}</span>
                  </p>
                </div>
              </div>

              {/* Quick Info Trigger */}
              <button
                onClick={() => setShowInfoModal(true)}
                className="self-start sm:self-end text-xs font-bold text-white bg-white/20 hover:bg-white/30 backdrop-blur-md px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors border border-white/20"
              >
                <Info className="w-4 h-4" />
                <span>Restaurant Info</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Ribbon */}
          <div className="px-5 py-3.5 bg-white flex items-center justify-between flex-wrap gap-4 text-xs sm:text-sm border-t border-gray-100">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-current text-amber-400" />
                <span className="font-extrabold text-gray-900">{restaurant.rating}</span>
                <span className="text-gray-400">({restaurant.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600">
                <Clock className="w-4 h-4 text-[#ff2b85]" />
                <span className="font-bold text-gray-900">{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600">
                <Bike className="w-4 h-4 text-emerald-600" />
                <span>Delivery: </span>
                {restaurant.deliveryFee === 0 ? (
                  <span className="font-extrabold text-emerald-600">Free</span>
                ) : (
                  <span className="font-extrabold text-gray-900">Rs. {restaurant.deliveryFee}</span>
                )}
              </div>
              <div className="text-gray-500 hidden md:block">
                Min. order: <span className="font-bold text-gray-800">Rs. 249</span>
              </div>
            </div>

            {restaurant.dealTag && (
              <div className="bg-pink-50 text-[#ff2b85] text-xs font-black px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-pink-100">
                <Percent className="w-3.5 h-3.5" />
                <span>Deal: {restaurant.dealTag}</span>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Filter & Category Navigation Bar */}
        <div className="sticky top-[108px] z-20 bg-white/95 backdrop-blur-md rounded-2xl shadow-xs border border-gray-200 p-2.5 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Categories Horizontal Carousel */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {categories.map(cat => {
              const count = cat === 'All' ? menu.length : menu.filter(m => m.category === cat).length;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#ff2b85] text-white shadow-sm ring-2 ring-pink-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  {cat.toLowerCase().includes('popular') && <Flame className="w-3.5 h-3.5 text-amber-300" />}
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/25 text-white' : 'bg-white text-gray-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search inside menu */}
          <div className="relative min-w-[220px] md:w-64 flex-shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes in menu..."
              className="w-full bg-gray-50 pl-9 pr-8 py-2 text-xs rounded-full border border-gray-200 focus:outline-none focus:bg-white focus:border-[#ff2b85] focus:ring-1 focus:ring-[#ff2b85] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Main Content: Menu Dishes (Left) + Sticky Cart Column (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Menu Items by Category (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {filteredMenu.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-xs">
                <div className="w-16 h-16 bg-pink-50 text-[#ff2b85] rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-900">No dishes match your search</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                  Try searching for another dish keyword like pizza, pasta, burger, drinks, or reset the category filter.
                </p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="mt-4 px-5 py-2 bg-[#ff2b85] text-white text-xs font-bold rounded-full hover:bg-[#e02075] transition-colors shadow-sm"
                >
                  Reset Menu Filter
                </button>
              </div>
            ) : (
              (Object.entries(groupedMenu) as [string, MenuItem[]][]).map(([categoryName, items]) => {
                if (!items || items.length === 0) return null;
                return (
                  <section key={categoryName} id={`category-${categoryName}`} className="space-y-4">
                    {/* Category Title Heading */}
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                      <div className="flex items-center gap-2">
                        {categoryName.toLowerCase().includes('popular') && (
                          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                            <Flame className="w-4 h-4" />
                          </div>
                        )}
                        <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
                          {categoryName}
                        </h2>
                      </div>
                      <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    {/* Dish Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {items.map(item => {
                        const inCartItem = currentRestaurantCart.find(ci => ci.menuItem.id === item.id);
                        return (
                          <div
                            key={item.id}
                            className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-pink-300 hover:shadow-md transition-all duration-200 flex items-stretch justify-between gap-3 group relative"
                          >
                            {/* Dish Info Details */}
                            <div className="flex-1 flex flex-col justify-between min-w-0">
                              <div>
                                <div className="flex items-center gap-1.5 flex-wrap mb-1">
                                  <h3 className="font-extrabold text-gray-900 text-sm group-hover:text-[#ff2b85] transition-colors leading-snug">
                                    {item.name}
                                  </h3>
                                  {item.popular && (
                                    <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-1.5 py-0.5 rounded">
                                      Popular
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
                                  {item.description}
                                </p>
                              </div>

                              {/* Price & Action Button */}
                              <div className="flex items-center justify-between pt-1 border-t border-gray-50">
                                <div className="flex items-baseline gap-1.5">
                                  <span className="font-black text-gray-900 text-sm sm:text-base">
                                    Rs. {getDiscountedPrice(item.price)}
                                  </span>
                                  <span className="text-xs line-through text-gray-400 font-medium">
                                    Rs. {item.price}
                                  </span>
                                  <span className="text-[10px] bg-pink-100 text-[#ff2b85] px-1 py-0.5 rounded font-black">
                                    40% OFF
                                  </span>
                                </div>

                                {/* Cart quantity / Add button */}
                                {inCartItem ? (
                                  <div className="flex items-center gap-1.5 bg-pink-50 border border-pink-200 rounded-full p-0.5 shadow-xs">
                                    <button
                                      onClick={() => onUpdateCartQuantity(inCartItem.id, -1)}
                                      className="w-7 h-7 rounded-full bg-white hover:bg-pink-100 text-[#ff2b85] flex items-center justify-center transition-colors shadow-xs"
                                      title="Decrease quantity"
                                    >
                                      {inCartItem.quantity === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                                    </button>
                                    <span className="text-xs font-black text-[#ff2b85] px-1 min-w-[16px] text-center">
                                      {inCartItem.quantity}
                                    </span>
                                    <button
                                      onClick={() => onUpdateCartQuantity(inCartItem.id, 1)}
                                      className="w-7 h-7 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white flex items-center justify-center transition-colors shadow-xs"
                                      title="Increase quantity"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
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
                                )}
                              </div>
                            </div>

                            {/* Dish Thumbnail photo */}
                            {item.image && (
                              <div 
                                onClick={() => {
                                  setBannerImg(item.image!);
                                  setBannerToast(`Banner updated to "${item.name}"`);
                                  setTimeout(() => setBannerToast(null), 2500);
                                }}
                                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100 relative border border-gray-100 cursor-pointer group/img"
                                title="Click to set as banner image"
                              >
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center p-1 text-center">
                                  <span className="text-[9px] text-white font-extrabold uppercase tracking-wider bg-[#ff2b85] px-1.5 py-0.5 rounded shadow">Set Banner</span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </div>

          {/* Right Column: Sticky Real-time Desktop Cart (4 cols) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-[108px]">
            <div className="bg-white rounded-3xl shadow-xs border border-gray-200 overflow-hidden flex flex-col">
              
              {/* Cart Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center font-black text-xs">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-sm">Your Order</h3>
                    <p className="text-[11px] text-gray-500 truncate max-w-[170px]">{restaurant.name}</p>
                  </div>
                </div>

                {currentRestaurantCart.length > 0 && (
                  <button
                    onClick={onClearCart}
                    className="text-[11px] font-bold text-gray-400 hover:text-rose-600 transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Cart Body */}
              <div className="p-4 flex flex-col max-h-[calc(100vh-320px)] overflow-y-auto">
                {currentRestaurantCart.length === 0 ? (
                  <div className="py-10 text-center text-gray-400 space-y-2">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto text-gray-400">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-extrabold text-gray-800">Your cart is empty</p>
                    <p className="text-xs text-gray-400 max-w-[200px] mx-auto">
                      Explore the delicious menu items on the left to start building your order.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 divide-y divide-gray-100">
                    {currentRestaurantCart.map(cartItem => (
                      <div key={cartItem.id} className="pt-3 first:pt-0 flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-900 truncate">
                            {cartItem.menuItem.name}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            <span className="line-through text-gray-400 mr-1">Rs. {cartItem.menuItem.price}</span>
                            <span className="text-[#ff2b85] font-bold">Rs. {getDiscountedPrice(cartItem.menuItem.price)}</span> × {cartItem.quantity}
                          </p>
                        </div>

                        {/* Item Stepper */}
                        <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full p-0.5">
                          <button
                            onClick={() => onUpdateCartQuantity(cartItem.id, -1)}
                            className="w-6 h-6 rounded-full bg-white hover:bg-pink-50 text-gray-700 hover:text-[#ff2b85] flex items-center justify-center transition-colors shadow-xs"
                          >
                            {cartItem.quantity === 1 ? <Trash2 className="w-3 h-3 text-rose-500" /> : <Minus className="w-3 h-3" />}
                          </button>
                          <span className="text-xs font-black text-gray-900 px-1 min-w-[14px] text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateCartQuantity(cartItem.id, 1)}
                            className="w-6 h-6 rounded-full bg-[#ff2b85] text-white flex items-center justify-center transition-colors shadow-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-black text-gray-900 min-w-[55px] text-right">
                          Rs. {cartItem.itemTotal}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Voucher code field */}
                {currentRestaurantCart.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <form onSubmit={handleApplyVoucher} className="flex gap-1.5">
                      <input
                        type="text"
                        value={voucherCode}
                        onChange={(e) => setVoucherCode(e.target.value)}
                        placeholder="Voucher code (e.g. MAXBOGO)"
                        className="flex-1 bg-gray-50 px-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-[#ff2b85]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                    {voucherError && <p className="text-[10px] text-rose-600 mt-1 font-medium">{voucherError}</p>}
                    {voucherSuccess && <p className="text-[10px] text-emerald-600 mt-1 font-bold">{voucherSuccess}</p>}
                  </div>
                )}

                {/* Price Breakdown */}
                {currentRestaurantCart.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-gray-900">Rs. {subtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 font-bold">
                        <span>Discount ({appliedDiscount}%)</span>
                        <span>- Rs. {discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-600">
                      <span>Standard Delivery</span>
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-bold">Free</span>
                      ) : (
                        <span className="font-bold text-gray-900">Rs. {deliveryFee}</span>
                      )}
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Platform Fee</span>
                      <span className="font-bold text-gray-900">Rs. {platformFee}</span>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex justify-between items-baseline text-sm font-black text-gray-900">
                      <span>Total (incl. VAT)</span>
                      <span className="text-base text-[#ff2b85]">Rs. {grandTotal}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Checkout Action Button */}
              {currentRestaurantCart.length > 0 && (
                <div className="p-4 border-t border-gray-100 bg-gray-50/80">
                  <button
                    onClick={onOpenCart}
                    className="w-full bg-[#ff2b85] hover:bg-[#e02075] text-white py-3.5 px-4 rounded-2xl font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-between"
                  >
                    <span>Proceed to Checkout</span>
                    <span>Rs. {grandTotal}</span>
                  </button>
                  <p className="text-[10px] text-gray-400 text-center mt-2 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>Foodpanda 100% On-time guarantee</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Mobile Cart Bar */}
      {currentRestaurantCart.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 lg:hidden z-40 animate-fade-in">
          <button
            onClick={onOpenCart}
            className="w-full bg-[#ff2b85] hover:bg-[#e02075] text-white py-3.5 px-5 rounded-full font-black text-sm shadow-xl flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-white text-[#ff2b85] text-xs font-black flex items-center justify-center">
                {currentRestaurantCart.reduce((a, b) => a + b.quantity, 0)}
              </span>
              <span>View Cart • {restaurant.name}</span>
            </div>
            <span>Rs. {grandTotal}</span>
          </button>
        </div>
      )}

      {/* Restaurant Info & Timings Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-gray-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-lg text-gray-900">About {restaurant.name}</h3>
              <button onClick={() => setShowInfoModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs text-gray-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ff2b85] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800">Address:</p>
                  <p>{getRestaurantAddress(restaurant.address, selectedCity)}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#ff2b85] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800">Opening Hours:</p>
                  <p>Monday - Sunday: 11:00 AM - 03:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Bike className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800">Delivering to:</p>
                  <p>{selectedAddress}</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowInfoModal(false)}
              className="w-full bg-[#ff2b85] text-white font-bold py-2.5 rounded-xl text-xs"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
