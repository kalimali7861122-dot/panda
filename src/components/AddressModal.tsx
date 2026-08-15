import React, { useState } from 'react';
import { X, MapPin, Search, Check, Building2, Globe } from 'lucide-react';
import { ISLAMABAD_ADDRESSES, PAKISTAN_CITIES } from '../data/foodpandaData';
import { GPSMap } from './GPSMap';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAddress: string;
  currentCity: string;
  onSelectAddress: (city: string, address: string) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  currentAddress,
  currentCity,
  onSelectAddress
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [customInput, setCustomInput] = useState('');
  const [selectedCity, setSelectedCity] = useState(currentCity);
  const [view, setView] = useState<'address' | 'city'>('address');

  if (!isOpen) return null;

  const filteredAddresses = ISLAMABAD_ADDRESSES.map(addr => {
    // Replace "Islamabad" with the currently selected city for display and selection
    return addr.replace(/Islamabad/g, selectedCity);
  }).filter(addr =>
    addr.toLowerCase().includes(searchInput.toLowerCase())
  );

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      onSelectAddress(selectedCity, customInput.trim());
      onClose();
    }
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setView('address');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative flex flex-col border border-gray-100">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-pink-50 text-[#ff2b85] flex items-center justify-center">
              {view === 'address' ? <MapPin className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                {view === 'address' ? 'Choose Delivery Address' : 'Select Your City'}
              </h2>
              <p className="text-xs text-gray-500">
                {view === 'address' ? `Current City: ${selectedCity}` : 'Find your area in Pakistan'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {view === 'city' ? (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {PAKISTAN_CITIES.map(city => (
                <button
                  key={city}
                  onClick={() => handleCitySelect(city)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                    selectedCity === city 
                      ? 'border-[#ff2b85] bg-pink-50 text-[#ff2b85] font-bold' 
                      : 'border-gray-100 hover:border-pink-200 hover:bg-pink-50/30 text-gray-700'
                  }`}
                >
                  <span className="text-sm">{city}</span>
                  {selectedCity === city && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex gap-2">
              <button 
                onClick={() => setView('city')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-xs font-bold"
              >
                <Building2 className="w-3.5 h-3.5" />
                {selectedCity}
              </button>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search sector, street..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-[#ff2b85]"
                />
              </div>
            </div>

            {/* Live Map Pin Location with GPS coordinates */}
            <GPSMap
              selectedCity={selectedCity}
              searchQuery={searchInput}
              onConfirmCoordinates={(lat, lng, formattedAddress) => {
                onSelectAddress(selectedCity, formattedAddress);
                onClose();
              }}
            />

            {/* Custom Specific Street address form */}
            <form onSubmit={handleCustomSubmit} className="pt-3 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Or enter custom street address
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="House / Office / Apt, Sector..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#ff2b85]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold text-xs shadow-sm transition-colors"
                >
                  Set
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
