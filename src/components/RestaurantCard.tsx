import React from 'react';
import { Restaurant } from '../types';
import { PizzaMaxLogo } from './PizzaMaxLogo';
import { McDonaldsLogo } from './McDonaldsLogo';
import { BroadwayPizzaLogo } from './BroadwayPizzaLogo';
import { KFCLogo } from './KFCLogo';
import { KababjeesLogo } from './KababjeesLogo';
import { OPTPLogo } from './OPTPLogo';
import { HardeesLogo } from './HardeesLogo';
import { TimmysLogo } from './TimmysLogo';
import { PapaJohnsLogo } from './PapaJohnsLogo';

interface RestaurantCardProps {
  restaurant: Restaurant;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onClick: (restaurant: Restaurant) => void;
  layout?: 'compact' | 'medium' | 'large';
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  isFavorite,
  onToggleFavorite,
  onClick,
  layout = 'large'
}) => {
  const isPizzaMax = restaurant.id === 's4lc' || restaurant.name.toLowerCase().includes('pizza max');
  const isMcDonalds = restaurant.id === 'vflw' || restaurant.name.toLowerCase().includes('mcdonald');
  const isBroadway = restaurant.id === 's3mm' || restaurant.name.toLowerCase().includes('broadway');
  const isKfc = restaurant.id === 's6to' || restaurant.name.toLowerCase().includes('kfc');
  const isKababjees = restaurant.id === 'dtja' || restaurant.name.toLowerCase().includes('kababjees');
  const isOptp = restaurant.id === 'v7hv' || restaurant.name.toLowerCase().includes('optp');
  const isHardees = restaurant.id === 's8sp' || restaurant.name.toLowerCase().includes('hardee');
  const isTimmys = restaurant.id === 'timmys-1' || restaurant.name.toLowerCase().includes('timmy');
  const isPapaJohns = restaurant.id === 'papajohns-pk' || restaurant.name.toLowerCase().includes('papa john');

  const restaurantImage = restaurant.image || restaurant.menu?.find(m => m.image)?.image;

  return (
    <div
      onClick={() => onClick(restaurant)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full hover:border-pink-200"
      data-testid={`restaurant-card-${restaurant.id}`}
    >
      {/* Image & Badges Container */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
        {restaurantImage ? (
          <img
            src={restaurantImage}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-pink-50 to-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs">
            {restaurant.name}
          </div>
        )}

        {/* Brand Logo floating badge */}
        {isPizzaMax ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <PizzaMaxLogo className="w-full h-full" />
          </div>
        ) : isMcDonalds ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <McDonaldsLogo className="w-full h-full" />
          </div>
        ) : isBroadway ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <BroadwayPizzaLogo className="w-full h-full" />
          </div>
        ) : isKfc ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <KFCLogo className="w-full h-full" />
          </div>
        ) : isKababjees ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <KababjeesLogo className="w-full h-full" />
          </div>
        ) : isOptp ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <OPTPLogo className="w-full h-full" />
          </div>
        ) : isHardees ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <HardeesLogo className="w-full h-full" />
          </div>
        ) : isTimmys ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <TimmysLogo className="w-full h-full" />
          </div>
        ) : isPapaJohns ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md border-2 border-white">
            <PapaJohnsLogo className="w-full h-full" />
          </div>
        ) : restaurant.logo ? (
          <div className="absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-xl overflow-hidden shadow-md bg-white border border-gray-100 p-0.5">
            <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
          </div>
        ) : null}

        {/* Top Badges */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
          {restaurant.isAd && (
            <span className="bg-gray-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">
              Ad
            </span>
          )}
          {restaurant.isNew && (
            <span className="bg-[#ff2b85] text-white text-[11px] font-bold px-2 py-0.5 rounded shadow-sm">
              New
            </span>
          )}
          
          {/* Favorite Heart Button */}
          <button
            type="button"
            onClick={(e) => onToggleFavorite(restaurant.id, e)}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm flex items-center justify-center text-gray-700 hover:text-[#ff2b85] transition-all transform hover:scale-110 active:scale-95"
            aria-label={`Add ${restaurant.name} to favorites`}
            title="Favorite"
          >
            <svg
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-[#ff2b85] text-[#ff2b85]' : 'fill-none stroke-current'
              }`}
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={isFavorite ? '#ff2b85' : 'none'}
              />
            </svg>
          </button>
        </div>

        {/* In-store price badge if present */}
        {restaurant.inStorePrice && (
          <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded shadow-sm">
            In-Store Price
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-3.5 flex flex-col flex-1 justify-between">
        <div>
          {/* Title Row + Super Restaurant Badge + Rating */}
          <div className="flex items-start justify-between gap-1.5 mb-1">
            <div className="flex items-center gap-1 min-w-0">
              {restaurant.isSuperRestaurant && (
                <span title="Super Restaurant" className="text-amber-500 flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8.58324 1.22858C8.44085 1.05244 8.22648 0.950073 7.99998 0.950073C7.77348 0.950073 7.5591 1.05244 7.41671 1.22858L6.44878 2.42599L4.9619 2.0262C4.74316 1.96739 4.50957 2.01058 4.32632 2.14372C4.14308 2.27685 4.02981 2.48567 4.01815 2.71187L3.9389 4.24952L2.501 4.80006C2.28947 4.88105 2.12587 5.0533 2.05588 5.26872C1.98588 5.48413 2.01699 5.71965 2.14052 5.9095L2.98021 7.20007L2.14052 8.49065C2.01699 8.6805 1.98588 8.91601 2.05588 9.13143C2.12587 9.34685 2.28947 9.51909 2.501 9.60008L3.9389 10.1506L4.01815 11.6883C4.02981 11.9145 4.14308 12.1233 4.32632 12.2564C4.50957 12.3896 4.74316 12.4328 4.9619 12.3739L6.44878 11.9742L7.41671 13.1716C7.5591 13.3477 7.77348 13.4501 7.99998 13.4501C8.22648 13.4501 8.44085 13.3477 8.58324 13.1716L9.55117 11.9742L11.0381 12.3739C11.2568 12.4328 11.4904 12.3896 11.6736 12.2564C11.8569 12.1233 11.9701 11.9145 11.9818 11.6883L12.0611 10.1506L13.499 9.60008C13.7105 9.51909 13.8741 9.34685 13.9441 9.13143C14.0141 8.91601 13.983 8.6805 13.8594 8.49065L13.0198 7.20007L13.8594 5.9095C13.983 5.71965 14.0141 5.48413 13.9441 5.26872C13.8741 5.0533 13.7105 4.88105 13.499 4.80006L12.0611 4.24952L11.9818 2.71187C11.9701 2.48567 11.8569 2.27685 11.6736 2.14372C11.4904 2.01058 11.2568 1.96739 11.0381 2.0262L9.55117 2.42599L8.58324 1.22858Z"
                    />
                  </svg>
                </span>
              )}
              <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate group-hover:text-[#ff2b85] transition-colors">
                {restaurant.name}
              </h3>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-xs flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 16 16" className="text-amber-500 fill-current">
                <path d="M7.88486 12.1954L4.88943 13.7787C4.64763 13.9065 4.34857 13.813 4.22145 13.5699C4.17083 13.4731 4.15336 13.3622 4.17175 13.2544L4.74383 9.90101C4.75759 9.82035 4.73099 9.73805 4.6727 9.68092L2.24935 7.30602C2.05588 7.11431 2.04973 6.79947 2.24041 6.6028C2.31634 6.52448 2.41583 6.47352 2.52348 6.45779L5.87247 5.96853C5.95302 5.95676 6.02265 5.9059 6.05868 5.83251L7.55639 2.78147C7.67729 2.53518 7.97388 2.43406 8.21885 2.55561C8.3164 2.60402 8.39535 2.6834 8.4435 2.78147L9.94121 5.83251C9.97723 5.9059 10.0469 5.95676 10.1274 5.96853L13.4764 6.45779C13.7467 6.49728 13.9341 6.74963 13.8948 7.02142C13.8791 7.12965 13.8284 7.22968 13.7505 7.30602L11.3272 9.68092C11.2689 9.73805 11.2423 9.82035 11.2561 9.90101L11.8281 13.2544C11.8743 13.5251 11.6935 13.7822 11.4242 13.8286C11.317 13.8471 11.2067 13.8296 11.1105 13.7787L8.11503 12.1954C8.04298 12.1573 7.95691 12.1573 7.88486 12.1954Z" />
              </svg>
              <span className="font-bold text-gray-900">{restaurant.rating}</span>
              <span className="text-gray-400 font-normal">({restaurant.reviewCount})</span>
            </div>
          </div>

          {/* Details Row: Time • Price • Cuisine */}
          <div className="flex items-center text-xs text-gray-500 gap-1.5 flex-wrap mb-1.5">
            <span>{restaurant.deliveryTime}</span>
            <span>•</span>
            <span className="font-medium text-gray-700">{restaurant.priceRange}</span>
            <span>•</span>
            <span className="truncate max-w-[140px]">{(restaurant.cuisines || []).join(', ')}</span>
          </div>

          {/* Delivery Fee Row */}
          <div className="flex items-center text-xs gap-1.5 text-gray-600 mb-2">
            <svg width="14" height="14" viewBox="0 0 16 16" className="text-gray-500 fill-current flex-shrink-0">
              <path fillRule="evenodd" clipRule="evenodd" d="M9.23752 3.28752C9.23752 3.95027 8.70027 4.48752 8.03752 4.48752C7.37478 4.48752 6.83752 3.95027 6.83752 3.28752C6.83752 2.62478 7.37478 2.08752 8.03752 2.08752C8.70027 2.08752 9.23752 2.62478 9.23752 3.28752ZM6.14386 9.14592C6.00445 8.96508 5.94904 8.72306 6.01506 8.48618L6.86505 5.43618C6.97625 5.03718 7.38985 4.80386 7.78886 4.91506C7.91357 4.94981 8.02209 5.01411 8.10897 5.09826L9.67246 6.11242L11.5377 6.11242C11.8829 6.11242 12.1627 6.39224 12.1627 6.73742C12.1627 7.0826 11.8829 7.36242 11.5377 7.36242H9.48751C9.3668 7.36242 9.24867 7.32746 9.14739 7.26177L8.10235 6.58391L7.63531 8.2598L9.66925 8.36322C9.87995 8.37393 10.071 8.49022 10.1773 8.67244C10.2837 8.85467 10.2909 9.07823 10.1965 9.26693L10.0965 9.46693L10.0947 9.47057L8.54468 12.5206C8.38829 12.8283 8.01206 12.951 7.70434 12.7946C7.39662 12.6382 7.27394 12.262 7.43032 11.9543L8.64567 9.56279L6.65576 9.46161C6.43443 9.45035 6.24586 9.32527 6.14386 9.14592ZM2.53752 4.68752C1.87478 4.68752 1.33752 5.22478 1.33752 5.88752V7.48752C1.33752 8.15027 1.87478 8.68752 2.53752 8.68752H4.13752C4.80027 8.68752 5.33752 8.15027 5.33752 7.48752V5.88752C5.33752 5.22478 4.80027 4.68752 4.13752 4.68752H2.53752ZM4.33752 10.5125C3.74382 10.5125 3.26252 10.9938 3.26252 11.5875C3.26252 12.1812 3.74382 12.6625 4.33752 12.6625C4.93123 12.6625 5.41252 12.1812 5.41252 11.5875C5.41252 10.9938 4.93123 10.5125 4.33752 10.5125ZM2.01252 11.5875C2.01252 10.3035 3.05346 9.26252 4.33752 9.26252C5.62159 9.26252 6.66252 10.3035 6.66252 11.5875C6.66252 12.8716 5.62159 13.9125 4.33752 13.9125C3.05346 13.9125 2.01252 12.8716 2.01252 11.5875ZM11.2625 11.5875C11.2625 10.9938 11.7438 10.5125 12.3375 10.5125C12.9312 10.5125 13.4125 10.9938 13.4125 11.5875C13.4125 12.1812 12.9312 12.6625 12.3375 12.6625C11.7438 12.6625 11.2625 12.1812 11.2625 11.5875ZM12.3375 9.26252C11.0535 9.26252 10.0125 10.3035 10.0125 11.5875C10.0125 12.8716 11.0535 13.9125 12.3375 13.9125C13.6216 13.9125 14.6625 12.8716 14.6625 11.5875C14.6625 10.3035 13.6216 9.26252 12.3375 9.26252Z" />
            </svg>
            {restaurant.originalDeliveryFee && restaurant.originalDeliveryFee > 0 && (
              <span className="line-through text-gray-400">
                RM {restaurant.originalDeliveryFee}
              </span>
            )}
            <span className="text-[#ff2b85] font-semibold">Free delivery</span>
          </div>
        </div>

        {/* Primary Deal Tag Badge */}
        {restaurant.dealTag && (
          <div className="pt-2 border-t border-gray-100 flex items-center gap-1 text-[#ff2b85] font-bold text-xs">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M6.65484 2.56705C7.3923 1.81115 8.60773 1.81115 9.34518 2.56705L9.39322 2.61629C9.74688 2.9788 10.2319 3.18322 10.7384 3.18322L10.9377 3.18322C11.9755 3.18322 12.8169 4.02447 12.8169 5.0622V5.26146C12.8169 5.76789 13.0213 6.25287 13.3839 6.60649L13.4331 6.65452C14.1891 7.3919 14.1891 8.6072 13.4331 9.34457L13.3839 9.39261C13.0213 9.74623 12.8169 10.2312 12.8169 10.7376V10.9369C12.8169 11.9746 11.9755 12.8159 10.9377 12.8159L10.7384 12.8159C10.2319 12.8159 9.74688 13.0203 9.39322 13.3828L9.34518 13.432C8.60773 14.188 7.3923 14.1879 6.65484 13.432L6.6068 13.3828C6.25314 13.0203 5.76811 12.8159 5.26163 12.8159L5.06235 12.8159C4.02451 12.8159 3.18316 11.9746 3.18316 10.9369L3.18316 10.7376C3.18316 10.2312 2.97872 9.74623 2.61618 9.39261L2.56693 9.34457C1.81094 8.6072 1.81094 7.3919 2.56693 6.65452L2.61618 6.60649C2.97872 6.25287 3.18316 5.76789 3.18316 5.26147L3.18316 5.0622C3.18316 4.02447 4.0245 3.18322 5.06235 3.18322L5.26163 3.18322C5.76811 3.18322 6.25314 2.9788 6.6068 2.61629L6.65484 2.56705ZM6.89645 5.89616C6.89645 6.44839 6.44873 6.89607 5.89644 6.89607C5.34415 6.89607 4.89643 5.89616 4.89643 5.89616C4.89643 5.34393 5.34415 4.89626 5.89644 4.89626C6.44873 4.89626 6.89645 5.34393 6.89645 5.89616Z" />
            </svg>
            <span>{restaurant.dealTag}</span>
          </div>
        )}
      </div>
    </div>
  );
};
