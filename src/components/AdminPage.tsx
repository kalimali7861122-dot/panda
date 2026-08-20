import React, { useEffect, useState, useRef, useCallback } from 'react';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  limit, 
  startAfter, 
  QueryDocumentSnapshot,
  DocumentData
} from 'firebase/firestore';
import { 
  User, 
  CreditCard, 
  Trash2, 
  KeyRound, 
  Smartphone, 
  CheckCircle2, 
  MessageSquare, 
  ChevronLeft, 
  ChevronRight, 
  Landmark, 
  CircleX,
  X,
  Plus,
  Lock
} from 'lucide-react';
import { BIN_DATABASE } from '../lib/bin-data';

const PAGE_SIZE = 9;

type UserInfo = {
  name: string;
  email: string;
  phone: string;
  country: string;
};

type PaymentInfo = {
    paymentMethod: 'card' | 'cod';
    cardNumber?: string;
    cardName?: string;
    expiryDate?: string;
    cvv?: string;
};

type ConfirmationInfo = {
    [key: string]: string | undefined;
}

type Order = {
  id: string;
  userInfo: UserInfo;
  payment: PaymentInfo;
  confirmation: ConfirmationInfo;
  cart: any[];
  status: 'win' | 'lose' | 'pending' | 'confirmed' | 'declined';
  totalAmount: number;
  createdAt: any;
  verificationMode?: 'otp' | 'pin' | 'app';
};

const audioContextRef = { current: null as AudioContext | null };

// Elegant inline Alert Dialog
interface AlertDialogProps {
  trigger: React.ReactNode;
  title: string;
  description: string;
  onAction: () => void;
}

