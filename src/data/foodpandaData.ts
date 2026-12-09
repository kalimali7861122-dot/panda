import { Cuisine, Restaurant, MenuItem } from '../types';
import { MCDONALDS_RESTAURANT } from './mcdonaldsMenu';

import { BURGER_KING_RESTAURANT } from "./burgerKingMenu";
import { DOMINOS_RESTAURANT } from "./dominosMenu";
import { STARBUCKS_RESTAURANT } from "./starbucksMenu";
import { PIZZA_HUT_RESTAURANT } from "./pizzaHutMenu";
import { MARRYBROWN_RESTAURANT } from "./marrybrownMenu";
import { KFC_RESTAURANT } from "./kfcMenu";
import wokoListingImg from "../assets/images/regenerated_image_1796112503680.png";

export const CUISINES_DATA: Cuisine[] = [
  { id: '86', name: 'Fast Food', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/86.png', code: '86' },
  { id: '73', name: 'Pizza', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/73.png', code: '73' },
  { id: '193', name: 'Biryani', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/193.png', code: '193' },
  { id: '139', name: 'Pakistani', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/139.png', code: '139' },
  { id: '85', name: 'Burgers', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/85.png', code: '85' },
  { id: '258', name: 'Halwa Puri', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/258.png', code: '258' },
  { id: '259', name: 'Paratha', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/259.png', code: '259' },
  { id: '84', name: 'Desserts', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/84.png', code: '84' },
  { id: '110', name: 'Ice Cream', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/110.png', code: '110' },
  { id: '74', name: 'Chinese', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/74.png', code: '74' },
  { id: '103', name: 'Pasta', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/103.png', code: '103' },
  { id: '257', name: 'Samosa', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/257.png', code: '257' },
  { id: '126', name: 'Shawarma', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/126.png', code: '126' },
  { id: '248', name: 'Pulao', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/248.png', code: '248' },
  { id: '250', name: 'Haleem', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/250.png', code: '250' },
  { id: '77', name: 'Cakes & Bakery', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/77.png', code: '77' },
  { id: '246', name: 'BBQ', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/246.png', code: '246' },
  { id: '252', name: 'Nihari', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/252.png', code: '252' },
  { id: '241', name: 'Broast', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/241.png', code: '241' },
  { id: '76', name: 'Thai', image: 'https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/76.png', code: '76' }
];

export const HOMECHEFS_DATA: Restaurant[] = [
  {
    id: 'nfz1',
    name: 'Suadish Biryani',
    slug: 'suadish-biryani-blue-area',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/nfz1-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '500+',
    deliveryTime: 'From 5 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 69,
    freeDeliveryFirstOrder: true,
    isAd: true,
    isHomechef: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'sb-1', name: 'Chicken Dum Biryani Special', description: 'Aromatic basmati rice cooked with tender chicken pieces, saffron, and authentic spices.', price: 420, originalPrice: 495, category: 'Biryani', popular: true },
      { id: 'sb-2', name: 'Sindhi Spicy Beef Biryani', description: 'Layered spiced beef with fragrant rice, prunes, potatoes, and mint.', price: 540, originalPrice: 635, category: 'Biryani', popular: true },
      { id: 'sb-3', name: 'Fresh Mint Raita & Salad Bowl', description: 'Chilled spiced yogurt with roasted cumin and garden salad.', price: 90, category: 'Sides' },
      { id: 'sb-4', name: 'Shami Kabab (2 Pcs)', description: 'Homemade tender beef shami kababs pan-fried to golden perfection.', price: 180, category: 'Sides' },
      { id: 'sb-5', name: 'Sweet Gulab Jamun (2 Pcs)', description: 'Warm syrup-soaked dessert with cardamom fragrance.', price: 150, category: 'Desserts' }
    ]
  },
  {
    id: 'm05i',
    name: 'Suadish Biryani',
    slug: 'suadish-biryani-peshawer-mor',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/m05i-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '500+',
    deliveryTime: 'From 10 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 69,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    isHomechef: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'sm-1', name: 'Homechef Special Matka Biryani', description: 'Slow cooked in clay pot for intense aroma and deep flavor.', price: 490, originalPrice: 580, category: 'Biryani', popular: true },
      { id: 'sm-2', name: 'Chicken Pulao with Kebab', description: 'Mildly spiced yakhni pulao served with 1 beef shami kebab.', price: 450, category: 'Biryani' },
      { id: 'sm-3', name: 'Aloo Paratha', description: 'Crispy whole wheat paratha stuffed with spicy mashed potatoes.', price: 140, category: 'Breakfast' }
    ]
  },
  {
    id: 'crsk',
    name: "Mummy's Kitchen",
    slug: 'mummys-kitchen-crsk',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/crsk-listing.jpg?width=400&height=225',
    rating: 5.0,
    reviewCount: '2000+',
    deliveryTime: 'From 30 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Desi'],
    deliveryFee: 0,
    originalDeliveryFee: 79,
    freeDeliveryFirstOrder: true,
    isHomechef: true,
    dealTag: 'Up to 25% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'mk-1', name: 'Daal Chawal Deluxe Thali', description: 'Homemade yellow lentils tadka, steamed basmati rice, shami kabab, pickle and fresh salad.', price: 380, originalPrice: 475, category: 'Home Meals', popular: true },
      { id: 'mk-2', name: 'Chicken Karahi (Half)', description: 'Prepared in desi ghee with freshly ground spices and green chilies.', price: 850, category: 'Main Course', popular: true },
      { id: 'mk-3', name: 'Tandoori Roti (2 pcs)', description: 'Fresh hot whole wheat flatbread.', price: 50, category: 'Breads' },
      { id: 'mk-4', name: 'Kheer Bowl', description: 'Slow cooked rice pudding enriched with pistachios and saffron.', price: 190, category: 'Desserts' }
    ]
  },
  {
    id: 'n23y',
    name: 'Biryani Ka Baap',
    slug: 'biryani-ka-baap',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/n23y-listing.jpg?width=400&height=225',
    rating: 4.3,
    reviewCount: '500+',
    deliveryTime: 'From 5 min',
    priceRange: '$$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 79,
    freeDeliveryFirstOrder: true,
    isAd: true,
    isHomechef: true,
    dealTag: 'Up to 25% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'bkb-1', name: 'Baap Level Mega Biryani', description: 'Double meat portion with egg, aloo and extra saffron garnish.', price: 590, originalPrice: 780, category: 'Biryani', popular: true },
      { id: 'bkb-2', name: 'Chicken Seekh Kabab Roll', description: 'Charcoal grilled seekh wrapped in flaky paratha with chutney.', price: 280, category: 'Rolls' }
    ]
  },
  {
    id: 'j3ur',
    name: 'Kalsoom Kitchen',
    slug: 'kalsoom-kitchen',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/j3ur-listing.jpg?width=400&height=225',
    rating: 4.7,
    reviewCount: '1000+',
    deliveryTime: 'From 10 min',
    priceRange: '$$',
    cuisines: ['Pakistani', 'Home Food'],
    deliveryFee: 0,
    originalDeliveryFee: 89,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    isHomechef: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'kk-1', name: 'Mutton Qorma Special', description: 'Rich Mughal style slow cooked mutton in aromatic yogurt gravy.', price: 950, category: 'Curries', popular: true },
      { id: 'kk-2', name: 'Chicken Biryani Plate', description: 'Homemade fragrant biryani with succulent chicken piece.', price: 390, category: 'Biryani' }
    ]
  },
  {
    id: 'p2uv',
    name: 'Desi Tarka',
    slug: 'desi-tarka-p2uv',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/p2uv-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '3000+',
    deliveryTime: 'From 10 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Desi'],
    deliveryFee: 0,
    originalDeliveryFee: 79,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    isHomechef: true,
    dealTag: '10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'dt-1', name: 'Special Tarka Daal Mash', description: 'Thick white lentils tempered with desi butter, garlic and green chilies.', price: 340, category: 'Mains', popular: true },
      { id: 'dt-2', name: 'Desi Omelette & 2 Parathas', description: 'Spiced onion-tomato egg omelette with crispy lachha parathas.', price: 290, category: 'Breakfast' }
    ]
  },
  {
    id: 'rd81',
    name: 'Quetta Chai',
    slug: 'quetta-chai-f10',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/rd81-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '1000+',
    deliveryTime: 'From 15 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Tea & Snacks'],
    deliveryFee: 0,
    originalDeliveryFee: 89,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    isHomechef: true,
    dealTag: 'Up to 20% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'qc-1', name: 'Karak Doodh Patti Chai (2 Cups)', description: 'Traditional thick and aromatic brewed tea with cardamoms.', price: 160, category: 'Beverages', popular: true },
      { id: 'qc-2', name: 'Cheese Stuffed Paratha', description: 'Flaky hot paratha filled with melted mozzarella and herbs.', price: 270, category: 'Parathas', popular: true },
      { id: 'qc-3', name: 'Chicken Malai Boti Paratha Roll', description: 'Smoked chicken boti with garlic mayo in freshly rolled paratha.', price: 310, category: 'Rolls' }
    ]
  },
  {
    id: 'byy1',
    name: 'Bon Bon Serves',
    slug: 'bon-bon-serves',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/byy1-listing.jpg?width=400&height=225',
    rating: 4.7,
    reviewCount: '1000+',
    deliveryTime: 'From 20 min',
    priceRange: '$',
    cuisines: ['Chinese', 'Fast Food'],
    deliveryFee: 0,
    originalDeliveryFee: 89,
    freeDeliveryFirstOrder: true,
    isHomechef: true,
    dealTag: 'Up to 5% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'bb-1', name: 'Chicken Manchurian with Fried Rice', description: 'Sweet and savory red gravy chicken paired with wok fried egg rice.', price: 520, category: 'Chinese', popular: true },
      { id: 'bb-2', name: 'Chicken Chowmein', description: 'Stir fried noodles with crunchy shredded vegetables and chicken.', price: 460, category: 'Chinese' }
    ]
  },
  {
    id: 'qnsz',
    name: "Gigi's Kitchen",
    slug: 'gigis-kitchen',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/qnsz-listing.jpg?width=400&height=225',
    rating: 4.7,
    reviewCount: '1000+',
    deliveryTime: 'From 15 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Comfort Food'],
    deliveryFee: 0,
    originalDeliveryFee: 79,
    freeDeliveryFirstOrder: true,
    isHomechef: true,
    dealTag: '10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'gk-1', name: 'Palak Paneer with Butter Roti', description: 'Creamy spinach gravy with fresh cottage cheese cubes.', price: 440, category: 'Mains', popular: true },
      { id: 'gk-2', name: 'Crispy Aloo Samosas (4 pcs)', description: 'Crispy handmade pastry filled with spiced potatoes.', price: 160, category: 'Snacks' }
    ]
  },
  {
    id: 'so07',
    name: 'A1 Biryani',
    slug: 'a1-biryani',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/so07-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '20',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 79,
    freeDeliveryFirstOrder: true,
    isHomechef: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'a1-1', name: 'A1 Chicken Biryani Box', description: 'Classic Pakistani biryani with spiced chicken and salad.', price: 399, category: 'Biryani' }
    ]
  },
  {
    id: 'hyxi',
    name: 'Samz Patisserie',
    slug: 'samz-patisserie-hyxi',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/hyxi-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '48',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Desserts', 'Cakes & Bakery'],
    deliveryFee: 0,
    originalDeliveryFee: 89,
    freeDeliveryFirstOrder: true,
    isHomechef: true,
    dealTag: '10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'sp-1', name: 'Fudge Brownie with Chocolate Glaze', description: 'Gooey rich Belgian chocolate brownie slice.', price: 290, category: 'Bakery', popular: true },
      { id: 'sp-2', name: 'Lotus Biscoff Cupcake', description: 'Fluffy vanilla sponge filled with speculoos cream.', price: 240, category: 'Bakery' }
    ]
  }
];

export const ALL_RESTAURANTS_DATA: Restaurant[] = [
  KFC_RESTAURANT,
  MARRYBROWN_RESTAURANT,
  MCDONALDS_RESTAURANT,
  BURGER_KING_RESTAURANT,
  DOMINOS_RESTAURANT,
  STARBUCKS_RESTAURANT,
  PIZZA_HUT_RESTAURANT,


  {
    id: 's5cc',
    name: 'Pappasallis',
    slug: 'pappasallis',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/s5cc-listing.jpg?width=400&height=225',
    rating: 4.4,
    reviewCount: '1000+',
    deliveryTime: 'From 25 min',
    priceRange: '$$$',
    cuisines: ['Pizza', 'Italian'],
    deliveryFee: 0,
    originalDeliveryFee: 199,
    freeDeliveryFirstOrder: true,
    isAd: true,
    isSuperRestaurant: true,
    inStorePrice: true,
    dealTag: 'Up to 10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'pp-1', name: "Pappasallis Stuffed Crust Pizza (Large)", description: 'Cheese filled crust topped with pepperoni, sausages, mushrooms, and olives.', price: 1890, category: 'Pizza', popular: true },
      { id: 'pp-2', name: 'Fettuccine Alfredo with Grilled Chicken', description: 'Rich parmesan cream sauce over fettuccine pasta with seasoned chicken breast.', price: 1350, category: 'Pasta', popular: true },
      { id: 'pp-3', name: 'Cheesy Garlic Breadsticks', description: 'Warm breadsticks baked with mozzarella and garlic herb dip.', price: 480, category: 'Appetizers' }
    ]
  },
  {
    id: 'ygj7',
    name: 'ASIAN WOK (BEVERLY CENTER)',
    slug: 'asian-wok-beverly-center',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/ygj7-listing.jpeg?width=400&height=225',
    rating: 4.9,
    reviewCount: '100+',
    deliveryTime: 'From 30 min',
    priceRange: '$$$',
    cuisines: ['Chinese', 'Pan-Asian'],
    deliveryFee: 0,
    originalDeliveryFee: 229,
    freeDeliveryFirstOrder: true,
    isAd: true,
    isSuperRestaurant: true,
    inStorePrice: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'aw-1', name: 'Dragon Crispy Chicken', description: 'Tender chicken strips tossed in sweet & spicy wok glaze with bell peppers.', price: 1420, category: 'Mains', popular: true },
      { id: 'aw-2', name: 'Kung Pao Chicken', description: 'Classic Szechuan dish with peanuts, dried chilies, and scallions.', price: 1380, category: 'Mains' },
      { id: 'aw-3', name: 'Asian Wok Special Chowmein', description: 'Prawns, chicken and beef with hand pulled noodles.', price: 1250, category: 'Noodles', popular: true }
    ]
  },
  {
    id: 'lr69',
    name: "Rina's Kitchenette - Islamabad",
    slug: 'rinas-kitchenette-islamabad',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/lr69-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '96',
    deliveryTime: 'From 30 min',
    priceRange: '$$$',
    cuisines: ['Continental', 'Pakistani', 'Desserts'],
    deliveryFee: 0,
    originalDeliveryFee: 229,
    freeDeliveryFirstOrder: true,
    isAd: true,
    dealTag: 'Up to 15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'rk-1', name: 'Buttermilk Fried Chicken Burger', description: 'Crispy golden breast with spicy slaw and herb mayo on toasted brioche.', price: 1150, category: 'Burgers', popular: true },
      { id: 'rk-2', name: 'Agate Salted Caramel Cake Slice', description: 'Famous layered caramel sponge with velvety cream cheese frosting.', price: 790, category: 'Desserts', popular: true }
    ]
  },
  {
    id: 'sct9',
    name: 'Siddique Samosa & Refreshment Centre',
    slug: 'siddique-samosa-and-refreshment-centre',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/sct9-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '1000+',
    deliveryTime: 'From 10 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Samosa', 'Snacks'],
    deliveryFee: 0,
    originalDeliveryFee: 179,
    freeDeliveryFirstOrder: true,
    isAd: true,
    inStorePrice: true,
    dealTag: '10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'ss-1', name: 'Special Aloo Samosa (Dozen)', description: 'Crispy fried flaky samosas with signature mint-yogurt and plum chutney.', price: 420, category: 'Samosas', popular: true },
      { id: 'ss-2', name: 'Chana Chaat Bowl', description: 'Chickpeas tossed with potatoes, onions, green chilies and tangy papdi.', price: 220, category: 'Chaat' }
    ]
  },
  {
    id: 'txpe',
    name: 'Daily Deli CO',
    slug: 'daily-deli-co-isb',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/txpe-listing.jpg?width=400&height=225',
    rating: 4.9,
    reviewCount: '2000+',
    deliveryTime: 'From 20 min',
    priceRange: '$$$',
    cuisines: ['Burgers', 'Fast Food'],
    deliveryFee: 0,
    originalDeliveryFee: 229,
    freeDeliveryFirstOrder: true,
    isAd: true,
    inStorePrice: true,
    dealTag: 'RM 1161 off RM 1161',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'dd-1', name: 'Big Boss Smash Burger', description: 'Double smashed beef patties, double cheddar, caramelized onions, signature secret sauce.', price: 1190, category: 'Smash Burgers', popular: true },
      { id: 'dd-2', name: 'Tango Jalapeno Chicken Burger', description: 'Crispy fillet with pickled jalapenos, chipotle glaze, and melted cheese.', price: 950, category: 'Chicken Burgers', popular: true },
      { id: 'dd-3', name: 'Animal Loaded Fries', description: 'Crispy skin-on fries loaded with beef bits, cheese sauce and diced peppers.', price: 690, category: 'Sides' }
    ]
  },
  {
    id: 'xnoh',
    name: 'Bundu Khan Islamabad',
    slug: 'bundu-khan-islamabad',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/xnoh-listing.jpg?width=400&height=225',
    rating: 4.9,
    reviewCount: '100+',
    deliveryTime: 'From 20 min',
    priceRange: '$$$',
    cuisines: ['Pakistani', 'BBQ'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    isAd: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'bk-1', name: 'Chicken Malai Boti (8 Pcs)', description: 'Melt-in-mouth chicken cubes marinated in heavy cream and mild herbs, char-grilled.', price: 890, category: 'BBQ', popular: true },
      { id: 'bk-2', name: 'Mutton Seekh Kabab (4 Pcs)', description: 'Finely minced mutton with aromatic spices skewered over open flame.', price: 980, category: 'BBQ', popular: true },
      { id: 'bk-3', name: 'Roghni Naan', description: 'Rich naan brushed with ghee and sesame seeds.', price: 90, category: 'Breads' }
    ]
  },
  {
    id: 'f1y9',
    name: 'WOKO',
    slug: 'woko',
    image: wokoListingImg,
    rating: 4.7,
    reviewCount: '100+',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Chinese', 'Noodles'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    isAd: true,
    dealTag: 'Up to 35% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'wk-1', name: 'Custom Wok Box (Chicken + Egg Noodles)', description: 'Build your own box with choice of Asian sauces, broccoli, and peppers.', price: 790, category: 'Wok Boxes', popular: true },
      { id: 'wk-2', name: 'Crispy Dynamite Prawns (6 Pcs)', description: 'Battered jumbo prawns tossed in spicy dynamite sauce.', price: 890, category: 'Appetizers' }
    ]
  },
  {
    id: 'ja40',
    name: 'Karachi Student Biryani & Murgh Pulao',
    slug: 'karachi-student-biryani-and-murgh-pulao-ja40',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/ja40-listing.jpg?width=400&height=225',
    rating: 4.5,
    reviewCount: '1000+',
    deliveryTime: 'From 5 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Biryani', 'Pulao'],
    deliveryFee: 0,
    originalDeliveryFee: 69,
    freeDeliveryFirstOrder: true,
    inStorePrice: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'ks-1', name: 'Karachi Chicken Biryani Single', description: 'Famous spicy red masala chicken biryani with big potato.', price: 360, originalPrice: 420, category: 'Biryani', popular: true },
      { id: 'ks-2', name: 'Murgh Yakhni Pulao', description: 'Chicken infused long grain aromatic broth pulao.', price: 380, category: 'Pulao' }
    ]
  },
  {
    id: 'b18z',
    name: 'Kruncheese',
    slug: 'kruncheese-islamabad',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/73763599.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '500+',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Fast Food', 'Burgers', 'Fried Chicken'],
    deliveryFee: 0,
    originalDeliveryFee: 179,
    freeDeliveryFirstOrder: true,
    dealTag: 'RM 320 off RM 320',
    address: 'Kuala Lumpur',
    menu: [
      {
        id: 'kc-reshmi-seekh-kabab',
        name: 'Chicken Reshmi Seekh Kabab',
        description: 'Tender chicken seekh kababs marinated with reshmi cream and fresh herbs.',
        price: 135,
        originalPrice: 150,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/73763599.jpg?width=220&height=220'
      },
      {
        id: 'kc-tikka-boti',
        name: 'Tikka Boti',
        description: 'Charcoal grilled spicy chicken boneless boti skewers.',
        price: 180,
        originalPrice: 200,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/73763601.jpg?width=220&height=220'
      },
      {
        id: 'kc-chicken-breast-piece',
        name: 'Chicken Breast Piece',
        description: 'Succulent and spicy roasted chicken breast piece.',
        price: 450,
        originalPrice: 500,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/fd-pk/products/73763606.jpg?width=220&height=220'
      },
      {
        id: 'kc-chicken-leg-piece',
        name: 'Chicken Leg Piece',
        description: 'Tender juicy barbecued chicken leg piece.',
        price: 405,
        originalPrice: 450,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/73763605.jpg?width=220&height=220'
      },
      {
        id: 'kc-beef-kabab',
        name: 'Beef Kabab',
        description: 'Spiced minced beef grilled seekh kababs.',
        price: 135,
        originalPrice: 150,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/73763600.jpg?width=220&height=220'
      },
      { id: 'kc-1', name: 'Kruncheese Loaded Cheese Burger', description: 'Crispy fried chicken drenched in molten cheddar cheese sauce.', price: 790, category: 'Burgers' },
      { id: 'kc-2', name: 'Crispy Fried Chicken Strips (5 Pcs)', description: 'Golden crunchy strips served with honey mustard dip.', price: 540, category: 'Fried Chicken' }
    ]
  },
  {
    id: 'kqdx',
    name: 'Karachi Naseeb biryani & murgh pulao',
    slug: 'karachi-naseeb-biryani-and-murgh-pulao-kqdx',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/kqdx-listing.jpg?width=400&height=225',
    rating: 4.7,
    reviewCount: '100+',
    deliveryTime: 'From 10 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 69,
    freeDeliveryFirstOrder: true,
    dealTag: '15% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'kn-1', name: 'Special Chicken Biryani Double', description: 'Authentic Karachi spicy biryani with 2 chicken pieces and aloo.', price: 490, category: 'Biryani', popular: true }
    ]
  },
  {
    id: 'v6gt',
    name: 'Savour Foods',
    slug: 'savour-foods-blue-area',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/v6gt-listing.jpg?width=400&height=225',
    rating: 4.9,
    reviewCount: '55000+',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Pakistani', 'Pulao', 'Chicken'],
    deliveryFee: 0,
    originalDeliveryFee: 179,
    freeDeliveryFirstOrder: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'sv-1', name: 'Savour Special Pulao with 2 Shami Kebabs & Chicken Piece', description: 'The undisputed pride of Islamabad - fragrant basmati pulao served with two tender shami kebabs and golden roasted chicken piece.', price: 590, category: 'Signature Pulao', popular: true },
      { id: 'sv-2', name: 'Chicken Roast Leg Piece', description: 'Crispy spiced marinated chicken roast.', price: 340, category: 'Sides', popular: true },
      { id: 'sv-3', name: 'Savour Zarda Sweet Rice', description: 'Traditional sweetened saffron rice with nuts and gulab jamun.', price: 210, category: 'Desserts' },
      { id: 'sv-4', name: 'Extra Shami Kebab', description: 'Authentic Savour beef shami kebab.', price: 90, category: 'Sides' }
    ]
  },
  {
    id: 'y8vi',
    name: 'Chop Chips',
    slug: 'chop-chips-g-9',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/y8vi-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '500+',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Chinese', 'Fast Food'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'cc-1', name: 'Sesame Chicken with Garlic Rice', description: 'Crisp chicken bites in honey sesame glaze over egg fried rice.', price: 690, category: 'Chinese', popular: true },
      { id: 'cc-2', name: 'Chili Dry Chicken with Noodles', description: 'Spicy dry-fried chicken strips with spring onion chowmein.', price: 740, category: 'Chinese' }
    ]
  },
  {
    id: 'co6i',
    name: 'YER ISTANBUL',
    slug: 'yer-istanbul',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/co6i-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '500+',
    deliveryTime: 'From 15 min',
    priceRange: '$$$',
    cuisines: ['Continental', 'Turkish'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    inStorePrice: true,
    dealTag: 'Up to 10% off',
    address: 'Kuala Lumpur',
    menu: [
      { id: 'yi-1', name: 'Turkish Adana Kebab Platter', description: 'Minced lamb and beef kebab with bulgur pilaf, lavash bread, and grilled tomato.', price: 1690, category: 'Turkish', popular: true },
      { id: 'yi-2', name: 'Doner Kebab Wrap', description: 'Slow spit-roasted chicken wrapped with garlic toum and crispy fries.', price: 790, category: 'Wraps' }
    ]
  },
  {
    id: 'p2kb',
    name: 'NOSH (BURGERS & MORE)',
    slug: 'nosh-burgers-and-more',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/p2kb-listing.jpg?width=400&height=225',
    rating: 4.9,
    reviewCount: '1000+',
    deliveryTime: 'From 15 min',
    priceRange: '$$',
    cuisines: ['Burgers', 'Fast Food'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'nosh-1', name: 'The Truffle Beef Smash Burger', description: 'Smashed prime beef with black truffle mayo, smoked gouda and crispy onions.', price: 1050, category: 'Burgers', popular: true },
      { id: 'nosh-2', name: 'Nashville Hot Crisp Chicken', description: 'Cayenne pepper dipped chicken breast with dill pickles on brioche.', price: 920, category: 'Burgers', popular: true }
    ]
  },
  {
    id: 'aaqk',
    name: 'The Biryani',
    slug: 'the-biryani-aaqk',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/aaqk-listing.jpg?width=400&height=225',
    rating: 4.6,
    reviewCount: '500+',
    deliveryTime: 'From 15 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Biryani'],
    deliveryFee: 0,
    originalDeliveryFee: 179,
    freeDeliveryFirstOrder: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'tb-1', name: 'Special Mutton Dum Biryani', description: 'Tender mutton cooked in traditional sealed handi with basmati rice.', price: 690, category: 'Biryani', popular: true }
    ]
  },
  {
    id: 'ocbm',
    name: 'Brothers Afghani Nan Center & Melma Dost Chapli Kabab',
    slug: 'brothers-afghani-nan-center-and-melma-dost-chapli-kabab',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/ocbm-listing.jpg?width=400&height=225',
    rating: 4.9,
    reviewCount: '5000+',
    deliveryTime: 'From 10 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Kabab', 'Afghani'],
    deliveryFee: 0,
    originalDeliveryFee: 159,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    inStorePrice: true,
    address: 'Kuala Lumpur',
    menu: [
      { id: 'af-1', name: 'Special Peshawari Chapli Kabab (Large 2 Pcs)', description: 'Crispy fried spiced beef patty with coriander seeds and fresh tomatoes.', price: 480, category: 'Kabab Special', popular: true },
      { id: 'af-2', name: 'Hot Afghani Nan (Family Size)', description: 'Fluffy large sesame studded Afghani flatbread freshly pulled from tandoor.', price: 80, category: 'Breads' },
      { id: 'af-3', name: 'Mutton Shinwari Tikka Boti', description: 'Charcoal grilled salted mutton cubes.', price: 1100, category: 'BBQ' }
    ]
  }
];

