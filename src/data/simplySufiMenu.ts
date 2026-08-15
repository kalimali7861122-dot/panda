import { Restaurant, MenuItem } from '../types';

export const SIMPLY_SUFI_MENU: MenuItem[] = [
  // Popular
  {
    id: 'sufi-pop-1',
    name: 'XPRS Spicy Chicken Burger',
    description: 'Crispy chicken fillet with spicy sauce and fresh lettuce.',
    price: 600,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12211702.jpg?width=220&height=220',
    popular: true,
    spicy: true,
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-pop-2',
    name: 'Drum Sticks',
    description: '5 Pcs of flavorful tender and juicy chicken drumsticks.',
    price: 850,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/86012558.jpg?width=220&height=220',
    popular: true,
    category: 'Bone in Chicken'
  },
  {
    id: 'sufi-pop-3',
    name: 'Royal Burger',
    description: 'XPRS Royal Burger with premium chicken patty.',
    price: 425,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/82532276.jpg?width=220&height=220',
    popular: true,
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-pop-4',
    name: 'Sufi Cola - 500ml',
    description: 'Refreshing Sufi Cola drink.',
    price: 110,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14948498.jpg?width=220&height=220',
    popular: true,
    category: 'Cold Beverages'
  },
  {
    id: 'sufi-pop-5',
    name: 'Chicken & Chips Deal',
    description: 'Chicken piece served with regular fries.',
    price: 500,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197018.jpg?width=220&height=220',
    popular: true,
    category: 'Exclusive Discounted Deals'
  },
  {
    id: 'sufi-pop-6',
    name: 'Chicken Piece (3 Pcs)',
    description: 'Extremely flavorful tender and juicy chicken pieces.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197039.jpg?width=220&height=220',
    popular: true,
    category: 'Bone in Chicken'
  },

  // Special Azadi Deal
  {
    id: 'sufi-azadi-1',
    name: 'Azadi Deal',
    description: 'One delicious Reshmi Wrap paired with a refreshing 500ml beverage of your choice.',
    price: 500,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/tkzo/product/5ce240b9-ef1e-4cdf-a9ba-979ba7e0e780.jpg?width=150&height=150',
    category: 'Special Azadi Deal'
  },

  // BBQ
  {
    id: 'sufi-bbq-1',
    name: 'Chicken Tikka Leg 1 Pc',
    description: 'Chicken Tikka Leg 1 Pc, Mint Raita, Mix Fresh Salad.',
    price: 735,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/65014809.jpg?width=150&height=150',
    category: 'BBQ'
  },
  {
    id: 'sufi-bbq-2',
    name: 'Chicken Seekh Kabab 4 Pcs',
    description: 'Seekh Kabab 4 Pc, Mint Raita, Mix Fresh Salad.',
    price: 780,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/65014811.jpg?width=150&height=150',
    category: 'BBQ'
  },
  {
    id: 'sufi-bbq-3',
    name: 'Chicken Reshmi Boti 4 Pc',
    description: 'Chicken Reshmi Boti 4 Pc, Mint Raita, Mix Fresh Salad.',
    price: 570,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/68338979.jpg?width=150&height=150',
    category: 'BBQ'
  },
  {
    id: 'sufi-bbq-4',
    name: 'Roghni Naan',
    description: 'XPRS Roghni Naan.',
    price: 220,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/65014816.jpg?width=150&height=150',
    category: 'BBQ'
  },

  // Xprs Burgers
  {
    id: 'sufi-b-1',
    name: 'XPRS Fish Burger',
    description: 'Deliciously fried fish fillet in a soft bun.',
    price: 789,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/44795306.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-2',
    name: 'Hot Shot Burger',
    description: 'A burst of exquisite flavor and crunch. The complete burger experience.',
    price: 340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/21774492.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-3',
    name: 'Crispy Chicken Burger',
    description: 'XPRS Crispy Chicken Burger.',
    price: 520,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197035.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-4',
    name: 'XPRS Chicken Burger',
    description: 'Classic chicken burger.',
    price: 529,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197033.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-5',
    name: 'XPRS Mighty Chicken Burger',
    description: 'Mighty Chicken Burger with extra fillet.',
    price: 544,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/22710166.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-6',
    name: 'Signature Chicken Burger',
    description: 'XPRS Signature Chicken Burger.',
    price: 710,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/37922890.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-7',
    name: 'Signature Mayo Chicken Burger',
    description: 'XPRS Signature Mayo Chicken Burger.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/35366608.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-8',
    name: 'Grilled Chicken Burger',
    description: 'Healthy grilled chicken burger.',
    price: 660,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/72364699.jpg?width=150&height=150',
    category: 'Xprs Burgers'
  },
  {
    id: 'sufi-b-9',
    name: 'Green Chilli Burger',
    description: 'Spicy Green Chilli Burger.',
    price: 400,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/78145156.jpg?width=150&height=150',
    spicy: true,
    category: 'Xprs Burgers'
  },

  // Fries
  {
    id: 'sufi-f-1',
    name: 'XPRS BBQ Fries',
    description: 'French fries loaded with BBQ sauce.',
    price: 470,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12198848.jpg?width=150&height=150',
    category: 'Fries'
  },
  {
    id: 'sufi-f-2',
    name: 'XPRS CURLY FRIES',
    description: 'Curls with Curves.',
    price: 495,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14736726.jpg?width=150&height=150',
    category: 'Fries'
  },

  // Xprs Classics
  {
    id: 'sufi-cl-1',
    name: 'Tender Nuggets',
    description: 'XPRS Tender Nuggets 6 Pcs.',
    price: 390,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/71925139.jpg?width=150&height=150',
    category: 'Xprs Classics'
  },
  {
    id: 'sufi-cl-2',
    name: 'Chicken Tenders',
    description: 'Chicken Tenders 3 Pcs.',
    price: 390,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/70290554.jpg?width=150&height=150',
    category: 'Xprs Classics'
  },
  {
    id: 'sufi-cl-3',
    name: 'Reshmi Samosa',
    description: 'XPRS Reshmi Samosa.',
    price: 290,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/83087595.jpg?width=150&height=150',
    category: 'Xprs Classics'
  },

  // Captain Kids Meal
  {
    id: 'sufi-kids-1',
    name: 'Captain Kids Meal With Chicken Burger',
    description: 'Chicken Burger with Regular Fries, Sufi Drink and Colour Pencils.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12257381.jpg?width=150&height=150',
    category: 'Captain Kids Meal'
  },
  {
    id: 'sufi-kids-2',
    name: 'Captain Kids Meal With Space Nuggets',
    description: '4 Pieces space nuggets with fries, drink and colour pencils.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197055.jpg?width=150&height=150',
    category: 'Captain Kids Meal'
  },
  {
    id: 'sufi-kids-3',
    name: 'Captain Kids Meal With Chicken Piece',
    description: 'Chicken piece with fries, drink and colour pencils.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197056.jpg?width=150&height=150',
    category: 'Captain Kids Meal'
  },
  {
    id: 'sufi-kids-4',
    name: 'Captain Kids Meal With Classic Nuggets',
    description: '4 Pieces classic nuggets with fries, drink and colour pencils.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197057.jpg?width=150&height=150',
    category: 'Captain Kids Meal'
  },

  // Cold Beverages
  {
    id: 'sufi-bv-1',
    name: 'Regular Drink',
    description: 'Refreshing PET Bottle.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/63345471.jpg?width=150&height=150',
    category: 'Cold Beverages'
  },
  {
    id: 'sufi-bv-2',
    name: 'Premium Drinking Water 500 Ml',
    description: 'Purified water through advanced multi-stage filtration.',
    price: 120,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/100942786.jpg?width=150&height=150',
    category: 'Cold Beverages'
  },
  {
    id: 'sufi-bv-3',
    name: 'Manta 500Ml Drink',
    description: 'Sufi Manta 500ml drink.',
    price: 110,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14948499.jpg?width=150&height=150',
    category: 'Cold Beverages'
  },
  {
    id: 'sufi-bv-4',
    name: 'Sufi Laman - 500 Ml',
    description: 'Laman 500 ml drink.',
    price: 110,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14948500.jpg?width=150&height=150',
    category: 'Cold Beverages'
  },

  // Bone in Chicken
  {
    id: 'sufi-bic-1',
    name: 'Spicy Chicken (9 Pieces)',
    description: '9 Pieces of crispy fried spicy chicken.',
    price: 2090,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12197038.jpg?width=150&height=150',
    spicy: true,
    category: 'Bone in Chicken'
  }
];

export const SIMPLY_SUFI_RESTAURANT: Restaurant = {
  id: 'im79',
  name: 'Simply Sufi',
  slug: 'simply-sufi-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/im79-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-pk/LH/im79-listing.jpg',
  rating: 4.4,
  reviewCount: '500+',
  deliveryTime: '20-30 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Fried Chicken'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Centaurus Mall, F-8, Islamabad',
  menu: SIMPLY_SUFI_MENU
};
