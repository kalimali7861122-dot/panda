import { Restaurant, MenuItem } from '../types';

export const NASI_LEMAK_SALEHA_MENU: MenuItem[] = [
  // Nasi Lemak
  {
    id: 'nls-1',
    name: 'Nasi Lemak Rendang Daging',
    description: 'Fragrant coconut milk rice served with tender beef rendang, spicy sambal, anchovies, peanuts, cucumber, and egg.',
    price: 14.87,
    category: 'Nasi Lemak',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419164529.jpg?width=128&height=128'
  },
  {
    id: 'nls-2',
    name: 'Nasi Lemak Paru Goreng',
    description: 'Fragrant nasi lemak served with crispy spiced fried beef lung, signature sambal, and classic condiments.',
    price: 14.87,
    category: 'Nasi Lemak',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419164550.jpg?width=128&height=128'
  },
  {
    id: 'nls-3',
    name: 'Nasi Lemak Ayam Merah',
    description: 'Fragrant nasi lemak paired with chicken cooked in rich sweet and spicy tomato chili sauce.',
    price: 14.87,
    category: 'Nasi Lemak',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419164528.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-4',
    name: 'Nasi Lemak Telur Mata',
    description: 'Classic fragrant nasi lemak topped with a sunny-side-up fried egg, sambal, anchovies, and peanuts.',
    price: 7.59,
    category: 'Nasi Lemak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419164551.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-5',
    name: 'Nasi Lemak Sambal Sotong',
    description: 'Fragrant nasi lemak served with spicy squid sambal and traditional sides.',
    price: 14.87,
    category: 'Nasi Lemak',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419436255.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-6',
    name: 'Nasi Lemak Burung Puyuh',
    description: 'Fragrant nasi lemak served with crispy spiced fried quail and signature sambal.',
    price: 13.43,
    category: 'Nasi Lemak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1537785534.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-7',
    name: 'Nasi Lemak Daun Pisang - 10 PCS',
    description: '10 packs of traditional banana leaf-wrapped nasi lemak with sambal, egg, anchovies, and peanuts.',
    price: 37.83,
    category: 'Nasi Lemak',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1421154509.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-8',
    name: 'Nasi Lemak Daun Pisang - 5 PCS',
    description: '5 packs of traditional banana leaf-wrapped nasi lemak with sambal, egg, anchovies, and peanuts.',
    price: 22.02,
    category: 'Nasi Lemak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1421154879.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-9',
    name: 'Nasi Lemak Daun Pisang - 3 PCS',
    description: '3 packs of traditional banana leaf-wrapped nasi lemak with sambal, egg, anchovies, and peanuts.',
    price: 12.67,
    category: 'Nasi Lemak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1421155090.jpg?width=187.5&height=187.5'
  },

  // Nasi Ayam
  {
    id: 'nls-10',
    name: 'Nasi Ayam Hainanese Roasted',
    description: 'Fragrant Hainanese chicken rice served with tender roasted chicken, chili sauce, and clear soup.',
    price: 12.67,
    category: 'Nasi Ayam',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165894.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-11',
    name: 'Nasi Ayam Saleha Combo For 2',
    description: 'Signature Nasi Ayam Saleha combo meal portioned for 2.',
    price: 23.28,
    category: 'Nasi Ayam',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419179092.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-12',
    name: 'Nasi Ayam Saleha Combo For 4',
    description: 'Signature Nasi Ayam Saleha family combo meal portioned for 4.',
    price: 46.66,
    category: 'Nasi Ayam',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419179093.jpg?width=187.5&height=187.5'
  },

  // Noodles & Laksa
  {
    id: 'nls-13',
    name: 'Laksa Lemak Siam',
    description: 'Creamy Siamese-style coconut laksa broth with rice noodles, fish, herbs, and fresh garnishes.',
    price: 12.32,
    category: 'Noodles & Laksa',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/1531223040.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-14',
    name: 'Penang Char Kuey Teow Udang',
    description: 'Wok-fried flat rice noodles with prawns, bean sprouts, chives, and egg.',
    price: 10.12,
    category: 'Noodles & Laksa',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165877.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-15',
    name: 'Penang Asam Laksa',
    description: 'Tangy and spicy tamarind fish broth with thick rice noodles, pineapple, mint, and cucumber.',
    price: 12.32,
    category: 'Noodles & Laksa',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165890.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-16',
    name: 'Bihun Sup Utara',
    description: 'Northern-style spiced clear beef soup with rice vermicelli and red chili sambal.',
    price: 12.32,
    category: 'Noodles & Laksa',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165891.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-17',
    name: 'Mee Kari Nyonya',
    description: 'Rich and aromatic Nyonya curry noodle soup with tofu puffs, egg, and fresh toppings.',
    price: 12.32,
    category: 'Noodles & Laksa',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165892.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-18',
    name: 'Mee Rebus Johor',
    description: 'Yellow noodles in thick savory sweet-potato gravy topped with boiled egg, fried shallots, and green chili.',
    price: 12.32,
    category: 'Noodles & Laksa',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419165893.jpg?width=187.5&height=187.5'
  },

  // Rojak
  {
    id: 'nls-19',
    name: 'Rojak',
    description: 'Traditional Malaysian rojak with crispy fritters, tofu, cucumber, and thick peanut sauce.',
    price: 8.93,
    category: 'Rojak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542604282.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-20',
    name: 'Rojak Mee',
    description: 'Classic rojak tossed with yellow noodles and rich savory peanut gravy.',
    price: 10.63,
    category: 'Rojak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542765957.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-21',
    name: 'Rojak Sotong',
    description: 'Classic rojak served with tender squid and thick savory peanut sauce.',
    price: 10.63,
    category: 'Rojak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542765962.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-22',
    name: 'Rojak Mee Sotong',
    description: 'Rojak with yellow noodles and tender squid coated in savory peanut gravy.',
    price: 11.47,
    category: 'Rojak',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542767803.jpg?width=187.5&height=187.5'
  },

  // Cendol & Desserts
  {
    id: 'nls-23',
    name: 'Cendol',
    description: 'Shaved ice dessert with pandan jelly noodles, coconut milk, and gula melaka syrup.',
    price: 4.67,
    category: 'Cendol & Desserts',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542627847.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-24',
    name: 'Cendol Pulut',
    description: 'Classic cendol topped with sweet glutinous rice.',
    price: 5.10,
    category: 'Cendol & Desserts',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542768172.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-25',
    name: 'Cendol Jagung',
    description: 'Classic cendol topped with sweet creamed corn.',
    price: 5.10,
    category: 'Cendol & Desserts',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542768241.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-26',
    name: 'Cendol Kacang',
    description: 'Classic cendol topped with sweetened red beans.',
    price: 5.10,
    category: 'Cendol & Desserts',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542768344.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-27',
    name: 'Cendol Special',
    description: 'Loaded cendol with glutinous rice, sweet corn, and red beans in coconut milk and gula melaka.',
    price: 6.63,
    category: 'Cendol & Desserts',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1542768575.jpg?width=187.5&height=187.5'
  },

  // Beverages
  {
    id: 'nls-28',
    name: '100 Plus',
    description: 'Chilled isotonic drink.',
    price: 2.55,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419178979.jpg?width=187.5&height=187.5'
  },
  {
    id: 'nls-29',
    name: 'F&N Mineral Water',
    description: 'Refreshing bottled mineral water.',
    price: 2.13,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1419178952.jpg?width=187.5&height=187.5'
  }
];

export const NASI_LEMAK_SALEHA_RESTAURANT: Restaurant = {
  id: 'nasi-lemak-saleha',
  name: 'Nasi Lemak Saleha',
  slug: 'nasi-lemak-saleha',
  image: 'https://images.deliveryhero.io/image/fd-my/LH/m9sa-hero.jpg',
  logo: 'https://s3-ap-southeast-1.amazonaws.com/v3-live.image.oddle.me/product/NasiLemakDagingRendang15OFF43e147.jpg',
  rating: 4.8,
  reviewCount: '3k+',
  deliveryTime: 'From 20 min',
  priceRange: '$' as const,
  cuisines: ['Malaysian', 'Nasi Lemak', 'Halal', 'Local Food'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: '15% off',
  address: 'Kuala Lumpur',
  menu: NASI_LEMAK_SALEHA_MENU
};
