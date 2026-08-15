import React, { useState } from 'react';
import { X, User, Mail, Lock, CheckCircle, LogOut } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: { name: string; email: string } | null;
  onLogin: (user: { name: string; email: string }) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('Arman Habshi');
  const [email, setEmail] = useState('armanhabshi23@gmail.com');
  const [password, setPassword] = useState('••••••••');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin({
        name: isSignUp ? name : (email.split('@')[0] || 'Foodie'),
        email
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative border border-gray-100 p-6 sm:p-7">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          /* Logged In Profile View */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#ff2b85] text-white flex items-center justify-center mx-auto text-2xl font-black shadow-md mb-3">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 mb-0.5">
              Welcome, {user.name}
            </h2>
            <p className="text-xs text-gray-500 mb-6">{user.email}</p>

            <div className="bg-pink-50/70 border border-pink-100 rounded-2xl p-4 text-left space-y-2 mb-6">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Panda Rewards Tier:</span>
                <span className="font-bold text-[#ff2b85]">Panda Pro Gold</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Free Delivery Deals:</span>
                <span className="font-bold text-emerald-600">Active (Unlimited)</span>
              </div>
            </div>

            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-2.5 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        ) : (
          /* Login / Sign Up Form */
          <div>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-[#ff2b85] text-white rounded-2xl flex items-center justify-center mx-auto shadow-sm mb-3">
                <span className="font-black text-xl">fp</span>
              </div>
              <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
                {isSignUp ? 'Create your foodpanda account' : 'Welcome to foodpanda'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {isSignUp ? 'Sign up for free delivery & discounts' : 'Log in to track orders & save favorites'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Arman Habshi"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#ff2b85]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#ff2b85]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#ff2b85]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#ff2b85] hover:bg-[#e02075] text-white font-extrabold text-xs shadow-md transition-colors mt-4 focus:outline-none"
              >
                {isSignUp ? 'Sign up with Email' : 'Log In to foodpanda'}
              </button>
            </form>

            {/* Switch between Sign In / Sign Up */}
            <div className="mt-5 text-center text-xs text-gray-600">
              {isSignUp ? (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsSignUp(false)}
                    className="text-[#ff2b85] font-bold hover:underline"
                  >
                    Log in
                  </button>
                </p>
              ) : (
                <p>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsSignUp(true)}
                    className="text-[#ff2b85] font-bold hover:underline"
                  >
                    Sign up now
                  </button>
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
