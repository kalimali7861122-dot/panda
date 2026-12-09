import { Restaurant, MenuItem } from '../types';

const MCD_MY_IMG_BASE = 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/McDonaldsChainCode';

export const MCDONALDS_MENU: MenuItem[] = [
  // Promotions (22 items)
  {
    id: 'mcd-promo-1',
    name: 'Beef Prosperity Burger',
    description: 'Tender slices of beef in savory black pepper sauce with crisp onions and sesame seed bun.',
    price: 15.74,
    image: `${MCD_MY_IMG_BASE}/da35074824e5280ff49ab700f0f88cea.jpg?width=300`,
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-2',
    name: 'Beef Prosperity Burger Medium McValue Meal',
    description: 'Beef Prosperity Burger served with medium Fries and medium drink.',
    price: 20.45,
    image: `${MCD_MY_IMG_BASE}/00a8ea6e7850add56cf34820a9942f50.jpg?width=300`,
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-3',
    name: 'Beef Prosperity Burger Large McValue Meal',
    description: 'Beef Prosperity Burger served with large Fries and large drink.',
    price: 22.81,
    image: `${MCD_MY_IMG_BASE}/2c59b460a7c1ba6cd4a27f045e26afda.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-4',
    name: 'Double Beef Prosperity Burger',
    description: 'Double beef patties in black pepper sauce with onions.',
    price: 23.28,
    image: `${MCD_MY_IMG_BASE}/c79b9778303e2544047a330995cc9d7d.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-5',
    name: 'Double Beef Prosperity Burger Medium McValue Meal',
    description: 'Double Beef Prosperity Burger with medium fries and drink.',
    price: 28.00,
    image: `${MCD_MY_IMG_BASE}/d973f88fd3643a6497f565b584a82367.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-6',
    name: 'Double Beef Prosperity Burger Large McValue Meal',
    description: 'Double Beef Prosperity Burger with large fries and drink.',
    price: 30.36,
    image: `${MCD_MY_IMG_BASE}/b6d27687156564a0e443611a36712a1e.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-7',
    name: 'Chicken Prosperity Burger',
    description: 'Tender chicken patty in savory black pepper sauce with crisp onions.',
    price: 15.74,
    image: `${MCD_MY_IMG_BASE}/1170318668e48d7159f03e2ec28d29ed.jpg?width=300`,
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-8',
    name: 'Chicken Prosperity Burger Medium McValue Meal',
    description: 'Chicken Prosperity Burger with medium fries and drink.',
    price: 20.45,
    image: `${MCD_MY_IMG_BASE}/de7a9817c91452d416dc2f150ce3d4f5.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-9',
    name: 'Chicken Prosperity Burger Large McValue Meal',
    description: 'Chicken Prosperity Burger with large fries and drink.',
    price: 22.81,
    image: `${MCD_MY_IMG_BASE}/9c527d0d76d764f512984e66a077508b.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-10',
    name: 'Double Chicken Prosperity Burger',
    description: 'Double chicken patties in rich black pepper sauce.',
    price: 23.28,
    image: `${MCD_MY_IMG_BASE}/85529a57f5ccce417d3f1d143800209c.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-11',
    name: 'Double Chicken Prosperity Burger Medium McValue Meal',
    description: 'Double Chicken Prosperity Burger with medium fries and drink.',
    price: 28.00,
    image: `${MCD_MY_IMG_BASE}/7f332bcd45041372c6dd9d401f6b975a.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-12',
    name: 'Double Chicken Prosperity Burger Large McValue Meal',
    description: 'Double Chicken Prosperity Burger with large fries and drink.',
    price: 30.36,
    image: `${MCD_MY_IMG_BASE}/4fa18c29b1647a4a5fd4ee0b269f49f9.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-13',
    name: 'Medium Curly Fries',
    description: 'Golden seasoned curly fries (Medium).',
    price: 7.83,
    image: `${MCD_MY_IMG_BASE}/1209316c654e4dad3a2e10aef4774ab7.jpg?width=300`,
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-14',
    name: 'Large Curly Fries',
    description: 'Golden seasoned curly fries (Large).',
    price: 8.77,
    image: `${MCD_MY_IMG_BASE}/20704a05e5df6a8e3e6a786ef522e124.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-15',
    name: 'Chocolate Caramel Pretzel Deluxe Sundae',
    description: 'Rich vanilla soft serve with chocolate, caramel, and pretzel bits.',
    price: 10.66,
    image: `${MCD_MY_IMG_BASE}/c5df3cfcd50f545e7d7879469de87044.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-16',
    name: 'Prosperity McFizz',
    description: 'Refreshing citrus sparkling drink.',
    price: 7.08,
    image: `${MCD_MY_IMG_BASE}/7b512cb0470feb5d32d0d57f29831dc3.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-17',
    name: 'Large Prosperity McFizz',
    description: 'Large refreshing citrus sparkling drink.',
    price: 8.02,
    image: `${MCD_MY_IMG_BASE}/d584de0e63e49d324ffb771bdb1acf01.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-18',
    name: 'Prosperity McFizz McFloat',
    description: 'Prosperity McFizz topped with vanilla soft serve.',
    price: 8.49,
    image: `${MCD_MY_IMG_BASE}/23f43b0d9a0a01ef30be64567ba43172.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-19',
    name: 'Coke McFloat',
    description: 'Coca-Cola topped with creamy vanilla soft serve.',
    price: 7.08,
    image: `${MCD_MY_IMG_BASE}/9e1050c5f79684d0d60a0f402754a578.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-20',
    name: 'Coke Zero McFloat',
    description: 'Coke Zero with vanilla soft serve.',
    price: 7.08,
    image: `${MCD_MY_IMG_BASE}/f38ea9f67d4c918bbfea710d9abd0072.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-21',
    name: 'Sprite McFloat',
    description: 'Sprite with vanilla soft serve.',
    price: 7.08,
    image: `${MCD_MY_IMG_BASE}/c7b8f5eb638868b6f780faace2121a1c.jpg?width=300`,
    category: 'Promotions'
  },
  {
    id: 'mcd-promo-22',
    name: 'Fanta Grape McFloat',
    description: 'Fanta Grape with vanilla soft serve.',
    price: 7.08,
    image: `${MCD_MY_IMG_BASE}/9ec0f3f56624d41245b513fbdf12db46.jpg?width=300`,
    category: 'Promotions'
  },

  // Burgers (32 items)
  {
    id: 'mcd- burger-1',
    name: 'Chicken Prosperity Burger',
    description: 'Tender chicken patty in savory black pepper sauce with crisp onions.',
    price: 15.74,
    image: `${MCD_MY_IMG_BASE}/1170318668e48d7159f03e2ec28d29ed.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-2',
    name: 'Chicken Prosperity Burger Medium McValue Meal',
    description: 'Chicken Prosperity Burger with medium fries and drink.',
    price: 20.45,
    image: `${MCD_MY_IMG_BASE}/de7a9817c91452d416dc2f150ce3d4f5.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-3',
    name: 'Chicken Prosperity Burger Large McValue Meal',
    description: 'Chicken Prosperity Burger with large fries and drink.',
    price: 22.81,
    image: `${MCD_MY_IMG_BASE}/9c527d0d76d764f512984e66a077508b.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-4',
    name: 'Double Chicken Prosperity Burger',
    description: 'Double chicken patties in rich black pepper sauce.',
    price: 23.28,
    image: `${MCD_MY_IMG_BASE}/85529a57f5ccce417d3f1d143800209c.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-5',
    name: 'Double Chicken Prosperity Burger Medium McValue Meal',
    description: 'Double Chicken Prosperity Burger with medium fries and drink.',
    price: 28.00,
    image: `${MCD_MY_IMG_BASE}/7f332bcd45041372c6dd9d401f6b975a.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-6',
    name: 'Double Chicken Prosperity Burger Large McValue Meal',
    description: 'Double Chicken Prosperity Burger with large fries and drink.',
    price: 30.36,
    image: `${MCD_MY_IMG_BASE}/4fa18c29b1647a4a5fd4ee0b269f49f9.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-7',
    name: 'Spicy Chicken McDeluxe',
    description: 'Crispy spicy chicken patty with lettuce and special sauce.',
    price: 14.25,
    image: `${MCD_MY_IMG_BASE}/fd354f21467fab89dca925bfdbaccca6.jpg?width=300`,
    popular: true,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-8',
    name: 'Spicy Chicken McDeluxe Medium McValue Meal',
    description: 'Spicy Chicken McDeluxe with medium fries and drink.',
    price: 18.58,
    image: `${MCD_MY_IMG_BASE}/cedc1138723a408d8df1513698f91821.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-9',
    name: 'Spicy Chicken McDeluxe Large McValue Meal',
    description: 'Spicy Chicken McDeluxe with large fries and drink.',
    price: 20.94,
    image: `${MCD_MY_IMG_BASE}/876b295a331c2b688499224ec3950220.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-10',
    name: 'Double Spicy Chicken McDeluxe',
    description: 'Two crispy spicy chicken patties with lettuce and special sauce.',
    price: 23.21,
    image: `${MCD_MY_IMG_BASE}/de652ce6952b0cd5bb67915faba06840.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-11',
    name: 'Double Spicy Chicken McDeluxe Medium McValue Meal',
    description: 'Double Spicy Chicken McDeluxe with medium fries and drink.',
    price: 27.55,
    image: `${MCD_MY_IMG_BASE}/b581e01663940ec3d32ff545643d79b0.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-12',
    name: 'Double Spicy Chicken McDeluxe Large McValue Meal',
    description: 'Double Spicy Chicken McDeluxe with large fries and drink.',
    price: 29.91,
    image: `${MCD_MY_IMG_BASE}/c3f868806fa9382d4a72651688847a06.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-13',
    name: 'Ayam Combo F: 1pc Ayam Goreng McD + Spicy Chicken McDeluxe + Coleslaw/Whipped Potato',
    description: 'Combo featuring 1pc Ayam Goreng McD and Spicy Chicken McDeluxe.',
    price: 21.60,
    image: `${MCD_MY_IMG_BASE}/8472b01abd614a28559325115cd64fb3.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-14',
    name: 'Regular Chicken McDeluxe (Non-Spicy)',
    description: 'Tender chicken patty with lettuce and mayonnaise.',
    price: 14.25,
    image: `${MCD_MY_IMG_BASE}/971aad8d5f2f44f211b3145e8b2853fb.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-15',
    name: 'Regular Chicken McDeluxe (Non-Spicy) Medium McValue Meal',
    description: 'Regular Chicken McDeluxe with medium fries and drink.',
    price: 18.58,
    image: `${MCD_MY_IMG_BASE}/cbf5ca948e507af0dcbdb5735798796d.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-16',
    name: 'Regular Chicken McDeluxe (Non-Spicy) Large McValue Meal',
    description: 'Regular Chicken McDeluxe with large fries and drink.',
    price: 20.94,
    image: `${MCD_MY_IMG_BASE}/d0d4dd3643a5fbe7dfb500571fa4369c.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-17',
    name: 'Double Regular Chicken McDeluxe (Non-Spicy)',
    description: 'Double non-spicy chicken patties with lettuce and mayo.',
    price: 23.21,
    image: `${MCD_MY_IMG_BASE}/b661bd617b58b079682eda3480351536.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-18',
    name: 'Double Regular Chicken McDeluxe (Non-Spicy) Medium McValue Meal',
    description: 'Double Regular Chicken McDeluxe with medium fries and drink.',
    price: 27.55,
    image: `${MCD_MY_IMG_BASE}/95a4a631178ce02678a188d121847877.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-19',
    name: 'Double Regular Chicken McDeluxe (Non-Spicy) Large McValue Meal',
    description: 'Double Regular Chicken McDeluxe with large fries and drink.',
    price: 29.91,
    image: `${MCD_MY_IMG_BASE}/7a7f4b0599e700bc149ca1aa8d07dc3b.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-20',
    name: 'McChicken',
    description: 'Classic chicken burger with lettuce and tangy mayo.',
    price: 9.76,
    image: `${MCD_MY_IMG_BASE}/a13469f3870b8fd77d6a8a757c5eded2.jpg?width=300`,
    popular: true,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-21',
    name: 'McChicken Medium McValue Meal',
    description: 'McChicken with medium fries and drink.',
    price: 14.29,
    image: `${MCD_MY_IMG_BASE}/ef11a0f2ec2afcf9a6a870ff5701e3b1.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-22',
    name: 'McChicken Large McValue Meal',
    description: 'McChicken with large fries and drink.',
    price: 16.65,
    image: `${MCD_MY_IMG_BASE}/59cb7865c5d405b4371cf51d8968ecf2.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-23',
    name: 'Double McChicken',
    description: 'Two chicken patties with lettuce and mayo.',
    price: 14.95,
    image: `${MCD_MY_IMG_BASE}/f4741374c1b2010ba4c68e591b8063d7.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-24',
    name: 'Double McChicken Medium McValue Meal',
    description: 'Double McChicken with medium fries and drink.',
    price: 19.48,
    image: `${MCD_MY_IMG_BASE}/8c7496016bce9b374dbcad6b22690271.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-25',
    name: 'Double McChicken Large McValue Meal',
    description: 'Double McChicken with large fries and drink.',
    price: 21.84,
    image: `${MCD_MY_IMG_BASE}/435b3eb4f7e09e837707d8ae6c5313ad.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-26',
    name: 'Chicken Burger',
    description: 'Simple and satisfying chicken burger.',
    price: 8.92,
    image: `${MCD_MY_IMG_BASE}/352466e513da0b0f9c6dd99f47f2a440.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-27',
    name: 'Chicken Burger Small McValue Meal',
    description: 'Chicken Burger with small fries and drink.',
    price: 10.33,
    image: `${MCD_MY_IMG_BASE}/c3e55b3416d55ea2c19724f717027776.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-28',
    name: 'Chicken Burger Medium McValue Meal',
    description: 'Chicken Burger with medium fries and drink.',
    price: 12.69,
    image: `${MCD_MY_IMG_BASE}/f741fbe34751a4884bc62b60ba73d6a5.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-29',
    name: 'Chicken Burger Large McValue Meal',
    description: 'Chicken Burger with large fries and drink.',
    price: 15.05,
    image: `${MCD_MY_IMG_BASE}/9a8f7c8c5ccb6d117af85d8505951b0d.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-30',
    name: 'Double Chicken Burger',
    description: 'Double chicken patties in a bun.',
    price: 13.16,
    image: `${MCD_MY_IMG_BASE}/49b2ab259cedd45790e02290851b14e9.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-31',
    name: 'Double Chicken Burger Medium McValue Meal',
    description: 'Double Chicken Burger with medium fries and drink.',
    price: 16.93,
    image: `${MCD_MY_IMG_BASE}/440d5875aa1c72ddfdf7bb9c5072097e.jpg?width=300`,
    category: 'Burgers'
  },
  {
    id: 'mcd-burger-32',
    name: 'Double Chicken Burger Large McValue Meal',
    description: 'Double Chicken Burger with large fries and drink.',
    price: 19.29,
    image: `${MCD_MY_IMG_BASE}/440d5875aa1c72ddfdf7bb9c5072097e.jpg?width=300`,
    category: 'Burgers'
  }
];

export const MCDONALDS_RESTAURANT: Restaurant = {
  id: 'mcd',
  name: 'McDonald\'s',
  slug: 'mcdonalds-kuala-lumpur',
  image: 'https://alvinology.com/wp-content/uploads/2021/01/McDonalds-foodpanda.jpg',
  logo: 'https://images.deliveryhero.io/image/fd-pk/LH/mcd-listing.jpg',
  rating: 4.8,
  reviewCount: '10000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Beverages'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: MCDONALDS_MENU
};
