import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, Check, ShoppingBag, Bike, Sparkles, Clock, CheckCircle2, CreditCard, Wallet } from 'lucide-react';
import { CartItem, Order } from '../types';
import { getDiscountedPrice } from '../lib/priceUtils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearCart: () => void;
  selectedAddress: string;
  onPlaceOrder: (order: Order) => void;
  activeOrder: Order | null;
  onCloseActiveOrder: () => void;
  selectedCity?: string;
  onGoToCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onClearCart,
  selectedAddress,
  onPlaceOrder,
  activeOrder,
  onCloseActiveOrder,
  selectedCity = 'Islamabad',
  onGoToCheckout
}) => {
  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<{ code: string; discountAmount: number } | null>(null);
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [riderTip, setRiderTip] = useState<number>(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online'>('online');
  const [emptyCartTimeLeft, setEmptyCartTimeLeft] = useState(30 * 60);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setEmptyCartTimeLeft(prev => (prev > 0 ? prev - 1 : 30 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  // Active Order Live Tracking View
  if (activeOrder) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fade-in">
        <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
          {/* Top Header */}
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-pink-50/50">
            <div>
              <span className="text-[11px] font-bold text-[#ff2b85] uppercase tracking-wider">Live Delivery Status</span>
              <h2 className="text-lg font-black text-gray-900 leading-snug">
                {activeOrder.restaurantName}
              </h2>
            </div>
            <button
              onClick={onCloseActiveOrder}
              className="w-8 h-8 rounded-full bg-white text-gray-700 hover:bg-gray-100 flex items-center justify-center shadow-xs"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tracker Content */}
          <div className="p-5 sm:p-6 space-y-6 flex-1">
            {/* ETA Box */}
            <div className="bg-gradient-to-r from-pink-500 to-[#ff2b85] rounded-2xl p-5 text-white shadow-md text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pink-100 mb-1">
                <Clock className="w-4 h-4" /> Estimated Arrival
              </div>
              <div className="text-3xl font-black mb-1">
                {activeOrder.estimatedDeliveryTime}
              </div>
              <p className="text-xs text-pink-100">
                Delivering to: <span className="font-semibold text-white">{activeOrder.address}</span>
              </p>
            </div>

            {/* Stage Steps */}
            <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-pink-100 before:z-0">
              <div className="relative z-10 flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Order Confirmed</h4>
                  <p className="text-xs text-gray-500">Restaurant has received your order</p>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3.5">
                <div className="w-7 h-7 rounded-full bg-[#ff2b85] text-white flex items-center justify-center flex-shrink-0 animate-pulse shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#ff2b85] text-sm">Kitchen is preparing food</h4>
                  <p className="text-xs text-gray-500">Fresh ingredients being cooked to perfection</p>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3.5 opacity-60">
                <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center flex-shrink-0">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-700 text-sm">Rider heading to destination</h4>
                  <p className="text-xs text-gray-400">Panda rider Muhammad is assigned</p>
                </div>
              </div>

              <div className="relative z-10 flex items-start gap-3.5 opacity-40">
                <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-700 text-sm">Arrived & Delivered</h4>
                  <p className="text-xs text-gray-400">Enjoy your delicious meal!</p>
                </div>
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <h4 className="font-bold text-xs text-gray-700 uppercase tracking-wider mb-2">Order Items</h4>
              <div className="space-y-2 divide-y divide-gray-100 text-xs">
                {activeOrder.items.map(it => (
                  <div key={it.id} className="pt-1.5 flex justify-between">
                    <span className="text-gray-800">
                      <strong className="text-gray-900">{it.quantity}x</strong> {it.menuItem.name}
                    </span>
                    <span className="font-bold text-gray-900">Rs. {it.itemTotal}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 mt-3 pt-2 flex justify-between text-sm font-extrabold text-gray-900">
                <span>Total Paid</span>
                <span className="text-[#ff2b85]">Rs. {activeOrder.total}</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={onCloseActiveOrder}
              className="w-full py-3 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold text-sm shadow transition-colors"
            >
              Done & Return to Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Regular Cart View
  const subtotal = items.reduce((acc, it) => acc + it.itemTotal, 0);
  const discount = appliedVoucher ? appliedVoucher.discountAmount : 0;
  const bankDiscount = paymentMethod === 'online' ? Math.round((subtotal - discount) * 0.4) : 0;
  const deliveryFee = subtotal > 0 ? 0 : 0; // Free for first order promotion
  const total = Math.max(0, subtotal - discount - bankDiscount + deliveryFee + riderTip);

  const handleApplyVoucher = () => {
    setVoucherError(null);
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'HC50' || code === 'WELCOME50' || code === 'DEAL30' || code === 'OPTP30') {
      const disc = Math.round(subtotal * 0.2); // 20% off
      setAppliedVoucher({ code, discountAmount: disc });
      setVoucherInput('');
    } else {
      setVoucherError('Invalid voucher code. Try HC50, OPTP30 or WELCOME50');
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);

    setTimeout(() => {
      const newOrder: Order = {
        id: `FP-${Math.floor(100000 + Math.random() * 900000)}`,
        restaurantName: items[0]?.restaurantName || 'Foodpanda Restaurant',
        items: [...items],
        subtotal,
        deliveryFee,
        discount,
        total,
        status: 'confirmed',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        address: selectedAddress,
        estimatedDeliveryTime: '20 - 30 mins'
      };

      onPlaceOrder(newOrder);
      onClearCart();
      setIsCheckingOut(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                Your Cart
              </h2>
              {items.length > 0 && (
                <p className="text-xs text-gray-500">{items[0]?.restaurantName}</p>
              )}
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        {items.length > 0 ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
            {/* Delivery address banner */}
            <div className="bg-pink-50/70 rounded-xl p-3 border border-pink-100/80 text-xs text-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bike className="w-4 h-4 text-[#ff2b85] flex-shrink-0" />
                <span className="truncate max-w-[240px]">Delivering to <strong>{selectedAddress}</strong></span>
              </div>
            </div>

            {/* Global Discount Banner */}
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse flex-shrink-0" />
              <span>⚡ <strong>Flat 40% Web-wide Discount</strong> applied to all items in your cart!</span>
            </div>

            {/* Items List */}
            <div className="space-y-3 divide-y divide-gray-100">
              {items.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm truncate">
                      {item.menuItem.name}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="line-through text-gray-400">
                        Rs. {item.menuItem.price}
                      </span>
                      <span className="text-[#ff2b85] font-black">
                        Rs. {getDiscountedPrice(item.menuItem.price)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-full flex-shrink-0">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-pink-50 hover:text-[#ff2b85] shadow-xs font-bold text-xs"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-gray-900 w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-pink-50 hover:text-[#ff2b85] shadow-xs font-bold text-xs"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right font-bold text-sm text-gray-900 flex-shrink-0 min-w-[60px]">
                    Rs. {item.itemTotal}
                  </div>
                </div>
              ))}
            </div>

            {/* Voucher code input */}
            <div className="pt-3 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Have a voucher or promo code?
              </label>
              {appliedVoucher ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3 py-2 rounded-xl font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Code <strong>{appliedVoucher.code}</strong> applied (-Rs. {appliedVoucher.discountAmount})</span>
                  </div>
                  <button
                    onClick={() => setAppliedVoucher(null)}
                    className="text-xs text-red-500 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={voucherInput}
                      onChange={(e) => setVoucherInput(e.target.value)}
                      placeholder="e.g. HC50 or OPTP30"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-gray-800 uppercase font-mono tracking-wider focus:outline-none focus:border-[#ff2b85]"
                    />
                  </div>
                  <button
                    onClick={handleApplyVoucher}
                    className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
              {voucherError && (
                <p className="text-[11px] text-red-500 mt-1 font-medium">{voucherError}</p>
              )}
            </div>

            {/* Rider Tip */}
            <div className="pt-3 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Tip your rider (100% goes to rider)
              </label>
              <div className="flex gap-2">
                {[0, 20, 50, 100].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setRiderTip(amt)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      riderTip === amt
                        ? 'bg-[#ff2b85] text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {amt === 0 ? 'None' : `Rs. ${amt}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Summary */}
            <div className="bg-gray-50/80 rounded-2xl p-4 space-y-2 text-xs border border-gray-100">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">Rs. {subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Standard Delivery Fee</span>
                <span className="text-[#ff2b85] font-semibold">FREE (1st Order)</span>
              </div>

              {appliedVoucher && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Voucher Discount ({appliedVoucher.code})</span>
                  <span>- Rs. {appliedVoucher.discountAmount}</span>
                </div>
              )}

              {bankDiscount > 0 && (
                <div className="flex justify-between text-pink-600 font-black animate-pulse">
                  <span className="flex items-center gap-1"><span className="text-sm">💳</span> Online Payment Discount (40%)</span>
                  <span>- Rs. {bankDiscount}</span>
                </div>
              )}

              {riderTip > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Rider Tip</span>
                  <span className="font-semibold text-gray-900">Rs. {riderTip}</span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-2.5 flex justify-between text-sm font-black text-gray-900">
                <span>Total (incl. GST)</span>
                <span className="text-base text-[#ff2b85]">Rs. {total}</span>
              </div>
            </div>

            {/* Payment Method Toggle */}
            <div className="pt-3 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-2">
                Payment Method
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`flex-1 p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-[#ff2b85] bg-pink-50 text-[#ff2b85] shadow-sm'
                      : 'border-gray-200 bg-white text-gray-500'
                  }`}
                >
                  <Wallet className="w-5 h-5" />
                  <span className="text-[10px] font-bold">Cash on Delivery</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('online')}
                  className={`flex-1 p-3 rounded-xl border flex flex-col items-center gap-1 transition-all relative ${
                    paymentMethod === 'online'
                      ? 'border-[#ff2b85] bg-pink-50 text-[#ff2b85] shadow-sm'
                      : 'border-gray-200 bg-white text-gray-500'
                  }`}
                >
                  <span className="text-xl">💳</span>
                  <span className="text-[10px] font-bold">Online Payment</span>
                  <span className="absolute -top-2 -right-1 bg-pink-600 text-white text-[9px] px-1.5 py-0.5 rounded font-black shadow-sm">SAVE 40%</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty Cart */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center overflow-y-auto">
            {/* Limited Time Offer Banner with 30 min countdown & 40% discount animation */}
            <div className="w-full bg-gradient-to-r from-pink-500 via-[#ff2b85] to-rose-600 rounded-2xl p-4 text-white shadow-lg mb-6 relative overflow-hidden animate-pulse">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-black/20 py-1 px-3 rounded-full w-fit mx-auto mb-2">
                <Clock className="w-3 h-3 animate-spin" /> Limited Time Offer
              </div>
              <div className="text-2xl font-black mb-1 tracking-tight flex items-center justify-center gap-2">
                <span>40% OFF</span>
                <span className="text-xs bg-white text-[#ff2b85] px-2 py-0.5 rounded-full font-extrabold uppercase animate-bounce">Web-wide</span>
              </div>
              <p className="text-[11px] text-pink-100 font-medium mb-3">
                Order within the next 30 minutes to claim your exclusive discount!
              </p>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl py-2 px-4 border border-white/20 flex items-center justify-center gap-2">
                <span className="text-xs font-bold text-pink-100">Expires in:</span>
                <span className="text-lg font-black font-mono tracking-wider">{formatTimer(emptyCartTimeLeft)}</span>
              </div>
            </div>

            <div className="w-20 h-20 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center mb-4 shadow-inner">
              <ShoppingBag className="w-10 h-10 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Your cart is empty
            </h3>
            <p className="text-xs text-gray-500 max-w-xs mb-6 leading-relaxed">
              Explore {selectedCity}'s best cuisines, homechefs, and bakeries to add delicious meals to your bag.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-[#ff2b85] text-white text-xs font-extrabold shadow-md hover:shadow-lg hover:bg-[#e02075] transition-all transform active:scale-95"
            >
              Start browsing deals
            </button>
          </div>
        )}

        {/* Checkout Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={() => {
                if (onGoToCheckout) {
                  onGoToCheckout();
                } else {
                  handleCheckout();
                }
              }}
              className="w-full py-3.5 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 focus:outline-none"
            >
              <span>Review & Checkout • Rs. {subtotal}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
