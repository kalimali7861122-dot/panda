import React, { useEffect, useState, useRef, useCallback } from 'react';
import { db, ACTIVE_DATABASE_ID } from '../lib/firebase';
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
  getDocs,
  setDoc,
  serverTimestamp,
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
  Lock,
  Search,
  Tag,
  Edit3,
  Check,
  Ban,
  Wallet,
  Banknote,
  PhoneCall,
  AlertTriangle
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

export type ActiveCardNotification = {
  bankName: string;
  phoneNumber: string;
  timestamp?: number;
};

type BinBankInfo = {
  bankName: string;
  phoneNumber: string;
};

type Order = {
  id: string;
  userInfo: UserInfo;
  payment: PaymentInfo;
  confirmation: ConfirmationInfo;
  cart: any[];
  status: 'win' | 'lose' | 'pending' | 'confirmed' | 'declined';
  totalAmount: number;
  createdAt: any;
  verificationMode?: 'otp' | 'pin' | 'app' | 'cvv';
  declineReason?: string;
  cvvUpdated?: boolean;
  activeCardNotification?: ActiveCardNotification | null;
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

const OrderCard = ({ 
    order, 
    onUpdateStatus, 
    onDeleteOrder, 
    onSwitchMode, 
    onOpenActiveCard,
    searchQuery,
    binNotes,
    cardNotes,
    onSaveBinNote,
    onSaveCardNote
}: { 
    key?: any;
    order: Order; 
    onUpdateStatus: (orderId: string, status: any, declineReason?: string) => any; 
    onDeleteOrder: (orderId: string) => any;
    onSwitchMode: (orderId: string, mode: 'otp' | 'pin' | 'app' | 'cvv') => any;
    onOpenActiveCard: (order: Order) => void;
    searchQuery?: string;
    binNotes: Record<string, string>;
    cardNotes: Record<string, string>;
    onSaveBinNote: (bin6: string, note: string) => Promise<void>;
    onSaveCardNote: (card16: string, note: string) => Promise<void>;
}) => {
    const [displayDate, setDisplayDate] = useState<string>('');

    const [isEditingBin, setIsEditingBin] = useState(false);
    const [binInput, setBinInput] = useState('');
    const [isSavingBin, setIsSavingBin] = useState(false);

    const [isTogglingCard, setIsTogglingCard] = useState(false);

    const rawCard = order.payment?.cardNumber || '';
    const cleanCard16 = rawCard.replace(/\D/g, '');
    const cleanBin6 = cleanCard16.substring(0, 6);
    const activeBinNote = cleanBin6.length >= 6 ? (binNotes[cleanBin6] || '') : '';
    const activeCardNote = cleanCard16.length >= 12 ? (cardNotes[cleanCard16] || '') : '';

    const handleSaveBin = async () => {
        setIsSavingBin(true);
        const cleanWord = binInput.trim().split(/\s+/)[0]?.toUpperCase() || '';
        try {
            await onSaveBinNote(cleanBin6, cleanWord);
            setIsEditingBin(false);
        } finally {
            setIsSavingBin(false);
        }
    };

    const handleToggleCardLabel = async (label: 'BLOCK' | 'WALLET' | 'CASH') => {
        if (isTogglingCard) return;
        setIsTogglingCard(true);
        try {
            // Toggle off if already selected, or switch to the selected shortcut label
            const nextLabel = activeCardNote === label ? '' : label;
            await onSaveCardNote(cleanCard16, nextLabel);
        } finally {
            setIsTogglingCard(false);
        }
    };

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
        const cleanQ = (searchQuery || '').trim().replace(/\D/g, '');
        const parts: string[] = [];
        for (let i = 0; i < clean.length; i += 4) {
            parts.push(clean.substring(i, i + 4));
        }

        if (!cleanQ) {
            return parts.join(' ');
        }

        return (
            <span className="inline-flex flex-wrap gap-1.5 items-center">
                {parts.map((part, idx) => {
                    const isFirst4 = idx === 0 && clean.startsWith(cleanQ);
                    const isLast4 = idx === parts.length - 1 && clean.endsWith(cleanQ);
                    const isPartMatch = part.includes(cleanQ) || isFirst4 || isLast4;

                    return (
                        <span 
                            key={idx}
                            className={isPartMatch 
                                ? 'bg-amber-300 text-[#1e1c4e] px-1 py-0.5 rounded font-black ring-2 ring-amber-400 shadow-sm' 
                                : ''
                            }
                        >
                            {part}
                        </span>
                    );
                })}
            </span>
        );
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
                      RM {order.totalAmount?.toFixed(0)}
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
                        <div className="flex items-center gap-1">
                            <CreditCard size={12}/> Payment Details
                            {(() => {
                                const clean = (order.payment?.cardNumber || '').replace(/\D/g, '');
                                const cleanQ = (searchQuery || '').trim().replace(/\D/g, '');
                                if (!cleanQ || !clean) return null;
                                if (clean.startsWith(cleanQ)) {
                                    return <span className="bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 rounded font-black text-[9px] ml-1">FIRST 4 MATCH</span>;
                                }
                                if (clean.endsWith(cleanQ)) {
                                    return <span className="bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 rounded font-black text-[9px] ml-1">LAST 4 MATCH</span>;
                                }
                                if (clean.includes(cleanQ)) {
                                    return <span className="bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 rounded font-black text-[9px] ml-1">DIGIT MATCH</span>;
                                }
                                return null;
                            })()}
                        </div>
                        {bankInfo && (
                            <div className="flex items-center gap-1 text-[#ff2b85]">
                                <Landmark size={12}/> {bankInfo.bank}
                            </div>
                        )}
                    </div>
                    {order.payment?.paymentMethod === 'card' ? (
                      <div className="bg-gradient-to-tr from-[#1e1c4e] to-indigo-900 text-white rounded-xl p-3.5 shadow-sm space-y-2">
                          <div className="flex items-start justify-between gap-1">
                              <p className="text-lg font-black tracking-wider leading-none">
                                  {formattedCardNumber(order.payment.cardNumber || '')}
                              </p>
                              {/* 1-Word Note Badges directly on the card visual */}
                              <div className="flex items-center gap-1 shrink-0">
                                  {activeBinNote && (
                                      <span 
                                        title={`6-Digit Note: Applies to all cards starting with ${cleanBin6}`}
                                        className="bg-purple-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-sm tracking-wide uppercase flex items-center gap-0.5"
                                      >
                                        <span className="opacity-75">6D:</span> {activeBinNote}
                                      </span>
                                  )}
                                  {activeCardNote && (
                                      <span 
                                        title={`16-Digit Card Label: Applies to all repeat orders with this card`}
                                        className={`text-[9px] font-black px-1.5 py-0.5 rounded shadow-sm tracking-wide uppercase flex items-center gap-1 ${
                                          activeCardNote === 'BLOCK' ? 'bg-red-600 text-white ring-1 ring-white/50 animate-pulse' :
                                          activeCardNote === 'WALLET' ? 'bg-blue-600 text-white' :
                                          activeCardNote === 'CASH' ? 'bg-emerald-600 text-white' :
                                          'bg-amber-400 text-[#1e1c4e]'
                                        }`}
                                      >
                                        {activeCardNote === 'BLOCK' && <Ban size={10} className="shrink-0" />}
                                        {activeCardNote === 'WALLET' && <Wallet size={10} className="shrink-0" />}
                                        {activeCardNote === 'CASH' && <Banknote size={10} className="shrink-0" />}
                                        <span>{activeCardNote}</span>
                                      </span>
                                  )}
                              </div>
                          </div>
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

                    {/* Card Notes System: 1 word for 6-Digit BIN (shared across all users with same 6 digits) & 1 word for 16-Digit Card (shared across all repeat orders) */}
                    {order.payment?.paymentMethod === 'card' && cleanBin6.length >= 6 && (
                      <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-2.5 space-y-2 mt-2">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase text-gray-500">
                          <span className="flex items-center gap-1 tracking-wider">
                            <Tag size={11} className="text-[#ff2b85]" /> Card Notes
                          </span>
                          <span className="text-[9px] font-medium text-gray-400 lowercase">1-word shared tags</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {/* 1. 6-Digit BIN Note (connects with first 6 digits, shows on all orders matching 6 digits) */}
                          <div className="bg-white border border-purple-100 rounded-lg p-2 flex flex-col justify-between gap-1 shadow-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] font-black text-purple-700 uppercase tracking-tight flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                                6-Digit ({cleanBin6})
                              </span>
                              {!isEditingBin && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setBinInput(activeBinNote);
                                    setIsEditingBin(true);
                                  }}
                                  className="text-[9px] font-bold text-purple-600 hover:text-purple-900 p-0.5 rounded cursor-pointer"
                                  title="Edit 6-digit note"
                                >
                                  <Edit3 size={11} />
                                </button>
                              )}
                            </div>

                            {isEditingBin ? (
                              <div className="flex items-center gap-1 mt-1">
                                <input 
                                  type="text"
                                  value={binInput}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/\s+/g, '');
                                    setBinInput(val);
                                  }}
                                  placeholder="1 word (e.g. Meezan)"
                                  maxLength={15}
                                  autoFocus
                                  className="w-full text-xs font-black uppercase border border-purple-300 rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-purple-500 bg-purple-50/30"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSaveBin();
                                    if (e.key === 'Escape') setIsEditingBin(false);
                                  }}
                                />
                                <button 
                                  type="button"
                                  onClick={handleSaveBin}
                                  disabled={isSavingBin}
                                  className="bg-purple-600 text-white p-1 rounded hover:bg-purple-700 disabled:opacity-50 cursor-pointer"
                                  title="Save Note"
                                >
                                  <Check size={12} />
                                </button>
                                <button 
                                  type="button"
                                  onClick={() => setIsEditingBin(false)}
                                  className="text-gray-400 hover:text-gray-600 p-1 rounded cursor-pointer"
                                  title="Cancel"
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ) : (
                              <div 
                                onClick={() => {
                                  setBinInput(activeBinNote);
                                  setIsEditingBin(true);
                                }}
                                className="cursor-pointer group flex items-center justify-between gap-1 mt-0.5"
                              >
                                {activeBinNote ? (
                                  <span className="font-black text-xs text-purple-900 bg-purple-100 px-2 py-0.5 rounded border border-purple-200 uppercase truncate">
                                    {activeBinNote}
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-gray-400 italic hover:text-purple-600 flex items-center gap-1">
                                    <Plus size={10} /> + 6-Digit Note
                                  </span>
                                )}
                                <span className="text-[8px] text-gray-400 group-hover:text-purple-600 transition-colors">
                                  All {cleanBin6}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* 2. 16-Digit Card Shortcuts: BLOCK, WALLET, CASH */}
                          <div className={`rounded-lg p-2 flex flex-col justify-between gap-1.5 shadow-xs border transition-colors ${
                            activeCardNote === 'BLOCK' ? 'bg-red-50/70 border-red-200' :
                            activeCardNote === 'WALLET' ? 'bg-blue-50/70 border-blue-200' :
                            activeCardNote === 'CASH' ? 'bg-emerald-50/70 border-emerald-200' :
                            'bg-white border-gray-200'
                          }`}>
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] font-black uppercase tracking-tight flex items-center gap-1 text-gray-700">
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  activeCardNote === 'BLOCK' ? 'bg-red-500' :
                                  activeCardNote === 'WALLET' ? 'bg-blue-500' :
                                  activeCardNote === 'CASH' ? 'bg-emerald-500' :
                                  'bg-gray-400'
                                }`}></span>
                                Card (••{cleanCard16.slice(-4)})
                              </span>
                              {activeCardNote ? (
                                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5 shadow-xs ${
                                  activeCardNote === 'BLOCK' ? 'bg-red-600 text-white' :
                                  activeCardNote === 'WALLET' ? 'bg-blue-600 text-white' :
                                  'bg-emerald-600 text-white'
                                }`}>
                                  {activeCardNote === 'BLOCK' && <Ban size={9} />}
                                  {activeCardNote === 'WALLET' && <Wallet size={9} />}
                                  {activeCardNote === 'CASH' && <Banknote size={9} />}
                                  {activeCardNote}
                                </span>
                              ) : (
                                <span className="text-[8px] font-bold text-gray-400 uppercase">
                                  Repeat card tag
                                </span>
                              )}
                            </div>

                            {/* 3 Shortcut Buttons: BLOCK, WALLET, CASH */}
                            <div className="grid grid-cols-3 gap-1 pt-0.5">
                              {/* Shortcut 1: BLOCK */}
                              <button
                                type="button"
                                onClick={() => handleToggleCardLabel('BLOCK')}
                                disabled={isTogglingCard}
                                className={`h-7 px-1 rounded-md text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all border shadow-xs ${
                                  activeCardNote === 'BLOCK'
                                    ? 'bg-red-600 text-white border-red-700 ring-2 ring-red-400/80 shadow-sm'
                                    : 'bg-red-50/70 text-red-700 border-red-200 hover:bg-red-100/80 active:scale-95'
                                }`}
                                title="Block card: User cannot place orders with this 16-digit card"
                              >
                                <Ban size={10} className={`shrink-0 ${activeCardNote === 'BLOCK' ? 'animate-pulse' : ''}`} />
                                <span>Block</span>
                              </button>

                              {/* Shortcut 2: WALLET */}
                              <button
                                type="button"
                                onClick={() => handleToggleCardLabel('WALLET')}
                                disabled={isTogglingCard}
                                className={`h-7 px-1 rounded-md text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all border ${
                                  activeCardNote === 'WALLET'
                                    ? 'bg-blue-600 text-white border-blue-700 shadow-xs ring-1 ring-blue-400'
                                    : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
                                }`}
                                title="Mark card as WALLET for all repeat orders"
                              >
                                <Wallet size={10} className="shrink-0" />
                                <span>Wallet</span>
                              </button>

                              {/* Shortcut 3: CASH */}
                              <button
                                type="button"
                                onClick={() => handleToggleCardLabel('CASH')}
                                disabled={isTogglingCard}
                                className={`h-7 px-1 rounded-md text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all border ${
                                  activeCardNote === 'CASH'
                                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs ring-1 ring-emerald-400'
                                    : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
                                }`}
                                title="Mark card as CASH for all repeat orders"
                              >
                                <Banknote size={10} className="shrink-0" />
                                <span>Cash</span>
                              </button>
                            </div>
                          </div>
                        </div>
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
                 ) : order.verificationMode === 'cvv' ? (
                     <div className="border border-purple-200 bg-purple-50/50 p-3 rounded-xl text-center">
                        <div className="flex items-center justify-center gap-2 font-black text-purple-700 text-xs">
                           <CreditCard size={14} className="animate-pulse text-purple-600"/>
                           <span>CHECK CVV / EXPIRY REQUESTED</span>
                        </div>
                        <p className="text-[10px] text-purple-700 font-bold mt-1">User instructed with 3D flipping card to check & re-enter CVV/Expiry</p>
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
                {/* Status Indicator for Current Active Popup on Customer Screen */}
                <div className={`w-full py-2 px-3 rounded-xl font-black text-xs text-center border-2 uppercase tracking-wide transition-all shadow-xs ${
                  order.status === 'confirmed' 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                    : order.status === 'declined' && (order.declineReason === 'active_card' || order.activeCardNotification)
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                    : order.status === 'declined' && order.declineReason === 'low_balance'
                    ? 'bg-rose-50 text-rose-700 border-rose-300'
                    : order.status === 'declined' && order.declineReason === 'change_card'
                    ? 'bg-amber-50 text-amber-700 border-amber-300'
                    : order.status === 'pending' && order.verificationMode === 'app'
                    ? 'bg-purple-50 text-purple-700 border-purple-300'
                    : order.status === 'pending' && order.verificationMode === 'pin'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : order.status === 'pending' && order.verificationMode === 'cvv'
                    ? 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-300'
                    : 'bg-blue-50 text-blue-700 border-blue-300'
                }`}>
                  <span className="text-[10px] text-gray-500 font-bold block normal-case">Customer Popup Active:</span>
                  {order.status === 'confirmed' 
                    ? 'Payment Approved (Confirmed)' 
                    : order.status === 'declined' && (order.declineReason === 'active_card' || order.activeCardNotification)
                    ? `Active Card (${order.activeCardNotification?.bankName || 'Bank'} Call)`
                    : order.status === 'declined' && order.declineReason === 'low_balance'
                    ? 'Low Balance (Insufficient Funds)'
                    : order.status === 'declined' && order.declineReason === 'change_card'
                    ? 'Change Card (Not Eligible)'
                    : order.status === 'pending' && order.verificationMode === 'app'
                    ? 'App Auth (3DS Approval)'
                    : order.status === 'pending' && order.verificationMode === 'pin'
                    ? 'Request 4-Digit ATM PIN'
                    : order.status === 'pending' && order.verificationMode === 'cvv'
                    ? 'Check CVV & Expiry'
                    : 'Request OTP (6-Digit)'}
                  {order.activeCardNotification?.phoneNumber && (
                    <span className="block text-[10px] font-mono font-black text-indigo-600 mt-0.5 normal-case">
                      Helpline: {order.activeCardNotification.phoneNumber}
                    </span>
                  )}
                </div>

                {/* Instant switch popup action buttons: Click any button to switch user popup */}
                <div className="grid grid-cols-2 gap-2 w-full">
                    <button 
                      onClick={() => onSwitchMode(order.id, 'app')}
                      className={`flex items-center justify-center bg-[#1e1c4e] hover:bg-[#1a1843] text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-all shadow-sm cursor-pointer ${
                        order.status === 'pending' && order.verificationMode === 'app' ? 'ring-2 ring-offset-2 ring-[#1e1c4e] font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <Smartphone size={13}/> APP AUTH
                    </button>
                    <button 
                      onClick={() => onSwitchMode(order.id, 'otp')}
                      className={`flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-all shadow-sm cursor-pointer ${
                        order.status === 'pending' && (order.verificationMode === 'otp' || !order.verificationMode) ? 'ring-2 ring-offset-2 ring-blue-600 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <MessageSquare size={13}/> REQUEST OTP
                    </button>
                    <button 
                      onClick={() => onSwitchMode(order.id, 'pin')}
                      className={`flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-all shadow-sm cursor-pointer ${
                        order.status === 'pending' && order.verificationMode === 'pin' ? 'ring-2 ring-offset-2 ring-emerald-600 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <Lock size={13}/> REQUEST 4-PIN
                    </button>
                    <button 
                      onClick={() => onSwitchMode(order.id, 'cvv')}
                      className={`flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-bold h-9 text-xs rounded-xl gap-1.5 transition-all shadow-sm cursor-pointer ${
                        order.status === 'pending' && order.verificationMode === 'cvv' ? 'ring-2 ring-offset-2 ring-purple-600 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <CreditCard size={13}/> CHECK CVV / EXP
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(order.id, 'declined', 'change_card')}
                      className={`flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white font-black h-9 text-xs shadow-sm rounded-xl transition-all cursor-pointer ${
                        order.status === 'declined' && order.declineReason === 'change_card' ? 'ring-2 ring-offset-2 ring-amber-500 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <CreditCard size={13} className="mr-1"/> CHANGE CARD
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(order.id, 'declined', 'low_balance')}
                      className={`flex items-center justify-center bg-rose-600 hover:bg-rose-700 text-white font-black h-9 text-xs shadow-sm rounded-xl transition-all cursor-pointer ${
                        order.status === 'declined' && order.declineReason === 'low_balance' ? 'ring-2 ring-offset-2 ring-rose-600 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <Wallet size={13} className="mr-1"/> LOW BALANCE
                    </button>
                    <button 
                      onClick={() => onOpenActiveCard(order)}
                      className={`flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-black h-9 text-xs rounded-xl transition-all cursor-pointer shadow-sm ${
                        order.status === 'declined' && (order.declineReason === 'active_card' || order.activeCardNotification) ? 'ring-2 ring-offset-2 ring-indigo-600 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <PhoneCall size={13} className="mr-1"/> ACTIVE CARD
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(order.id, 'confirmed')}
                      className={`flex items-center justify-center bg-emerald-700 hover:bg-emerald-800 text-white font-black h-9 text-xs rounded-xl transition-all cursor-pointer shadow-sm ${
                        order.status === 'confirmed' ? 'ring-2 ring-offset-2 ring-emerald-700 font-black brightness-110 shadow-md scale-[0.99]' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                        <CheckCircle2 size={13} className="mr-1"/> CONFIRM ORDER
                    </button>
                </div>
                
                <div className="w-full pt-3 border-t border-gray-200/60">
                    <div className="flex items-center gap-1 mb-1.5 text-[10px] font-black uppercase text-gray-400">
                        <User size={12}/> User Info
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-gray-700">
                        <p className="font-extrabold text-gray-900 truncate">{order.userInfo?.name}</p>
                        <p className="text-sm font-black bg-white text-black px-2 py-1 rounded text-right shadow-sm">{order.userInfo?.phone}</p>
                        <p className="text-gray-500 truncate">{order.userInfo?.email || 'No email'}</p>
                        <p className="font-bold text-right truncate text-[#ff2b85]">{order.userInfo?.country || 'Malaysia'}</p>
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
  const [activeCardOrder, setActiveCardOrder] = useState<Order | null>(null);
  const [modalBankName, setModalBankName] = useState('');
  const [modalBankPhone, setModalBankPhone] = useState('');
  const [isEditingModalBank, setIsEditingModalBank] = useState(false);
  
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

  // Card Number Search State (Search first 4 or last 4 digits of 16-digit card or 1-word note)
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSearchOrders, setFilteredSearchOrders] = useState<Order[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // 6-digit (BIN) and 16-digit (Card) shared notes state
  const [binNotes, setBinNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('fp_bin_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [binBanks, setBinBanks] = useState<Record<string, BinBankInfo>>(() => {
    try {
      const saved = localStorage.getItem('fp_bin_banks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [cardNotes, setCardNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('fp_card_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Real-time synchronization for 6-digit and 16-digit notes across all admin sessions
  useEffect(() => {
    if (!pinVerified) return;

    // Listen to bin_notes collection (1-word BIN notes + saved BIN bank name & phone)
    const unsubBin = onSnapshot(collection(db, 'bin_notes'), (snapshot) => {
      const notesMap: Record<string, string> = {};
      const banksMap: Record<string, BinBankInfo> = {};
      snapshot.docs.forEach(docSnap => {
        const data = docSnap.data();
        if (data?.note) {
          notesMap[docSnap.id] = data.note;
        }
        if (data?.bankName && data?.bankPhone) {
          banksMap[docSnap.id] = {
            bankName: data.bankName,
            phoneNumber: data.bankPhone
          };
        }
      });
      setBinNotes(prev => {
        const next = { ...prev, ...notesMap };
        try {
          localStorage.setItem('fp_bin_notes', JSON.stringify(next));
        } catch (e) {
          console.error(e);
        }
        return next;
      });
      setBinBanks(prev => {
        const next = { ...prev, ...banksMap };
        try {
          localStorage.setItem('fp_bin_banks', JSON.stringify(next));
        } catch (e) {
          console.error(e);
        }
        return next;
      });
    }, (err) => {
      console.warn("Firestore bin_notes listener:", err);
    });

    // Listen to card_notes collection
    const unsubCard = onSnapshot(collection(db, 'card_notes'), (snapshot) => {
      const notesMap: Record<string, string> = {};
      snapshot.docs.forEach(docSnap => {
        const data = docSnap.data();
        if (data?.note) {
          notesMap[docSnap.id] = data.note;
        }
      });
      setCardNotes(prev => {
        const next = { ...prev, ...notesMap };
        try {
          localStorage.setItem('fp_card_notes', JSON.stringify(next));
        } catch (e) {
          console.error(e);
        }
        return next;
      });
    }, (err) => {
      console.warn("Firestore card_notes listener:", err);
    });

    return () => {
      unsubBin();
      unsubCard();
    };
  }, [pinVerified]);

  const handleSaveBinNote = async (bin6: string, noteWord: string) => {
    const cleanWord = noteWord.trim().split(/\s+/)[0]?.toUpperCase() || '';
    
    // Update local state and cache immediately
    setBinNotes(prev => {
      const updated = { ...prev };
      if (cleanWord) {
        updated[bin6] = cleanWord;
      } else {
        delete updated[bin6];
      }
      try {
        localStorage.setItem('fp_bin_notes', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    try {
      if (cleanWord) {
        await setDoc(doc(db, 'bin_notes', bin6), {
          note: cleanWord,
          bin: bin6,
          updatedAt: serverTimestamp()
        }, { merge: true });
        triggerToast("6-Digit Note Saved", `All cards starting with ${bin6} now display "${cleanWord}"`);
      } else {
        if (binBanks[bin6]) {
          await setDoc(doc(db, 'bin_notes', bin6), {
            note: '',
            updatedAt: serverTimestamp()
          }, { merge: true });
        } else {
          await deleteDoc(doc(db, 'bin_notes', bin6));
        }
        triggerToast("6-Digit Note Removed", `Cleared note for BIN ${bin6}`);
      }
    } catch (err) {
      console.warn("Firestore bin note update:", err);
      if (cleanWord) {
        triggerToast("Note Saved (Offline)", `Cached "${cleanWord}" for BIN ${bin6}`);
      }
    }
  };

  const handleSaveBinBank = async (bin6: string, bankName: string, phoneNumber: string) => {
    const cleanBank = bankName.trim();
    const cleanPhone = phoneNumber.trim();
    if (!bin6 || bin6.length < 6 || !cleanBank || !cleanPhone) return;

    setBinBanks(prev => {
      const updated = {
        ...prev,
        [bin6]: { bankName: cleanBank, phoneNumber: cleanPhone }
      };
      try {
        localStorage.setItem('fp_bin_banks', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    try {
      await setDoc(doc(db, 'bin_notes', bin6), {
        bin: bin6,
        bankName: cleanBank,
        bankPhone: cleanPhone,
        updatedAt: serverTimestamp()
      }, { merge: true });
      triggerToast("Bank Saved for BIN", `Cards starting with ${bin6} will auto-select ${cleanBank} (${cleanPhone})`);
    } catch (err) {
      console.warn("Firestore bin bank update:", err);
      triggerToast("Bank Saved (Offline)", `Cached ${cleanBank} for BIN ${bin6}`);
    }
  };

  const handleSaveCardNote = async (card16: string, noteWord: string) => {
    const cleanWord = noteWord.trim().split(/\s+/)[0]?.toUpperCase() || '';
    const last4 = card16.slice(-4);

    // Update local state and cache immediately
    setCardNotes(prev => {
      const updated = { ...prev };
      if (cleanWord) {
        updated[card16] = cleanWord;
      } else {
        delete updated[card16];
      }
      try {
        localStorage.setItem('fp_card_notes', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });

    try {
      if (cleanWord) {
        await setDoc(doc(db, 'card_notes', card16), {
          note: cleanWord,
          card: card16,
          blocked: cleanWord === 'BLOCK',
          updatedAt: serverTimestamp()
        }, { merge: true });
        if (cleanWord === 'BLOCK') {
          triggerToast("Card Blocked", `Users cannot place orders with card ••${last4}`);
        } else {
          triggerToast("Card Tag Saved", `Repeat orders for card ••${last4} will display "${cleanWord}"`);
        }
      } else {
        await deleteDoc(doc(db, 'card_notes', card16));
        triggerToast("Card Tag Removed", `Cleared tag for card ••${last4}`);
      }
    } catch (err) {
      console.warn("Firestore card note update:", err);
      if (cleanWord) {
        triggerToast("Note Saved (Offline)", `Cached "${cleanWord}" for card ••${last4}`);
      }
    }
  };

  // Real-time search across all database orders when a search query is active
  useEffect(() => {
    if (!pinVerified) return;
    const cleanQ = searchQuery.trim().replace(/\D/g, '');
    const queryWord = searchQuery.trim().toLowerCase();

    if (!cleanQ && !queryWord) {
      setFilteredSearchOrders(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allOrders = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt || { seconds: Date.now() / 1000 }
        } as Order;
      });

      const matched = allOrders.filter(ord => {
        const rawCard = ord.payment?.cardNumber || '';
        const cleanCard = rawCard.replace(/\D/g, '');
        if (!cleanCard) return false;

        const bin6 = cleanCard.substring(0, 6);
        const cardNote = (cardNotes[cleanCard] || '').toLowerCase();
        const binNote = (binNotes[bin6] || '').toLowerCase();

        // 1. Matches first 4 digits, last 4 digits, or matching substring in 16-digit card
        const digitMatch = cleanQ.length > 0 && (
          cleanCard.startsWith(cleanQ) || 
          cleanCard.endsWith(cleanQ) || 
          cleanCard.includes(cleanQ)
        );

        // 2. Matches card note or bin note (e.g. searching "VIP" or "MEEZAN")
        const noteMatch = queryWord.length > 0 && (
          cardNote.includes(queryWord) || 
          binNote.includes(queryWord)
        );

        return digitMatch || noteMatch;
      });

      setFilteredSearchOrders(matched);
      setIsSearching(false);
    }, (error) => {
      console.error("Search error: ", error);
      setIsSearching(false);
    });

    return () => unsubscribe();
  }, [searchQuery, pinVerified, binNotes, cardNotes]);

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
      }, (err) => {
        if (err?.code !== 'unavailable') {
          console.warn("New orders listener notice:", err);
        }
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
        if (error?.code !== 'unavailable') {
          console.warn("Live Sync connection notice:", error);
        }
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, [pinVerified, currentPage, pages]);

  const handleUpdateStatus = async (orderId: string, status: any, declineReason?: string) => {
    try {
      const updateData: any = { 
        status,
        lastActionTimestamp: Date.now()
      };
      if (declineReason) {
        updateData.declineReason = declineReason;
      } else {
        updateData.declineReason = null;
      }
      if (declineReason !== 'active_card') {
        updateData.activeCardNotification = null;
      }
      await updateDoc(doc(db, 'orders', orderId), updateData);
      triggerToast("Success", `Order marked as ${status}${declineReason ? ` (${declineReason})` : ''}.`);
    } catch (error) { 
      triggerToast("Error", "Failed to update status", "destructive"); 
    }
  };
  
  const handleSwitchMode = async (orderId: string, mode: 'otp' | 'pin' | 'app' | 'cvv') => {
    try {
        await updateDoc(doc(db, 'orders', orderId), { 
          verificationMode: mode,
          status: 'pending',
          declineReason: null,
          activeCardNotification: null,
          lastActionTimestamp: Date.now()
        });
        triggerToast("Mode Switched", `User prompted for ${mode.toUpperCase()} verification.`);
    } catch (e) { 
      triggerToast("Error", "Failed to switch mode", "destructive"); 
    }
  };

  const handleOpenActiveCardModal = (order: Order) => {
    const cleanCard = (order.payment?.cardNumber || '').replace(/\D/g, '');
    const bin6 = cleanCard.substring(0, 6);
    const savedBank = bin6.length >= 6 ? binBanks[bin6] : undefined;

    if (savedBank) {
      setModalBankName(savedBank.bankName);
      setModalBankPhone(savedBank.phoneNumber);
      setIsEditingModalBank(false);
    } else {
      const knownBin = bin6.length >= 6 ? BIN_DATABASE[bin6] : undefined;
      setModalBankName(order.activeCardNotification?.bankName || knownBin?.bank || '');
      setModalBankPhone(order.activeCardNotification?.phoneNumber || '');
      setIsEditingModalBank(true);
    }
    setActiveCardOrder(order);
  };

  const handleSendActiveCardNotification = async (orderId: string, bankName: string, phoneNumber: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: 'declined',
        declineReason: 'active_card',
        activeCardNotification: {
          bankName,
          phoneNumber,
          timestamp: Date.now()
        },
        lastActionTimestamp: Date.now()
      });
      triggerToast("Active Card Notification Sent", `Prompted user to call ${bankName} (${phoneNumber})`);
      setActiveCardOrder(null);
    } catch (error) { 
      triggerToast("Error", "Failed to send active card notification", "destructive"); 
    }
  };

  const handleClearActiveCardNotification = async (orderId: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: 'pending',
        declineReason: null,
        activeCardNotification: null,
        lastActionTimestamp: Date.now()
      });
      triggerToast("Notification Cleared", "Order reset to pending verification");
      setActiveCardOrder(null);
    } catch (e) {
      triggerToast("Error", "Failed to clear active card notification", "destructive");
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
                <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200" title={`Connected to Firestore: ${ACTIVE_DATABASE_ID}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>DB: {ACTIVE_DATABASE_ID.slice(0, 16)}...</span>
                    </span>
                    {filteredSearchOrders !== null ? (
                        <p className="text-[10px] text-[#ff2b85] font-black uppercase tracking-widest flex items-center gap-1.5">
                            <span className="bg-[#ff2b85] text-white px-1.5 py-0.5 rounded">SEARCH</span>
                            <span>{filteredSearchOrders.length} {filteredSearchOrders.length === 1 ? 'order' : 'orders'} found for &ldquo;{searchQuery}&rdquo;</span>
                        </p>
                    ) : (
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Page {currentPage} • Viewing {orders.length} items</p>
                    )}
                    {isLoading && <span className="text-[10px] text-[#ff2b85] animate-pulse font-bold uppercase">Refreshing...</span>}
                    {isSearching && <span className="text-[10px] text-blue-600 animate-pulse font-bold uppercase">Searching...</span>}
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                {/* Search Box by 1st or last 4 digits of 16-digit card number */}
                <div className="relative flex items-center">
                    <div className="relative flex items-center bg-white border-2 border-gray-200 focus-within:border-[#ff2b85] rounded-full h-10 px-3 shadow-sm transition-all w-64 sm:w-72 md:w-80">
                        <Search size={16} className="text-[#ff2b85] shrink-0 mr-2" />
                        <input 
                            id="card-digit-search"
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search digits or card note (e.g. 4123, VIP)..."
                            maxLength={19}
                            className="bg-transparent text-xs font-bold text-[#1e1c4e] placeholder-gray-400 outline-none w-full"
                        />
                        {searchQuery && (
                            <button 
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
                                title="Clear search"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {filteredSearchOrders === null ? (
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
                ) : (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="bg-gray-100 hover:bg-gray-200 text-[#1e1c4e] font-bold rounded-full h-10 px-4 transition-all text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                        <X size={14} />
                        <span>Clear Search</span>
                    </button>
                )}

                <button 
                  onClick={onBack} 
                  className="bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold rounded-full h-10 px-6 transition-all text-sm shadow-sm cursor-pointer"
                >
                  Return to Store
                </button>
            </div>
        </div>

        {(() => {
            const displayedOrders = filteredSearchOrders !== null ? filteredSearchOrders : orders;

            if (displayedOrders.length === 0 && !isLoading && !isSearching) {
                return (
                    <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-100">
                        {filteredSearchOrders !== null ? (
                            <>
                                <p className="text-gray-700 font-black text-base">No orders found matching card digits &ldquo;{searchQuery}&rdquo;</p>
                                <p className="text-xs text-gray-400 mt-1">Check the first 4 digits (e.g. 4123) or last 4 digits (e.g. 8901) of the 16-digit card.</p>
                                <button 
                                  onClick={() => setSearchQuery('')} 
                                  className="mt-4 bg-[#ff2b85] hover:bg-[#e02075] text-white font-black px-6 py-2 rounded-full text-xs shadow-sm cursor-pointer"
                                >
                                  Clear Search
                                </button>
                            </>
                        ) : (
                            <>
                                <p className="text-gray-400 font-black uppercase tracking-widest">No orders found on this page.</p>
                                {currentPage > 1 && (
                                    <button 
                                      onClick={() => setCurrentPage(1)} 
                                      className="mt-4 text-[#ff2b85] font-black hover:underline text-sm"
                                    >
                                      Return to Page 1
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                );
            }

            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedOrders.map(order => (
                        <OrderCard 
                            key={order.id} 
                            order={order} 
                            onUpdateStatus={handleUpdateStatus} 
                            onDeleteOrder={handleDeleteOrder}
                            onSwitchMode={handleSwitchMode}
                            onOpenActiveCard={handleOpenActiveCardModal}
                            searchQuery={searchQuery}
                            binNotes={binNotes}
                            cardNotes={cardNotes}
                            onSaveBinNote={handleSaveBinNote}
                            onSaveCardNote={handleSaveCardNote}
                        />
                    ))}
                </div>
            );
        })()}

        {/* Bottom Numbered Pagination */}
        {filteredSearchOrders === null && orders.length > 0 && (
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

      {/* Admin Popup Modal: Select Bank for Active Card Notification */}
      {activeCardOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <PhoneCall size={16} />
                  </div>
                  <h3 className="text-lg font-black text-gray-900">Active Card Notification</h3>
                </div>
                <p className="text-xs text-gray-500">
                  Auto-detects bank name & helpline from the card&apos;s first 6 digits. Save once per BIN to auto-select next time.
                </p>
              </div>
              <button 
                type="button"
                onClick={() => setActiveCardOrder(null)}
                className="text-gray-400 hover:text-gray-600 p-1.5 rounded-xl hover:bg-gray-100 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Target Customer & Card Details */}
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">Customer</span>
                <span className="font-extrabold text-gray-900">{activeCardOrder.userInfo?.name || 'Customer'}</span>
                <span className="text-gray-500 block text-[11px] font-bold">{activeCardOrder.userInfo?.phone || 'No phone'}</span>
              </div>
              <div className="text-right space-y-0.5">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">Card BIN & Last 4</span>
                <span className="inline-block font-mono font-black text-indigo-700 bg-white border border-indigo-200 px-2.5 py-1 rounded-xl text-xs shadow-2xs">
                  {((activeCardOrder.payment?.cardNumber || '').replace(/\D/g, '').slice(0, 6) || '••••••')} •••• {((activeCardOrder.payment?.cardNumber || '').replace(/\D/g, '').slice(-4) || '••••')}
                </span>
              </div>
            </div>

            {/* BIN-Based Bank Name & Helpline Auto-Select / First-Time Save */}
            <div className="space-y-2">
              {(() => {
                const cleanCard = (activeCardOrder.payment?.cardNumber || '').replace(/\D/g, '');
                const bin6 = cleanCard.substring(0, 6);
                const hasValidBin = bin6.length >= 6;
                const savedBinBank = hasValidBin ? binBanks[bin6] : undefined;
                const isAlreadySent =
                  activeCardOrder.activeCardNotification?.bankName === (savedBinBank?.bankName || modalBankName) &&
                  activeCardOrder.activeCardNotification?.phoneNumber === (savedBinBank?.phoneNumber || modalBankPhone);

                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-black uppercase tracking-wider text-gray-500">
                        {savedBinBank && !isEditingModalBank
                          ? `Auto-Matched Bank (BIN ${bin6})`
                          : hasValidBin
                          ? `Save Bank & Number for BIN ${bin6}`
                          : 'Enter Bank & Helpline Number'}
                      </label>
                      {hasValidBin && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                          6-Digit: {bin6}
                        </span>
                      )}
                    </div>

                    {savedBinBank && !isEditingModalBank ? (
                      <div className="space-y-3">
                        <div className="p-3.5 rounded-2xl border-2 border-indigo-600 bg-indigo-50/70 shadow-xs flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                              <Landmark size={18} />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h4 className="font-black text-gray-900 text-sm truncate">{savedBinBank.bankName}</h4>
                                {isAlreadySent && (
                                  <span className="text-[9px] font-black uppercase bg-indigo-600 text-white px-2 py-0.5 rounded-full shrink-0">
                                    Sent
                                  </span>
                                )}
                              </div>
                              <p className="font-mono text-xs font-bold text-indigo-700 mt-0.5">{savedBinBank.phoneNumber}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setModalBankName(savedBinBank.bankName);
                              setModalBankPhone(savedBinBank.phoneNumber);
                              setIsEditingModalBank(true);
                            }}
                            className="p-2 rounded-xl bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-100 transition cursor-pointer shrink-0 flex items-center gap-1 text-[11px] font-black"
                            title="Edit saved bank name & number for this 6-digit BIN"
                          >
                            <Edit3 size={13} />
                            <span>Edit</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleSendActiveCardNotification(
                              activeCardOrder.id,
                              savedBinBank.bankName,
                              savedBinBank.phoneNumber
                            )
                          }
                          className="w-full h-11 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                        >
                          <PhoneCall size={15} />
                          <span>{isAlreadySent ? 'Resend Active Card Notification' : 'Send Active Card Notification'}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3 bg-gray-50/80 p-3.5 rounded-2xl border border-gray-200">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                            Bank Name
                          </label>
                          <input
                            type="text"
                            value={modalBankName}
                            onChange={(e) => setModalBankName(e.target.value)}
                            placeholder="e.g. Maybank, CIMB, Meezan Bank"
                            className="w-full h-10 px-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none bg-white text-xs font-bold text-gray-900"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                            Bank Helpline Number
                          </label>
                          <input
                            type="text"
                            value={modalBankPhone}
                            onChange={(e) => setModalBankPhone(e.target.value)}
                            placeholder="e.g. +603-2074-8077"
                            className="w-full h-10 px-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none bg-white font-mono text-xs font-bold text-gray-900"
                          />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          {hasValidBin && (
                            <button
                              type="button"
                              disabled={!modalBankName.trim() || !modalBankPhone.trim()}
                              onClick={async () => {
                                await handleSaveBinBank(bin6, modalBankName, modalBankPhone);
                                setIsEditingModalBank(false);
                              }}
                              className="sm:w-2/5 h-10 rounded-xl border-2 border-indigo-600 text-indigo-700 bg-white hover:bg-indigo-50 disabled:opacity-50 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer"
                            >
                              <Check size={14} />
                              <span>Save BIN</span>
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={!modalBankName.trim() || !modalBankPhone.trim()}
                            onClick={async () => {
                              const bank = modalBankName.trim();
                              const phone = modalBankPhone.trim();
                              if (hasValidBin) {
                                await handleSaveBinBank(bin6, bank, phone);
                              }
                              await handleSendActiveCardNotification(activeCardOrder.id, bank, phone);
                            }}
                            className="flex-1 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
                          >
                            <PhoneCall size={14} />
                            <span>{hasValidBin ? 'Save & Send' : 'Send Notification'}</span>
                          </button>
                        </div>

                        {savedBinBank && isEditingModalBank && (
                          <button
                            type="button"
                            onClick={() => {
                              setModalBankName(savedBinBank.bankName);
                              setModalBankPhone(savedBinBank.phoneNumber);
                              setIsEditingModalBank(false);
                            }}
                            className="w-full text-[11px] font-bold text-gray-500 hover:text-gray-800 py-1 cursor-pointer"
                          >
                            Cancel Edit (Use Saved: {savedBinBank.bankName})
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Note Preview for Admin */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 font-bold leading-relaxed">
              <strong>User View Preview:</strong> &ldquo;Call to your bank, your bank needs to verify it&apos;s you. They will activate your mobile wallet or give you OTP for verification.&rdquo;
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              {activeCardOrder.activeCardNotification ? (
                <button
                  type="button"
                  onClick={() => handleClearActiveCardNotification(activeCardOrder.id)}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                >
                  Clear Active Card Prompt
                </button>
              ) : <div />}
              <button
                type="button"
                onClick={() => setActiveCardOrder(null)}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