export { DAILY_DEALS_BANNERS } from './campaignBanners';

export const MALAYSIA_CITIES = [
  'Kuala Lumpur',
  'George Town',
  'Ipoh',
  'Malacca',
  'Johor Bahru',
  'Kota Kinabalu',
  'Kuching',
  'Kota Bharu',
  'Miri',
  'Kuala Terengganu',
  'Putrajaya',
  'Kuantan',
  'Petaling Jaya',
  'Alor Setar',
  'Sandakan',
  'Seremban',
  'Semporna',
  'Batu Ferringhi',
  'Taiping',
  'Port Dickson'
];

export const MALAYSIA_ADDRESSES = [
  'KLCC, Jalan Ampang, Kuala Lumpur',
  'Bukit Bintang, Kuala Lumpur',
  'Bangsar South, Kuala Lumpur',
  'Mont Kiara, Kuala Lumpur',
  'Damansara Heights, Kuala Lumpur',
  'Mid Valley City, Kuala Lumpur',
  'Sri Hartamas, Kuala Lumpur',
  'TTDI, Kuala Lumpur',
  'Cheras, Kuala Lumpur',
  'Subang Jaya, Kuala Lumpur'
];

export function getRestaurantAddress(address: string | undefined, selectedCity: string): string {
  return selectedCity || 'Kuala Lumpur';
}

