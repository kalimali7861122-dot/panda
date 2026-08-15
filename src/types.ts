export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image?: string;
  popular?: boolean;
  spicy?: boolean;
  category: string;
  options?: {
    name: string;
    choices: { name: string; price: number }[];
  }[];
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  image: string;
  rating: number;
  reviewCount: string;
  deliveryTime: string;
  priceRange: '$' | '$$' | '$$$';
  cuisines: string[];
  deliveryFee: number;
  originalDeliveryFee?: number;
  freeDeliveryFirstOrder: boolean;
  isAd?: boolean;
  isSuperRestaurant?: boolean;
  isNew?: boolean;
  inStorePrice?: boolean;
  dealTag?: string;
  dealVoucher?: string;
  address?: string;
  city?: string;
  isHomechef?: boolean;
  logo?: string;
  menu?: MenuItem[];
}

export interface Cuisine {
  id: string;
  name: string;
  image: string;
  code?: string;
}

export interface CartItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  menuItem: MenuItem;
  quantity: number;
  selectedOptions?: { [key: string]: string };
  itemTotal: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'on_the_way' | 'delivered' | 'win' | 'lose' | 'declined';
  createdAt: string;
  address: string;
  estimatedDeliveryTime: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCuisine: string | null;
  priceRange: string | null;
  minRating: number | null;
  superRestaurantOnly: boolean;
  dealsOnly: boolean;
  freeDeliveryOnly: boolean;
  maxDeliveryTime: number | null;
  sortBy: 'popular' | 'rating' | 'fastest' | 'price_low';
  serviceType: 'delivery' | 'pickup' | 'pandamart';
}

declare global {
  interface Window {
    fbq: (action: string, eventName: string, params?: Record<string, any>) => void;
  }
}
