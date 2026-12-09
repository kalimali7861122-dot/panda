import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 text-gray-600 text-xs py-10 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-gray-900 mb-3 text-sm">About foodpanda</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Refund & Return Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3 text-sm">Help & Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Partner with us</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Ride with foodpanda</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3 text-sm">Top Cities in Malaysia</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors font-semibold text-[#ff2b85]">Kuala Lumpur</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">George Town</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Johor Bahru</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors">Ipoh</a></li>
              <li><a href="#" className="hover:text-[#ff2b85] transition-colors font-bold text-[#ff2b85]">Malacca</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3 text-sm">Follow foodpanda</h4>
            <p className="text-gray-500 text-xs mb-3">
              Get the latest updates, deals, and vouchers directly on your feeds.
            </p>
            <div className="flex gap-2">
              <span className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center font-bold text-xs">
                fb
              </span>
              <span className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center font-bold text-xs">
                ig
              </span>
              <span 
                onClick={() => {
                  window.history.pushState({}, '', '/admin');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }}
                className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-pink-100 transition-colors"
                title="Open Admin Panel"
              >
                yt
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#ff2b85] rounded-md flex items-center justify-center text-white text-[10px] font-black">
              fp
            </div>
            <span>© 2026 foodpanda Malaysia Delivery Hero SE. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Security</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Kuala Lumpur Delivery</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