export const FOURTEENTH_STREET_PIZZA_MENU: MenuItem[] = [
  // Popular
  {
    id: 'fsp-pop-1',
    name: 'Xtreme Pizza',
    description: 'Our bold double decker crust with extra crunch and extra flavor',
    price: 799,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'fsp-pop-2',
    name: 'Pan Crust',
    description: 'The real Chicago-style thick and fluffy crust',
    price: 649,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'fsp-pop-3',
    name: 'Exclusive Offer',
    description: 'Enjoy any 9” Medium Pan Pizza of your choice',
    price: 999,
    originalPrice: 1349,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s5ge/product/101572917/37765238-456b-41c1-b1c7-8c9a0c273624.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'fsp-pop-4',
    name: 'Pizza Wrap',
    description: 'Freshly baked pizza dough, layered with signature pizza toppings, then wrapped into a delicious roll.',
    price: 499,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'fsp-pop-5',
    name: 'Coca-Cola - 1.5 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 299,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/12027446.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'fsp-pop-6',
    name: 'Hand-tossed 20 Inch Slice',
    description: 'The original New York style hand-tossed crust that can be customized to suit your taste buds.',
    price: 749,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126501.jpg?width=220&height=220',
    popular: true
  },

  // Deals
  {
    id: 'fsp-deal-1',
    name: 'Exclusive Offer',
    description: 'Enjoy any 9” Medium Pan Pizza of your choice',
    price: 999,
    originalPrice: 1349,
    category: 'Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s5ge/product/101572917/37765238-456b-41c1-b1c7-8c9a0c273624.jpg?width=150&height=150',
    popular: true
  },

  // Pizza
  {
    id: 'fsp-piz-1',
    name: 'Hand-Tossed Pizza',
    description: 'The original New York style hand-tossed crust that can be customized to suit your taste buds.',
    price: 749,
    category: 'Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4584816.jpg?width=150&height=150'
  },
  {
    id: 'fsp-piz-2',
    name: 'Pan Crust',
    description: 'The real Chicago-style thick and fluffy crust',
    price: 649,
    category: 'Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=150&height=150',
    popular: true
  },
  {
    id: 'fsp-piz-3',
    name: 'Thinza',
    description: 'The Ultimate Italian inspired Crispy-Thin Crust',
    price: 1399,
    category: 'Pizza',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s5ge/product/ed1bed3c-b0d5-4d84-b933-70e31c2b1f9f.jpg?width=150&height=150'
  },
  {
    id: 'fsp-piz-4',
    name: 'Xtreme Pizza',
    description: 'Our bold double decker crust with extra crunch and extra flavor',
    price: 799,
    category: 'Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=150&height=150',
    popular: true
  },
  {
    id: 'fsp-piz-5',
    name: 'Footlong',
    description: 'The ultimate Footlong burst of flavors with crispy cheesy edges customized to your liking.',
    price: 1899,
    category: 'Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98521050.jpg?width=150&height=150'
  },

  // Pasta
  {
    id: 'fsp-pas-1',
    name: 'Pasta',
    description: 'Rich, authentic taste, and artisan-crafted pasta.',
    price: 999,
    category: 'Pasta',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453414.jpg?width=150&height=150'
  },

  // Pizza Wrap
  {
    id: 'fsp-pw-1',
    name: 'Pizza Wrap',
    description: 'Freshly baked pizza dough, layered with signature pizza toppings, then wrapped into a delicious roll.',
    price: 499,
    category: 'Pizza Wrap',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=150&height=150',
    popular: true
  },

  // Salad
  {
    id: 'fsp-sal-1',
    name: 'Salad',
    description: 'From leafy to creamy, we have tossed together a variety of easy cold salads for every meal.',
    price: 1099,
    category: 'Salad',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453416.jpg?width=150&height=150'
  },

  // Sidelines
  {
    id: 'fsp-sid-1',
    name: 'French Fries',
    description: 'Soft inside, crispy outside!',
    price: 349,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453415.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-2',
    name: 'Garlic Bread',
    description: 'Batons of bread with a hint of garlic, baked to a crisp for the perfect crunch.',
    price: 199,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126580.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-3',
    name: 'Cheesy Bread',
    description: 'Batons of bread baked to perfection, smothered with mozzarella cheese for a rich, cheesy delight.',
    price: 249,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126584.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-4',
    name: 'Cheesy Bread Stick',
    description: '8 Inches - Cheesy breadsticks flavored with garlic and parsley, baked to perfection',
    price: 649,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2144048.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-5',
    name: 'PIZZA WHEEL',
    description: 'Our signature dough filled with yummy flavored chicken with the perfect combination of sauce, vegetables & cheese which satisfies your taste buds. Go Whee/Wheel the cravings!',
    price: 549,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/18204964.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-6',
    name: 'Cheesy Pockets',
    description: 'Tortilla bread filled with a blend of fluffy mozzarella, chicken fajita, garlic mayo, capsicum and tomatoes.',
    price: 549,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/46080629.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-7',
    name: 'Chicky Bites',
    description: 'Flavorsome bite-sized chunks of chicken covered and baked in crispy coating.',
    price: 799,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126594.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-8',
    name: 'Chicken Strips',
    description: 'Juicy tender pieces of chicken breast that are breaded and fried to golden perfection',
    price: 399,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/70658501.jpg?width=150&height=150'
  },
  {
    id: 'fsp-sid-9',
    name: 'Chicken Wings',
    description: 'Meaty Chicken Wings seasoned with our signature spices cooked until golden-brown.',
    price: 699,
    category: 'Sidelines',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126591.jpg?width=150&height=150'
  },

  // Sweet Somethings
  {
    id: 'fsp-ss-1',
    name: 'New York Cheese Cake - Slice',
    description: 'Frozen, one thick layered cake mixed with soft, fresh cream cheese with a firm crunchy base',
    price: 699,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/126454.jpg?width=150&height=150'
  },
  {
    id: 'fsp-ss-2',
    name: 'New York Cheese Cake - Full',
    description: 'Frozen, one thick layered cake mixed with soft, fresh cream cheese with a firm crunchy base',
    price: 4499,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/126455.jpg?width=150&height=150'
  },
  {
    id: 'fsp-ss-3',
    name: 'Mini Lava Cake',
    description: 'Balanced sweetness with rich and creamy frosting, giving you a soft and tender mixture.',
    price: 249,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12087517.jpg?width=150&height=150'
  },
  {
    id: 'fsp-ss-4',
    name: 'Mini Lava Cakes',
    description: '6 Pieces - Mini chocolate lava cupcakes with a chocolate center',
    price: 949,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/976552.jpg?width=150&height=150'
  },
  {
    id: 'fsp-ss-5',
    name: 'Chocolate Lava Cake',
    description: 'Our Chocolate Lava Cake is a dessert masterpiece, combining a moist, rich chocolate cake exterior with a luxuriously warm, free-flowing molten chocolate center.',
    price: 449,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453417.jpg?width=150&height=150'
  },
  {
    id: 'fsp-ss-6',
    name: 'Nutella Minis',
    description: '6 Pieces',
    price: 599,
    category: 'Sweet Somethings',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/976550.jpg?width=150&height=150'
  },

  // Beverages
  {
    id: 'fsp-bev-1',
    name: 'Mineral Water Small',
    description: 'Bottled mineral water to quench your thirst!',
    price: 99,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1099869.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-2',
    name: 'Mineral Water Large',
    description: 'Bottled mineral water to quench your thirst!',
    price: 139,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12027439.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-3',
    name: 'Coca-Cola - 350ml',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 119,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/36311577.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-4',
    name: 'Coca-Cola - 1 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 239,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/13303573.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-5',
    name: 'Coca-Cola - 1.5 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 299,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/12027446.jpg?width=150&height=150',
    popular: true
  },
  {
    id: 'fsp-bev-6',
    name: 'Sprite - 350 ML',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 119,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12027447.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-7',
    name: 'Sprite - 1 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 239,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/12027448.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-8',
    name: 'Sprite - 1.5 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 299,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12027449.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-9',
    name: 'Fanta - 1 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 239,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13303572.jpg?width=150&height=150'
  },
  {
    id: 'fsp-bev-10',
    name: 'Fanta - 1.5 Litre',
    description: 'Carbonated drink that refreshes your mind with every sip.',
    price: 299,
    category: 'Beverages',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13303571.jpg?width=150&height=150'
  },

  // Dips
  {
    id: 'fsp-dip-1',
    name: 'Garlic Butter Dip',
    description: 'Succulent, creamy buttery dip drizzled with garlic.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/428266.jpg?width=150&height=150'
  },
  {
    id: 'fsp-dip-2',
    name: 'Garlic & Herb',
    description: 'A mellow mayo flavor with a blend of rich garlic taste.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/299015.jpg?width=150&height=150'
  },
  {
    id: 'fsp-dip-3',
    name: 'Ranch',
    description: 'Savory west sensation with a touch of smoky BBQ.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/299017.jpg?width=150&height=150'
  },
  {
    id: 'fsp-dip-4',
    name: 'Honey Mustard',
    description: 'Subtly sweet with a splash of tempting mustard taste.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/299016.jpg?width=150&height=150'
  },
  {
    id: 'fsp-dip-5',
    name: 'Sour Cream Dip',
    description: 'Rich, smooth cream with a twist of lemon.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/428264.jpg?width=150&height=150'
  },
  {
    id: 'fsp-dip-6',
    name: 'Southwest Dip',
    description: 'Tenderly sweet with a hit of tanginess.',
    price: 89,
    category: 'Dips',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/428265.jpg?width=150&height=150'
  },

  // Create Your Own Pizza
  {
    id: 'fsp-cyo-1',
    name: 'Hand-tossed 20 Inch Slice',
    description: 'The original New York style hand-tossed crust that can be customized to suit your taste buds.',
    price: 749,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126501.jpg?width=150&height=150',
    popular: true
  },
  {
    id: 'fsp-cyo-2',
    name: 'Hand-tossed 9 Incher',
    description: 'The original New York style hand-tossed crust that can be customized to suit your taste buds.',
    price: 1399,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/145131.jpg?width=150&height=150'
  },
  {
    id: 'fsp-cyo-3',
    name: 'Hand-tossed 12 Incher',
    description: 'The original New York style hand-tossed crust that can be customized to suit your taste buds.',
    price: 1999,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s5ge/product/660d775b-4eda-4878-adad-a50eeb8f7e9d.jpg?width=150&height=150'
  },
  {
    id: 'fsp-cyo-4',
    name: 'Pan Pizza',
    description: 'The real Chicago-style thick and fluffy crust made for customization',
    price: 1399,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98456875.jpg?width=150&height=150'
  },
  {
    id: 'fsp-cyo-5',
    name: 'Thinza 9 Incher',
    description: 'The ultimate Italian inspired crispy-thin crust that is completely customizable.',
    price: 1399,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126516.jpg?width=150&height=150'
  },
  {
    id: 'fsp-cyo-6',
    name: 'Thinza 12 Incher',
    description: 'The Ultimate Italian inspired Crispy-Thin Crust that is Completely Customizable',
    price: 1999,
    category: 'Create Your Own Pizza',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s5ge/product/0f3da84b-23a4-4d11-a509-95f8baf0f677.jpg?width=150&height=150'
  }
];
