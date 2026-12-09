import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, RefreshCw, Compass, ShieldAlert, Check, Search, MapPinCheck } from 'lucide-react';

interface GPSMapProps {
  selectedCity: string;
  searchQuery: string;
  onConfirmCoordinates: (lat: number, lng: number, formattedAddress: string) => void;
}

const CITY_COORDINATES: { [key: string]: { lat: number; lng: number } } = {
  'Kuala Lumpur': { lat: 3.1390, lng: 101.6869 },
  'George Town': { lat: 5.4141, lng: 100.3288 },
  'Ipoh': { lat: 4.5975, lng: 101.0901 },
  'Malacca': { lat: 2.1896, lng: 102.2501 },
  'Johor Bahru': { lat: 1.4927, lng: 103.7414 },
  'Kota Kinabalu': { lat: 5.9804, lng: 116.0735 },
  'Kuching': { lat: 1.5533, lng: 110.3592 },
  'Kota Bharu': { lat: 6.1254, lng: 102.2381 },
  'Miri': { lat: 4.3995, lng: 113.9914 },
  'Kuala Terengganu': { lat: 5.3296, lng: 103.1370 },
  'Putrajaya': { lat: 2.9264, lng: 101.6964 },
  'Kuantan': { lat: 3.8077, lng: 103.3260 },
  'Petaling Jaya': { lat: 3.1073, lng: 101.6067 },
  'Alor Setar': { lat: 6.1248, lng: 100.3678 },
  'Sandakan': { lat: 5.8402, lng: 118.1179 },
  'Seremban': { lat: 2.7258, lng: 101.9424 },
  'Semporna': { lat: 4.4818, lng: 118.6112 },
  'Batu Ferringhi': { lat: 5.4697, lng: 100.2463 },
  'Taiping': { lat: 4.8519, lng: 100.7417 },
  'Port Dickson': { lat: 2.5225, lng: 101.7963 }
};

interface SearchSuggestion {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

export const GPSMap: React.FC<GPSMapProps> = ({ selectedCity, searchQuery, onConfirmCoordinates }) => {
  const defaultCoords = CITY_COORDINATES[selectedCity] || { lat: 3.1390, lng: 101.6869 };
  const [coords, setCoords] = useState<{ lat: number; lng: number }>(defaultCoords);
  const [resolvedAddress, setResolvedAddress] = useState<string>('');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'acquiring' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  
  // Search state
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Trigger GPS retrieval on component mount
  useEffect(() => {
    acquireGPSLocation();
  }, [selectedCity]);

  // Debounced search when searchQuery changes
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 3) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(() => {
      performGeocodeSearch(searchQuery);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCity]);

  // Handle reverse geocoding on coordinates change to resolve human-readable labels
  useEffect(() => {
    const timer = setTimeout(() => {
      performReverseGeocode(coords.lat, coords.lng);
    }, 800);

    return () => clearTimeout(timer);
  }, [coords]);

