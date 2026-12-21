import { Restaurant, MenuItem } from '../types';

export const MAT_ROCK_MENU: MenuItem[] = [
  // Ala Carte
  {
    id: 'mr-1',
    name: 'Ala Carte Ayam',
    description: 'Signature crispy turmeric fried chicken (Ayam Goreng Kunyit) served with white rice, spicy sambal, and soy sauce.',
    price: 12.72,
    category: 'Ala Carte',
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1579721073/29e27093-d04c-4a4a-9f33-a35420c480d0.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-2',
    name: 'Ala Carte Daging',
    description: 'Crispy turmeric fried beef (Daging Goreng Kunyit) served with white rice, spicy sambal, and soy sauce.',
    price: 15.92,
    category: 'Ala Carte',
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1579721074/54b02b91-936a-49ef-b6de-175e19492733.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-3',
    name: 'Ala Carte Sotong',
    description: 'Crispy turmeric fried squid (Sotong Goreng Kunyit) served with white rice, spicy sambal, and soy sauce.',
    price: 18.80,
    category: 'Ala Carte',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1579721075/d613b935-f87c-4e47-a843-d4e92f307237.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-4',
    name: 'Ala Carte Udang',
    description: 'Crispy turmeric fried prawns (Udang Goreng Kunyit) served with white rice, spicy sambal, and soy sauce.',
    price: 19.12,
    category: 'Ala Carte',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1579721076/60598725-2df9-47d9-b477-d4b5756dcaaa.jpg?width=187.5&height=187.5'
  },

  // Combos
  {
    id: 'mr-5',
    name: 'Combo A',
    description: 'Ayam Goreng Kunyit set served with white rice, sambal, and drink.',
    price: 15.92,
    category: 'Combos',
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1584208469/b9365e75-304f-45ee-81f4-bd4ebd0f93a2.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-6',
    name: 'Combo B',
    description: 'Daging Goreng Kunyit set served with white rice, sambal, and drink.',
    price: 19.12,
    category: 'Combos',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1584208470/057dcf1c-c840-439a-9e43-0df1ed581bae.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-7',
    name: 'Combo C',
    description: 'Sotong Goreng Kunyit set served with white rice, sambal, and drink.',
    price: 21.52,
    category: 'Combos',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1584208471/70ef2d11-d6e8-4245-a968-7d56e9c069a5.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-8',
    name: 'Combo D',
    description: 'Udang Goreng Kunyit set served with white rice, sambal, and drink.',
    price: 21.52,
    category: 'Combos',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/oaxi/product/1584208472/0a926f12-f6c5-4312-b489-ba03aa033f15.jpg?width=187.5&height=187.5'
  },

  // Mixed Sets
  {
    id: 'mr-9',
    name: 'Ayam + Daging',
    description: 'Double mix of turmeric fried chicken and beef with white rice, sambal, and soy sauce.',
    price: 19.12,
    category: 'Mixed Sets',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1434965105.JPG?width=187.5&height=187.5'
  },
  {
    id: 'mr-10',
    name: 'Sotong + Udang',
    description: 'Seafood mix of turmeric fried squid and prawns with white rice, sambal, and soy sauce.',
    price: 20.00,
    category: 'Mixed Sets',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1434965104.JPG?width=187.5&height=187.5'
  },
  {
    id: 'mr-11',
    name: 'Ayam + Udang',
    description: 'Double mix of turmeric fried chicken and prawns with white rice, sambal, and soy sauce.',
    price: 20.00,
    category: 'Mixed Sets',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1434965106.JPG?width=187.5&height=187.5'
  },
  {
    id: 'mr-12',
    name: 'Ayam + Sotong',
    description: 'Double mix of turmeric fried chicken and squid with white rice, sambal, and soy sauce.',
    price: 20.00,
    category: 'Mixed Sets',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1434965107.JPG?width=187.5&height=187.5'
  },
  {
    id: 'mr-13',
    name: 'Daging + Sotong',
    description: 'Double mix of turmeric fried beef and squid with white rice, sambal, and soy sauce.',
    price: 20.00,
    category: 'Mixed Sets',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1476075835.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-14',
    name: 'Daging + Udang',
    description: 'Double mix of turmeric fried beef and prawns with white rice, sambal, and soy sauce.',
    price: 20.00,
    category: 'Mixed Sets',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1476075836.jpg?width=187.5&height=187.5'
  },

  // Beverages
  {
    id: 'mr-15',
    name: 'Teh Ais Kaw',
    description: 'Rich and creamy iced milk tea brewed extra strong.',
    price: 4.72,
    category: 'Beverages',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629091.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-16',
    name: 'Milo Ais Kaw',
    description: 'Extra rich and thick iced Milo chocolate malt drink.',
    price: 5.52,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629092.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-17',
    name: 'Nescafe Ais',
    description: 'Chilled iced Nescafe milk coffee.',
    price: 5.52,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629093.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-18',
    name: 'Sirap Bandung Ais',
    description: 'Refreshing chilled rose syrup drink with milk.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629094.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-19',
    name: 'Tea Ais',
    description: 'Classic iced milk tea.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629096.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-20',
    name: 'Tea O Ais',
    description: 'Chilled iced black tea.',
    price: 3.60,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629097.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-21',
    name: 'Milo Ais',
    description: 'Classic iced Milo chocolate malt drink.',
    price: 5.52,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629099.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-22',
    name: 'Milo O Ais',
    description: 'Chilled iced Milo without milk.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629100.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-23',
    name: 'Nescafe O Ais',
    description: 'Chilled iced black Nescafe coffee.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629102.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-24',
    name: 'Neslo Ais',
    description: 'Iced blend of Nescafe coffee and Milo chocolate malt.',
    price: 5.52,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629104.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-25',
    name: 'Sirap Ais',
    description: 'Chilled sweet rose syrup drink.',
    price: 3.60,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629106.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-26',
    name: 'Tea Panas',
    description: 'Classic hot milk tea.',
    price: 3.60,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629109.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-27',
    name: 'Milo Panas',
    description: 'Hot Milo chocolate malt drink.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629110.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-28',
    name: 'Nescafe Panas',
    description: 'Hot Nescafe milk coffee.',
    price: 4.72,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581629111.jpg?width=187.5&height=187.5'
  },

  // Add-ons
  {
    id: 'mr-29',
    name: 'Telur Mata',
    description: 'Sunny-side-up fried egg.',
    price: 2.80,
    category: 'Add-ons',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/566412124.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mr-30',
    name: 'Nasi Putih',
    description: 'Steamed white rice.',
    price: 3.12,
    category: 'Add-ons',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/566412122.JPG?width=187.5&height=187.5'
  }
];

export const MAT_ROCK_RESTAURANT: Restaurant = {
  id: 'mat-rock-special-ayam-goreng-kunyit',
  name: 'Mat Rock Special Ayam Goreng Kunyit',
  slug: 'mat-rock-special-ayam-goreng-kunyit',
  image: 'https://foodpanda.dhmedia.io/image/fd-my/LH/rqs4-listing.jpg?width=512&height=384&quality=45',
  logo: 'https://images.deliveryhero.io/image/fd-my/my-logos/cc3tm-logo.jpg',
  rating: 4.7,
  reviewCount: '2k+',
  deliveryTime: 'From 20 min',
  priceRange: '$' as const,
  cuisines: ['Malaysian', 'Ayam Goreng', 'Halal', 'Rice'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: '20% off',
  address: 'Kuala Lumpur',
  menu: MAT_ROCK_MENU
};