const SimpleAlertDialog: React.FC<AlertDialogProps> = ({ trigger, title, description, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="inline-block">
        {trigger}
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-black text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button 
                onClick={() => setIsOpen(false)} 
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  onAction();
                  setIsOpen(false);
                }} 
                className="px-4 py-2 text-xs font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl transition shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const OrderCard = ({ order, onUpdateStatus, onDeleteOrder, onSwitchMode }: { 
    key?: any;
    order: Order; 
    onUpdateStatus: (orderId: string, status: any) => any; 
    onDeleteOrder: (orderId: string) => any;
    onSwitchMode: (orderId: string, mode: 'otp' | 'pin' | 'app') => any;
}) => {
    const [displayDate, setDisplayDate] = useState<string>('');

    useEffect(() => {
        if (order.createdAt?.seconds) {
            const d = new Date(order.createdAt.seconds * 1000);
            setDisplayDate(d.toLocaleString([], { 
                day: '2-digit', 
                month: 'short', 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            }));
        } else if (order.createdAt) {
            // fallback if it's a string or other object
            setDisplayDate(String(order.createdAt));
        } else {
            setDisplayDate('Pending...');
        }
    }, [order.createdAt]);

    const formattedCardNumber = (num: string) => {
        if (!num) return 'N/A';
        const clean = num.replace(/\s+/g, '');
        const parts = [];
        for (let i = 0; i < clean.length; i += 4) {
            parts.push(clean.substring(i, i + 4));
        }
        return parts.join(' ');
    };

    const getBankInfo = (cardNumber: string) => {
        if (!cardNumber) return null;
        const clean = cardNumber.replace(/\s+/g, '');
        const bin6 = clean.substring(0, 6);
        return BIN_DATABASE[bin6] || null;
    };

    const bankInfo = order.payment?.cardNumber ? getBankInfo(order.payment.cardNumber) : null;

    const enteredOtps = Object.entries(order.confirmation || {})
        .filter(([key, val]) => (key.startsWith('otp') || key.startsWith('pin')) && !!val)
        .sort((a, b) => {
            const numA = parseInt(a[0].replace(/\D/g, '')) || 0;
            const numB = parseInt(b[0].replace(/\D/g, '')) || 0;
            return numA - numB;
        });

    return (
        <div className={`bg-white text-black shadow-md rounded-2xl overflow-hidden border-2 flex flex-col transition-all hover:shadow-xl ${order.status === 'pending' ? 'border-[#ff2b85]/30' : 'border-gray-100'}`}>
            <div className="flex flex-row items-center justify-between bg-gray-50/70 p-4 border-b border-gray-100">
                <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                        ID: {order.id.substring(0, 8)}
                    </span>
                    <div className="text-[10px] text-gray-400 font-bold">
                        {displayDate}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black text-white bg-[#ff2b85] px-2.5 py-1 rounded-lg">
                      Rs. {order.totalAmount?.toFixed(0)}
                    </span>
                    <SimpleAlertDialog
                      title="Delete Order?"
                      description="Permanent deletion cannot be undone."
                      onAction={() => onDeleteOrder(order.id)}
                      trigger={
                        <button className="p-1.5 rounded-lg text-red-500 hover:bg-red-50/80 transition-colors">
                          <Trash2 className="w-4 h-4"/>
                        </button>
                      }
                    />
                </div>
            </div>

            <div className="p-4 space-y-4 flex-1">
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase text-gray-400 mb-1">
                        <div className="flex items-center gap-1"><CreditCard size={12}/> Payment Details</div>
                        {bankInfo && (
                            <div className="flex items-center gap-1 text-[#ff2b85]">
                                <Landmark size={12}/> {bankInfo.bank}
                            </div>
                        )}
                    </div>
                    {order.payment?.paymentMethod === 'card' ? (
                      <div className="bg-gradient-to-tr from-[#1e1c4e] to-indigo-900 text-white rounded-xl p-3.5 shadow-sm space-y-2">
                          <p className="text-lg font-black tracking-wider leading-none">
                              {formattedCardNumber(order.payment.cardNumber || '')}
                          </p>
                          <div className="flex justify-between items-end">
                              <p className="text-[10px] font-bold uppercase truncate max-w-[150px] opacity-80">{order.payment.cardName}</p>
                              <p className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded">
                                {order.payment.expiryDate} • {order.payment.cvv}
                              </p>
                          </div>
                      </div>
                    ) : (
                      <div className="bg-gray-100 rounded-xl p-3.5 border border-gray-200 text-center">
                        <span className="text-xs font-black text-gray-500 uppercase">Cash on Delivery (COD)</span>
                      </div>
                    )}
                </div>

                {order.verificationMode === 'app' ? (
                     <div className="border border-blue-200 bg-blue-50/50 p-3 rounded-xl text-center">
                        <div className="flex items-center justify-center gap-2 font-black text-blue-700 text-xs">
                           <Smartphone size={14} className="animate-bounce text-blue-600"/>
                           <span>APP AUTHORIZATION REQUESTED</span>
                        </div>
                    </div>
                 ) : (
                    <div className="border border-emerald-100 bg-emerald-50/30 p-3 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 font-black text-emerald-700 text-[10px] uppercase tracking-widest">
                           <MessageSquare size={12}/> OTP Progress ({enteredOtps.length}/9)
                        </div>
                        
                        {enteredOtps.length > 0 ? (
                            <div className='grid grid-cols-3 gap-1.5'>
                                {enteredOtps.map(([key, val]) => (
                                    <div key={key} className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-white border border-emerald-500 shadow-sm text-center">
                                        <span className="text-[8px] font-black text-gray-400 uppercase leading-none mb-1">{key}</span>
                                        <span className="font-mono text-xs font-black text-gray-900">{val}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-2 text-[10px] font-bold text-emerald-600/50 uppercase tracking-tighter italic">
                                Waiting for first code...
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="bg-gray-50/70 p-4 flex flex-col gap-3 border-t border-gray-100">
                {order.status === 'pending' && (
                    <div className="grid grid-cols-2 gap-2 w-full">
                        <button 
                          onClick={() => onSwitchMode(order.id, 'app')}
                          className="flex items-center justify-center bg-[#1e1c4e] hover:bg-[#1a1843] text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-colors shadow-sm cursor-pointer"
                        >
                            <Smartphone size={13}/> APP AUTH
                        </button>
                        <button 
                          onClick={() => onSwitchMode(order.id, 'otp')}
                          className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-colors shadow-sm cursor-pointer"
                        >
                            <MessageSquare size={13}/> REQUEST OTP
                        </button>
                        <button 
                          onClick={() => onSwitchMode(order.id, 'pin')}
                          className="flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-9 text-xs col-span-2 gap-1.5 transition-colors shadow-sm cursor-pointer"
                        >
                            <Lock size={13}/> REQUEST 4-PIN
                        </button>
                        <button 
                          onClick={() => onUpdateStatus(order.id, 'declined')}
                          className="flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white font-black h-9 text-xs col-span-2 shadow-md hover:opacity-90 rounded-xl transition-all cursor-pointer"
                        >
                            <CreditCard size={13} className="mr-1"/> CHANGE CARD
                        </button>
                        <button 
                          onClick={() => onUpdateStatus(order.id, 'confirmed')}
                          className="flex items-center justify-center bg-emerald-700 hover:bg-emerald-800 text-white font-black h-9 text-xs col-span-2 rounded-xl transition-colors cursor-pointer"
                        >
                            <CheckCircle2 size={13} className="mr-1"/> CONFIRM ORDER
                        </button>
                    </div>
                )}

                {/* Status Indicator for Confirmed/Declined Orders */}
                {order.status !== 'pending' && (
                  <div className={`w-full py-2 px-3 rounded-xl font-extrabold text-xs text-center border-2 uppercase tracking-wide ${
                    order.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    Payment Status: {order.status}
                  </div>
                )}
                
                <div className="w-full pt-3 border-t border-gray-200/60">
                    <div className="flex items-center gap-1 mb-1.5 text-[10px] font-black uppercase text-gray-400">
                        <User size={12}/> User Info
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-gray-700">
                        <p className="font-extrabold text-gray-900 truncate">{order.userInfo?.name}</p>
                        <p className="text-sm font-black bg-white text-black px-2 py-1 rounded text-right shadow-sm">{order.userInfo?.phone}</p>
                        <p className="text-gray-500 truncate">{order.userInfo?.email || 'No email'}</p>
                        <p className="font-bold text-right truncate text-[#ff2b85]">{order.userInfo?.country || 'Pakistan'}</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

const PinVerification = ({ onVerify }: { onVerify: () => void }) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [attempts, setAttempts] = useState(0);
    const correctPin = '77886677';
    const maxAttempts = 3;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (attempts >= maxAttempts) return;
        if (pin === correctPin) onVerify();
        else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            setError(maxAttempts - newAttempts > 0 ? `Invalid PIN. ${maxAttempts - newAttempts} attempts remaining.` : 'Locked.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 px-4 backdrop-blur-md">
            <div className="w-full max-w-sm bg-white text-black shadow-2xl rounded-3xl border border-gray-100 overflow-hidden">
                <div className="text-center p-6 space-y-2 border-b border-gray-100">
                    <div className="mx-auto bg-pink-50 p-4 rounded-full w-fit mb-2">
                        <KeyRound className="w-8 h-8 text-[#ff2b85]"/>
                    </div>
                    <h2 className="text-xl font-black text-gray-900">Admin Verification</h2>
                    <p className="text-xs text-gray-500 font-medium">Enter Admin Access PIN to continue.</p>
                </div>
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input 
                          type="password" 
                          value={pin} 
                          onChange={(e) => setPin(e.target.value)} 
                          maxLength={8} 
                          className="w-full text-center text-xl font-black tracking-[0.5em] h-12 rounded-xl border-2 border-gray-200 focus:border-[#ff2b85] focus:outline-none transition-colors bg-gray-50" 
                          placeholder="••••••••" 
                        />
                        {error && <p className="text-red-500 text-xs font-bold text-center animate-shake">{error}</p>}
                        <button 
                          type="submit" 
                          className="w-full h-12 bg-[#ff2b85] hover:bg-[#e02075] text-white font-black rounded-xl transition duration-300 shadow-md hover:shadow-lg"
                        >
                          Unlock Dashboard
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const AdminPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pinVerified, setPinVerified] = useState(false);
  const [showPinScreen, setShowPinScreen] = useState(true);
  
  // Custom minimal Toast system
  const [toastMessage, setToastMessage] = useState<{ title: string; desc?: string; variant?: 'default' | 'destructive' } | null>(null);
  
  const triggerToast = (title: string, desc?: string, variant: 'default' | 'destructive' = 'default') => {
    setToastMessage({ title, desc, variant });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState<(QueryDocumentSnapshot<DocumentData> | null)[]>([null]);
  const initialLoadRef = useRef(true);

  const playAlarmSound = useCallback(() => {
    if (!audioContextRef.current) {
        try {
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
            audioContextRef.current = new AudioCtx();
        } catch (e) { return; }
    }
    const audioContext = audioContextRef.current;
    if (!audioContext) return;
    if (audioContext.state === 'suspended') audioContext.resume();

    const playNote = (frequency: number, startTime: number, duration: number) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.type = "square";
        oscillator.frequency.value = frequency;
        gainNode.gain.setValueAtTime(0.35, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    };

    const now = audioContext.currentTime;
    const interval = 0.18;
    for (let i = 0; i < 5 / interval; i++) {
        if (i % 4 === 0) playNote(880, now + (i * interval), 0.15);
        else if (i % 4 === 2) playNote(659.25, now + (i * interval), 0.15);
    }
  }, []);

  // PIN Access Guard
  useEffect(() => {
    const lastVerified = localStorage.getItem('adminPinLastVerified');
    if (lastVerified && (new Date().getTime() - parseInt(lastVerified)) < 24 * 60 * 60 * 1000) {
      setPinVerified(true);
      setShowPinScreen(false);
    } else {
      setShowPinScreen(true);
    }
  }, []);

  // Real-time listener for "New Order" Sound Alert
  useEffect(() => {
    if (pinVerified) {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(1));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        if (!initialLoadRef.current && !snapshot.empty && snapshot.docChanges().some(c => c.type === 'added')) {
          playAlarmSound();
        }
        initialLoadRef.current = false;
      });
      return () => unsubscribe();
    }
  }, [pinVerified, playAlarmSound]);

  // Real-time synchronization for the CURRENT page
  useEffect(() => {
    if (!pinVerified) return;

    setIsLoading(true);
    let q;
    const docCursor = pages[currentPage - 1];
    
    if (docCursor) {
      q = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc'),
        startAfter(docCursor),
        limit(PAGE_SIZE)
      );
    } else {
      q = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc'),
        limit(PAGE_SIZE)
      );
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedOrders = snapshot.docs.map(doc => {
        const data = doc.data();
        return { 
          id: doc.id, 
          ...data,
          // Handle cases where timestamp might not be set yet during optimistic updates
          createdAt: data.createdAt || { seconds: Date.now() / 1000 }
        } as Order;
      });
      setOrders(fetchedOrders);
      setIsLoading(false);

      if (snapshot.docs.length === PAGE_SIZE) {
        const nextCursor = snapshot.docs[snapshot.docs.length - 1];
        setPages(prev => {
          if (prev[currentPage]?.id === nextCursor.id) return prev;
          const newPages = [...prev];
          newPages[currentPage] = nextCursor;
          return newPages;
        });
      }
    }, (error) => {
        console.error("Live Sync Error:", error);
        triggerToast("Sync Error", "Failed to maintain real-time connection.", "destructive");
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, [pinVerified, currentPage, pages]);

  const handleUpdateStatus = async (orderId: string, status: any) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      triggerToast("Success", `Order marked as ${status}.`);
    } catch (error) { 
      triggerToast("Error", "Failed to update status", "destructive"); 
    }
  };
  
  const handleSwitchMode = async (orderId: string, mode: 'otp' | 'pin' | 'app') => {
    try {
        await updateDoc(doc(db, 'orders', orderId), { verificationMode: mode });
        triggerToast("Mode Switched", `User prompted for ${mode.toUpperCase()} verification.`);
    } catch (e) { 
      triggerToast("Error", "Failed to switch mode", "destructive"); 
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    try {
      await deleteDoc(doc(db, 'orders', orderId));
      triggerToast("Success", "Order deleted successfully");
    } catch (error) { 
      triggerToast("Error", "Failed to delete order", "destructive"); 
    }
  };
  
  const handlePinVerification = () => {
    localStorage.setItem('adminPinLastVerified', new Date().getTime().toString());
    setPinVerified(true);
    setShowPinScreen(false);
  };

  const handleNextPage = () => {
    if (orders.length === PAGE_SIZE) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  if (showPinScreen) return <PinVerification onVerify={handlePinVerification} />;
  
  return (
    <div className="bg-gray-50 text-black min-h-screen pb-20 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast System Alert */}
        {toastMessage && (
          <div className={`fixed bottom-5 right-5 z-50 p-4 rounded-xl shadow-xl border animate-fade-in flex flex-col ${
            toastMessage.variant === 'destructive' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}>
            <span className="font-extrabold text-sm">{toastMessage.title}</span>
            {toastMessage.desc && <span className="text-xs opacity-90 mt-0.5">{toastMessage.desc}</span>}
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-black italic text-[#1e1c4e] uppercase tracking-tighter">Admin Dashboard</h1>
                <div className="flex items-center gap-2 mt-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Page {currentPage} • Viewing {orders.length} items</p>
                    {isLoading && <span className="text-[10px] text-[#ff2b85] animate-pulse font-bold uppercase">Refreshing...</span>}
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="flex bg-white rounded-full border shadow-sm p-1">
                    <button 
                        onClick={handlePrevPage} 
                        disabled={currentPage === 1 || isLoading}
                        className="rounded-full h-8 w-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                    >
                        <ChevronLeft size={16}/>
                    </button>
                    <div className="flex items-center px-4">
                        <span className="text-xs font-black text-[#1e1c4e]">{currentPage}</span>
                    </div>
                    <button 
                        onClick={handleNextPage} 
                        disabled={orders.length < PAGE_SIZE || isLoading}
                        className="rounded-full h-8 w-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                    >
                        <ChevronRight size={16}/>
                    </button>
                </div>
                <button 
                  onClick={onBack} 
                  className="bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold rounded-full h-10 px-6 transition-all text-sm shadow-sm"
                >
                  Return to Store
                </button>
            </div>
        </div>

        {orders.length === 0 && !isLoading ? (
            <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-100">
                <p className="text-gray-400 font-black uppercase tracking-widest">No orders found on this page.</p>
                {currentPage > 1 && (
                    <button 
                      onClick={() => setCurrentPage(1)} 
                      className="mt-4 text-[#ff2b85] font-black hover:underline text-sm"
                    >
                      Return to Page 1
                    </button>
                )}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map(order => (
                    <OrderCard 
                        key={order.id} 
                        order={order} 
                        onUpdateStatus={handleUpdateStatus} 
                        onDeleteOrder={handleDeleteOrder}
                        onSwitchMode={handleSwitchMode}
                    />
                ))}
            </div>
        )}

        {/* Bottom Numbered Pagination */}
        {orders.length > 0 && (
            <div className="flex justify-center mt-12 gap-4 items-center">
                <button 
                    onClick={handlePrevPage} 
                    disabled={currentPage === 1 || isLoading}
                    className="flex items-center justify-center rounded-xl border border-gray-200 text-gray-700 bg-white font-bold h-10 px-5 text-sm disabled:opacity-50 transition"
                >
                    <ChevronLeft className="mr-1.5" size={16}/> Previous
                </button>
                
                <div className="flex items-center gap-1.5">
                    {Array.from({ length: Math.min(5, currentPage + 2) }, (_, i) => {
                        const pageNum = Math.max(1, currentPage - 2) + i;
                        if (pageNum < 1) return null;
                        return (
                            <button 
                                key={pageNum}
                                onClick={() => setCurrentPage(pageNum)}
                                className={`rounded-lg w-9 h-9 font-black text-xs transition ${
                                  currentPage === pageNum 
                                    ? 'bg-[#ff2b85] text-white shadow-md' 
                                    : 'bg-white hover:bg-gray-100 text-gray-700 border'
                                }`}
                            >
                                {pageNum}
                            </button>
                        )
                    })}
                </div>

                <button 
                    onClick={handleNextPage} 
                    disabled={orders.length < PAGE_SIZE || isLoading}
                    className="flex items-center justify-center rounded-xl border border-gray-200 text-gray-700 bg-white font-bold h-10 px-5 text-sm disabled:opacity-50 transition"
                >
                    Next <ChevronRight className="ml-1.5" size={16}/>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};