  // Handle iframe messages (when user pans the map, update coordinates)
  useEffect(() => {
    const handleMapMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'PIN_MOVED') {
        const { lat, lng } = event.data;
        setCoords({ lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) });
      }
    };
    window.addEventListener('message', handleMapMessage);
    return () => window.removeEventListener('message', handleMapMessage);
  }, []);

  const performGeocodeSearch = async (query: string) => {
    setIsSearching(true);
    try {
      // Append city and country context to secure highly accurate and relevant local results
      const fullQuery = `${query}, ${selectedCity}, Malaysia`;
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullQuery)}&limit=5`,
        { headers: { 'Accept-Language': 'en' } }
      );
      if (response.ok) {
        const data = await response.json();
        setSuggestions(data);
        setShowDropdown(data.length > 0);
      }
    } catch (err) {
      console.error('Geocoding search failed:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const performReverseGeocode = async (lat: number, lng: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
        { headers: { 'Accept-Language': 'en' } }
      );
      if (response.ok) {
        const data = await response.json();
        if (data && data.display_name) {
          // Format the display name to be more elegant and brief
          const parts = data.display_name.split(',');
          // Take the primary street/landmark name and area
          const friendly = parts.slice(0, 3).map((p: string) => p.trim()).join(', ');
          setResolvedAddress(friendly);
        }
      }
    } catch (err) {
      console.error('Reverse geocoding failed:', err);
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    const newCoords = {
      lat: Number(parseFloat(suggestion.lat).toFixed(6)),
      lng: Number(parseFloat(suggestion.lon).toFixed(6))
    };
    setCoords(newCoords);
    setResolvedAddress(suggestion.display_name.split(',').slice(0, 3).join(', '));
    setShowDropdown(false);
    updateIframeCoords(newCoords.lat, newCoords.lng);
  };

  const acquireGPSLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus('error');
      setErrorMessage('Geolocation is not supported by your browser.');
      return;
    }

    setGpsStatus('acquiring');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = {
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6))
        };
        setCoords(newCoords);
        setGpsStatus('success');
        updateIframeCoords(newCoords.lat, newCoords.lng);
      },
      (error) => {
        setGpsStatus('error');
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setErrorMessage('GPS access denied. Using city default coordinates.');
            break;
          case error.POSITION_UNAVAILABLE:
            setErrorMessage('GPS position unavailable. Using city default coordinates.');
            break;
          case error.TIMEOUT:
            setErrorMessage('GPS request timed out. Using city default coordinates.');
            break;
          default:
            setErrorMessage('Failed to acquire location. Using city defaults.');
        }
        setCoords(defaultCoords);
        updateIframeCoords(defaultCoords.lat, defaultCoords.lng);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  const updateIframeCoords = (lat: number, lng: number) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_COORDS', lat, lng }, '*');
    }
  };

  const handleConfirm = () => {
    const label = resolvedAddress || `GPS [${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}]`;
    onConfirmCoordinates(coords.lat, coords.lng, label);
  };

  // HTML source doc featuring a fixed center crosshair/pin structure that is pixel-perfect
  const mapHtmlSrcDoc = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
      <style>
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; font-family: sans-serif; }
        #map { width: 100%; height: 100%; z-index: 1; }
        
        /* Floating center pin matching standard premium ride-hailing/delivery designs */
        #center-pin-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -100%);
          z-index: 9999;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        #center-pin-icon {
          width: 32px;
          height: 40px;
          background-image: url('data:image/svg+xml;utf8,<svg width="32" height="40" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.37 0 0 5.37 0 12C0 21 12 30 12 30C12 30 24 21 24 12C24 5.37 18.63 0 12 0Z" fill="%23ff2b85"/><circle cx="12" cy="12" r="5" fill="white"/></svg>');
          background-size: contain;
          background-repeat: no-repeat;
          /* Slight animation when the map shifts/settles */
          transition: transform 0.15s ease-out;
        }
        #center-shadow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 14px;
          height: 5px;
          background: rgba(0,0,0,0.25);
          border-radius: 50%;
          z-index: 9998;
          pointer-events: none;
        }
        
        .leaflet-bar { border: none !important; box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important; }
        .leaflet-bar a { background-color: #ffffff !important; color: #ff2b85 !important; border-bottom: 1px solid #f3f4f6 !important; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <div id="center-shadow"></div>
      <div id="center-pin-container">
        <div id="center-pin-icon"></div>
      </div>
      <script>
        var map = L.map('map', {
          zoomControl: true,
          attributionControl: false
        }).setView([${coords.lat}, ${coords.lng}], 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19
        }).addTo(map);

        var isDragging = false;
        var pinIconEl = document.getElementById('center-pin-icon');

        map.on('movestart', function() {
          isDragging = true;
          // Hover the pin slightly during panning/dragging for realistic feel
          pinIconEl.style.transform = 'translateY(-8px) scale(1.05)';
        });

        // Report centered pin location coordinates whenever map drag/zoom finishes
        map.on('moveend', function () {
          isDragging = false;
          pinIconEl.style.transform = 'translateY(0) scale(1)';
          var center = map.getCenter();
          window.parent.postMessage({ type: 'PIN_MOVED', lat: center.lat, lng: center.lng }, '*');
        });

        // Communication channel from parent React updates
        window.addEventListener('message', function(event) {
          if (event.data && event.data.type === 'UPDATE_COORDS') {
            var newLatLng = L.latLng(event.data.lat, event.data.lng);
            map.setView(newLatLng, 15);
          }
        });
      </script>
    </body>
    </html>
  `;

  return (
    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col gap-3 relative">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-[#ff2b85]" />
          Drag Map to Pinpoint
        </span>

        <button
          onClick={acquireGPSLocation}
          disabled={gpsStatus === 'acquiring'}
          className="flex items-center gap-1 text-[11px] font-bold text-[#ff2b85] hover:text-[#e02075] transition-colors bg-pink-50/50 hover:bg-pink-50 px-2 py-1 rounded-lg focus:outline-none disabled:opacity-50"
          title="Locate via GPS"
        >
          <RefreshCw className={`w-3 h-3 ${gpsStatus === 'acquiring' ? 'animate-spin' : ''}`} />
          {gpsStatus === 'acquiring' ? 'Locating...' : 'GPS Auto-Center'}
        </button>
      </div>

      {/* Real-time Address Suggestions Dropdown from input query */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-12 left-4 right-4 bg-white border border-gray-100 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto animate-fade-in divide-y divide-gray-50">
          {suggestions.map((item) => (
            <button
              key={item.place_id}
              onClick={() => handleSuggestionClick(item)}
              className="w-full text-left px-3.5 py-2.5 hover:bg-pink-50/40 text-xs text-gray-700 transition-colors flex items-center gap-2"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ff2b85] flex-shrink-0" />
              <span className="truncate font-medium">{item.display_name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Geolocation alerts */}
      {gpsStatus === 'error' && (
        <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-50 text-amber-800 text-xs border border-amber-100 animate-fade-in">
          <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span className="leading-tight">{errorMessage}</span>
        </div>
      )}

      {/* Interactive Map Iframe Container with fixed center marker design */}
      <div className="w-full h-48 sm:h-52 rounded-xl overflow-hidden relative border border-gray-200/80 bg-gray-100 shadow-sm hidden">
        <iframe
          ref={iframeRef}
          srcDoc={mapHtmlSrcDoc}
          title="GPS Map Center Pin"
          className="w-full h-full border-none hidden"
          sandbox="allow-scripts"
        />

        {/* Dynamic Loading Overlay */}
        {(gpsStatus === 'acquiring' || isSearching) && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-xs flex flex-col items-center justify-center gap-2 z-10">
            <div className="w-7 h-7 rounded-full border-2 border-[#ff2b85] border-t-transparent animate-spin" />
            <p className="text-xs font-bold text-[#ff2b85]">
              {isSearching ? 'Searching location...' : 'Acquiring GPS location...'}
            </p>
          </div>
        )}
      </div>

      {/* Resolved Address and Confirmation Action Panel */}
      <div className="bg-white border border-gray-100 rounded-xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 text-xs text-gray-700 font-medium w-full sm:max-w-xs">
          <div className="bg-pink-50 text-[#ff2b85] p-2 rounded-lg flex-shrink-0">
            <MapPinCheck className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pin drop Address</p>
            <p className="font-semibold text-gray-800 truncate">
              {resolvedAddress || 'Panned target point'}
            </p>
            <p className="font-mono text-[9px] text-gray-400 mt-0.5">
              {coords.lat.toFixed(5)}°, {coords.lng.toFixed(5)}°
            </p>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#ff2b85] hover:bg-[#e02075] text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 flex-shrink-0"
        >
          <Check className="w-3.5 h-3.5" />
          Confirm location
        </button>
      </div>
    </div>
  );
};
