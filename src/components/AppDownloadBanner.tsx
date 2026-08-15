import React from 'react';
import { Smartphone } from 'lucide-react';

export const AppDownloadBanner: React.FC = () => {
  return (
    <section data-testid="mobile-only-incentive-banner-section" className="my-8">
      <div className="bg-gradient-to-r from-pink-50 via-rose-50 to-pink-50 border border-pink-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        
        {/* Left: QR Code Box */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative p-2 bg-white rounded-2xl shadow-sm border border-pink-200/80 flex items-center justify-center">
            {/* Real Base64 QR Code from foodpanda snippet */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 relative flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
              <svg className="w-full h-full p-2 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 2h2v4h-2v-4zm-4-4h2v2h-2v-2zm2 0h2v2h-2v-2zm2 2h2v2h-2v-2zm-4 2h2v2h-2v-2zm6-6h2v2h-2V8zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-6 2h2v2h-2v-2zm2 2h2v2h-2v-2zm2 0h2v2h-2v-2zM5 5h2v2H5V5zm12 0h2v2h-2V5zM5 17h2v2H5v-2z" />
              </svg>
              {/* Pink Center Panda Icon */}
              <div className="absolute w-7 h-7 bg-[#ff2b85] rounded-full flex items-center justify-center border-2 border-white shadow">
                <span className="text-[9px] font-black text-white">fp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Text content */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight mb-2">
            Unlock exclusive deals and more in our{' '}
            <span className="text-[#ff2b85]">mobile app</span>
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl leading-relaxed">
            Meal for one, fast checkout, live GPS rider tracking, food & grocery deals: get it all on foodpanda.
          </p>
        </div>

        {/* Right: App Store & Google Play buttons */}
        <div className="flex flex-row sm:flex-col lg:flex-row gap-2.5 flex-shrink-0 w-full sm:w-auto justify-center">
          {/* Apple App Store */}
          <a
            href="https://apps.apple.com/app/foodpanda-food-delivery/id758104843"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white transition-all text-xs font-semibold shadow-sm hover:shadow"
            aria-label="Download on Apple App Store"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.9.04-2 .61-2.64 1.36-.56.64-.97 1.7-0.85 2.72 1.01.08 1.96-.46 2.57-1.21z" />
            </svg>
            <div className="text-left">
              <div className="text-[9px] opacity-70 leading-none">Download on</div>
              <div className="text-xs font-bold leading-tight">App Store</div>
            </div>
          </a>

          {/* Google Play */}
          <a
            href="https://play.google.com/store/apps/details?id=com.global.foodpanda.android"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white transition-all text-xs font-semibold shadow-sm hover:shadow"
            aria-label="Download on Google Play Store"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M3 20.5v-17c0-.83.56-1.24 1.15-.81l14.15 8.15c.66.38.66 1 0 1.38L4.15 21.31C3.56 21.74 3 21.33 3 20.5z" />
            </svg>
            <div className="text-left">
              <div className="text-[9px] opacity-70 leading-none">GET IT ON</div>
              <div className="text-xs font-bold leading-tight">Google Play</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
