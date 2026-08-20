import { Cuisine, Restaurant, MenuItem } from '../types';
import { MCDONALDS_RESTAURANT } from './mcdonaldsMenu';
import { BROADWAY_PIZZA_RESTAURANT } from './broadwayPizzaMenu';
import { HARDEES_RESTAURANT } from './hardeesMenu';
import { SUBWAY_RESTAURANT } from './subwayMenu';
import { KABABJEES_RESTAURANT } from './kababjeesMenu';
import { SIMPLY_SUFI_RESTAURANT } from './simplySufiMenu';
import { KFC_RESTAURANT } from './kfcMenu';
import { TIMMYS_RESTAURANT } from './timmysMenu';
import { OPTP_RESTAURANT } from './optpMenu';
import { SWEET_CREME_RESTAURANT } from "./sweetCremeMenu";
import { FOURTEENTH_STREET_PIZZA_RESTAURANT } from "./fourteenthStreetPizzaMenu";
import { LAYERS_RESTAURANT } from "./layersMenu";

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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
    menu: [
      { id: 'sp-1', name: 'Fudge Brownie with Chocolate Glaze', description: 'Gooey rich Belgian chocolate brownie slice.', price: 290, category: 'Bakery', popular: true },
      { id: 'sp-2', name: 'Lotus Biscoff Cupcake', description: 'Fluffy vanilla sponge filled with speculoos cream.', price: 240, category: 'Bakery' }
    ]
  }
];

export const ALL_RESTAURANTS_DATA: Restaurant[] = [
  LAYERS_RESTAURANT,
  SWEET_CREME_RESTAURANT,
  FOURTEENTH_STREET_PIZZA_RESTAURANT,
  TIMMYS_RESTAURANT,
  OPTP_RESTAURANT,
  KFC_RESTAURANT,
  SIMPLY_SUFI_RESTAURANT,
  KABABJEES_RESTAURANT,
  SUBWAY_RESTAURANT,
  HARDEES_RESTAURANT,
  BROADWAY_PIZZA_RESTAURANT,
  MCDONALDS_RESTAURANT,
  {
    id: 's4lc',
    name: 'Pizza Max',
    slug: 'pizza-max-blue-area',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98507007.jpg',
    logo: 'https://images.deliveryhero.io/image/fd-pk/LH/s4lc-listing.jpg',
    rating: 4.6,
    reviewCount: '10000+',
    deliveryTime: 'From 20 min',
    priceRange: '$$',
    cuisines: ['Pizza', 'Fast Food', 'Pasta'],
    deliveryFee: 0,
    originalDeliveryFee: 99,
    freeDeliveryFirstOrder: true,
    isSuperRestaurant: true,
    inStorePrice: true,
    dealTag: 'Buy 1 get 1 free',
    dealVoucher: 'MAXBOGO',
    address: 'Islamabad',
    menu: [
      // Popular Category
      {
        id: 'pm-pop-1',
        name: 'Creamy Chicken Pasta (Signature)',
        description: 'Creamy Sauce, Pasta, Chicken Tikka, Cheese, Capsicum, Sweet Corn & Mushroom (Served with Large Only)',
        price: 500,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/2884397.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },
      {
        id: 'pm-pop-2',
        name: 'Azaadi Special Deal',
        description: '2 P.Pan Pizzas in just 799 only!',
        price: 799,
        originalPrice: 999,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/102664541/08531581-f66e-47e4-bcdc-bfc79ecf01e4.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },
      {
        id: 'pm-pop-3',
        name: 'Max Deal 1',
        description: 'Large Pizza with signature flavors and premium cheese crust',
        price: 1600,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/102089252/d2c29d0f-3159-4059-bb3d-6de0df1661ef.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },
      {
        id: 'pm-pop-4',
        name: 'Creamy Chicken Lasagne ( Signature)',
        description: 'Creamy Sauce, Chicken Tikka, 4 Long Strips Of Lasagna Filled With Cheese, & Mushroom (Served with Large Only)',
        price: 550,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/2884399.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },
      {
        id: 'pm-pop-5',
        name: 'Max Value Deal 1',
        description: 'Enjoy delicious hot personal pan pizza of your choice',
        price: 500,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/37612665.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },
      {
        id: 'pm-pop-6',
        name: 'Chocolate Lava Cake',
        description: 'Warm, moist chocolate cake with a molten center topped with a delicate touch of sugar for an extra sweet treat.',
        price: 390,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0xj/product/61417553/27d2917a-2bd7-4e6d-8a36-a6bc98ad9c86.jpg?width=220&height=220',
        popular: true,
        category: 'Popular'
      },

      // Buy 1 get 1 free Category
      {
        id: 'pm-bogo-1',
        name: 'BOGO Deal',
        description: 'Buy 1 Large Pizza & Get 1 Large Pizza Free of your favorite flavors',
        price: 2900,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/ca729244-c5d6-42a1-a9fe-ad4fb0f6ac65.jpg?width=150&height=150',
        popular: true,
        category: 'Buy 1 get 1 free'
      },

      // Azaadi Deals Category
      {
        id: 'pm-az-1',
        name: 'Azaadi Special Deal',
        description: '2 P.Pan Pizzas in just 799 only!',
        price: 799,
        originalPrice: 999,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/102664541/08531581-f66e-47e4-bcdc-bfc79ecf01e4.jpg?width=150&height=150',
        popular: true,
        category: 'Azaadi Deals'
      },
      {
        id: 'pm-az-2',
        name: 'Exclusive Deal',
        description: 'P.Pan Pizza in just 300 PKR.',
        price: 700,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/103504776/2b524e3b-30da-44ab-bb72-30658709f57e.jpg?width=150&height=150',
        category: 'Azaadi Deals'
      },

      // Broast-Zinger Combo Category
      {
        id: 'pm-bz-1',
        name: 'Crunch Deal',
        description: 'Two spicy chicken pieces (leg & thigh), a Zinger, fries, drink (345 ml), and dip.',
        price: 1199,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/102645611/ddad406f-17a8-44ab-bf2b-f4346887562d.jpg?width=150&height=150',
        category: 'Broast-Zinger Combo'
      },
      {
        id: 'pm-bz-2',
        name: 'Double Deal',
        description: 'Four pieces of spicy chicken paired with two flavorful Zinger burgers, served with large golden fries, two refreshing 345 ml drinks, and two delicious dips for the perfect combo meal',
        price: 2099,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/102646233/411b5726-2d50-4221-a0ec-3f16f0c8e1d2.jpg?width=150&height=150',
        category: 'Broast-Zinger Combo'
      },

      // New Arrival Category
      {
        id: 'pm-na-1',
        name: 'Zinger Burger',
        description: 'A scrumptious burger with a flavorful zinger patty, fresh lettuce, mayo.',
        price: 600,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/2cc0c5c0-097f-4155-9710-9581e4bd7f45.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-2',
        name: 'Broast Leg & Thigh Meal',
        description: '2 pcs spicy chicken served with Fries, Buns and sauces.',
        price: 750,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/049b5957-fec2-482b-b8a8-15e51c6a5551.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-3',
        name: 'Broast Breast & Wings Meal',
        description: '2 pcs spicy chicken served with Fries, Buns and Sauce.',
        price: 800,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/d19719b7-daaf-4113-a72a-fdeff6acc1d0.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-4',
        name: 'Broast Leg & Thigh',
        description: 'Enjoy 2 pcs Spicy Chicken with a sauce',
        price: 600,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/332ed071-aa02-4bd5-8e5f-0766511ab6a1.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-5',
        name: 'Broast Breast & Wings',
        description: 'Enjoy 2 pcs Spicy Chicken with a sauce',
        price: 650,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/f294f2e7-ef6f-420a-921b-040dc8a302db.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-6',
        name: 'Broast Leg & Thigh (8Pcs)',
        description: 'Enjoy 8 pcs Spicy Chicken',
        price: 1700,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/27e198a8-d223-4dee-ac1d-a62693356830.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-7',
        name: 'Broast Mix Chicken (8pcs)',
        description: 'Enjoy 8 pcs Spicy Chicken',
        price: 1900,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/ef49387f-2583-4711-a968-baf2f839f9dd.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-8',
        name: 'Loaded Fries (Large)',
        description: 'Crispy fries topped with tangy gravy fresh olives corn and spicy jalapenos for that ultimate loaded crunch',
        price: 800,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/0ba633ac-f040-497a-8a1a-cec328b72819.jpg?width=150&height=150',
        category: 'New Arrival'
      },
      {
        id: 'pm-na-9',
        name: 'Loaded Fries (Medium)',
        description: 'Crispy fries topped with tangy gravy fresh olives corn and spicy jalapenos for that ultimate loaded crunch',
        price: 600,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/102072131/48ebe5f4-03ef-46f8-9134-1ce7df1a21b3.jpg?width=150&height=150',
        category: 'New Arrival'
      },

      // Max Deals Category
      {
        id: 'pm-md-1',
        name: 'Max Deal 1',
        description: 'Large Pizza',
        price: 1600,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/102089252/d2c29d0f-3159-4059-bb3d-6de0df1661ef.jpg?width=150&height=150',
        popular: true,
        category: 'Max Deals'
      },
      {
        id: 'pm-md-2',
        name: 'Max Deal 2',
        description: '2 Medium pizza with 4 cheese garlic bread with dip sauce and 1 ltr drink',
        price: 2300,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/85259003/87930a9b-c485-46a8-8cf7-7ba998525442.jpg?width=150&height=150',
        category: 'Max Deals'
      },
      {
        id: 'pm-md-3',
        name: 'Max Deal 3 (NEW)',
        description: 'Finger Kabab 4 pcs OR Nuggets 5 pcs (New Deal)',
        price: 390,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/394267e0-ee7b-489f-9a74-afce04df6e4a.jpg?width=150&height=150',
        category: 'Max Deals'
      },

      // Starters Category
      {
        id: 'pm-st-1',
        name: 'Chocolate Lava Cake',
        description: 'Warm, moist chocolate cake with a molten center topped with a delicate touch of sugar for an extra sweet treat.',
        price: 390,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0xj/product/61417553/27d2917a-2bd7-4e6d-8a36-a6bc98ad9c86.jpg?width=150&height=150',
        popular: true,
        category: 'Starters'
      },

      // Strong Pepsi Deal Category
      {
        id: 'pm-pd-1',
        name: 'Pepsi Deal',
        description: 'Medium pizza & 2 Pepsi - 345 ml',
        price: 1250,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/12215435.jpg?width=150&height=150',
        category: 'Strong Pepsi Deal'
      },

      // Max Value Deals Category
      {
        id: 'pm-mvd-1',
        name: 'Max Value Deal 1',
        description: 'Enjoy P.Pan Pizza',
        price: 500,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/37612665.jpg?width=150&height=150',
        popular: true,
        category: 'Max Value Deals'
      },
      {
        id: 'pm-mvd-2',
        name: 'Max Value Deal 2',
        description: 'P.Pan And 345ml drink',
        price: 650,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/37612661.jpg?width=150&height=150',
        category: 'Max Value Deals'
      },
      {
        id: 'pm-mvd-3',
        name: 'Max Value Deal 4',
        description: 'Large Pizza & 1 litre drink',
        price: 1850,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/37612663.jpg?width=150&height=150',
        category: 'Max Value Deals'
      },
      {
        id: 'pm-mvd-4',
        name: 'Max Value Deal 5',
        description: 'Extra Large Pizza & 1 Litre Soft Drink, Serves 4',
        price: 2350,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s4lc/product/50910968/278b1a7d-54ea-4d16-ae3d-6fa8519dcb07.jpg?width=150&height=150',
        category: 'Max Value Deals'
      },

      // 2 Big 2 Better Category
      {
        id: 'pm-2b-1',
        name: '2 Big 2 Better Deal 1',
        description: '2 P.Pan Pizzas, serves 2',
        price: 1050,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/40082724/28104f56-1b8b-445a-80dc-40faa0fa01ed.jpg?width=150&height=150',
        category: '2 Big 2 Better'
      },
      {
        id: 'pm-2b-2',
        name: '2 Big 2 Better Deal 2',
        description: '2 Medium Pizza, serves 4',
        price: 2100,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/40082726/ce61234e-7f75-44d1-85fb-82619a27028f.jpg?width=150&height=150',
        category: '2 Big 2 Better'
      },
      {
        id: 'pm-2b-3',
        name: '2 Big 2 Better Deal 3',
        description: '2 Large Pizza, serves 6',
        price: 3150,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/40082725/66e9f194-df61-481d-ac6f-7e8ed6f0221c.jpg?width=150&height=150',
        category: '2 Big 2 Better'
      },
      {
        id: 'pm-2b-4',
        name: '2 Big 2 Better Deal 4',
        description: 'Enjoy 2 Extra Large Pizza, serves 8',
        price: 4000,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/pvmv/product/50910465/cb60a025-ac62-4662-8b45-62c6a706e09f.jpg?width=150&height=150',
        category: '2 Big 2 Better'
      },

      // Appetizers Category
      {
        id: 'pm-app-1',
        name: 'Cheese Garlic Bread',
        description: 'Garlic butter and cheese on bread baked to perfection. 4 pieces served with tomato sauce',
        price: 400,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177436.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-2',
        name: 'Chicken Nuggets',
        description: 'Crispy fried chicken nuggets! A perfect snack on the go; served with dip sauce',
        price: 390,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177438.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-3',
        name: 'Finger Chicken Kebab',
        description: 'Chicken kebab fingers marinated in traditional spices and served with dip sauce.',
        price: 390,
        image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0xj/product/6406062/2dea72e6-d1b8-44d8-b554-19b5123970b1.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-4',
        name: 'Tangy Wings',
        description: 'Chicken wings topped with tangy sauce; served with dip sauce',
        price: 650,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177443.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-5',
        name: 'Mozzarella Sticks',
        description: 'Crispy on the outside, cheesy on the inside! 4 pieces served with tomato sauce',
        price: 499,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177440.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-6',
        name: 'Fries',
        description: 'Crispy fried potato fries, served with dip sauce',
        price: 450,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177439.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-7',
        name: 'Mayo Dip',
        description: 'Creamy mayonnaise dip for snacks',
        price: 100,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/4598002.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-8',
        name: 'Sriracha Sauce',
        description: 'Hot sauce or chili sauce made from a paste of chili peppers, distilled vinegar, pickled garlic, sugar, and salt',
        price: 100,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/38220099.jpg?width=150&height=150',
        category: 'Appetizers'
      },
      {
        id: 'pm-app-9',
        name: 'Coleslaw',
        description: 'Finely shredded raw cabbage with a salad dressing or condiment',
        price: 100,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/38220100.jpg?width=150&height=150',
        category: 'Appetizers'
      },

      // Chicken Flavors Pizza Category
      {
        id: 'pm-cf-1',
        name: 'Chicken Flavours Pizza',
        description: 'Try our signature pizza! Tikka, Fajita, Mughlai, Creamy Tikka or Spicy Chicken topped with authentic mozzarella. It will keep you coming back for more!',
        price: 900,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/6798596.jpg?width=150&height=150',
        popular: true,
        category: 'Chicken Flavors'
      },

      // Beef & Veggie Pizza Category
      {
        id: 'pm-bv-1',
        name: 'Beef & Veggie Pizza',
        description: 'Satisfy your pizza cravings with our classic baked pizza loaded with spiced minced beef, bell peppers, sweet corn, mushrooms, and olives!',
        price: 900,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/6798595.jpg?width=150&height=150',
        category: 'Beef & Veggie Pizza'
      },

      // Royal Crown Pizza Category
      {
        id: 'pm-rc-1',
        name: 'Royal Crown Pizza Deal 1',
        description: 'Medium Crown Pizza with stuffed cheesy crust and two 345 ml Soft drinks',
        price: 1300,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/14984477.jpg?width=150&height=150',
        category: 'Royal Crown Pizza'
      },
      {
        id: 'pm-rc-2',
        name: 'Royal Crown Pizza Deal 2',
        description: 'Large Crown Pizza with stuffed cheesy crown crust and 1 liter Soft drink',
        price: 1850,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/14984476.jpg?width=150&height=150',
        category: 'Royal Crown Pizza'
      },

      // Lasagne & Pasta Category
      {
        id: 'pm-lp-1',
        name: 'Creamy Chicken Pasta (Signature)',
        description: 'Creamy Sauce, Pasta, Chicken Tikka, Cheese, Capsicum, Sweet Corn & Mushroom (Served with Large Only)',
        price: 500,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/2884397.jpg?width=150&height=150',
        popular: true,
        category: 'Lasagne & Pasta'
      },
      {
        id: 'pm-lp-2',
        name: 'Chicken Pasta',
        description: 'White Sauce, Pasta, Chicken Tikka, Cheese, Capsicum, Sweet Corn & Mushroom (Served with Large Only)',
        price: 500,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177467.jpg?width=150&height=150',
        category: 'Lasagne & Pasta'
      },
      {
        id: 'pm-lp-3',
        name: 'Creamy Chicken Lasagne ( Signature)',
        description: 'Creamy Sauce, Chicken Tikka, 4 Long Strips Of Lasagna Filled With Cheese, & Mushroom (Served with Large Only)',
        price: 550,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/2884399.jpg?width=150&height=150',
        popular: true,
        category: 'Lasagne & Pasta'
      },
      {
        id: 'pm-lp-4',
        name: 'Beef Lasagne',
        description: 'Red Sauce, Marinated Beef, 4 Long Strips Of Lasagna Filled With Cheese, & Mushroom (Served with Large Only)',
        price: 550,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177465.jpg?width=150&height=150',
        category: 'Lasagne & Pasta'
      },

      // Sandwiches Category
      {
        id: 'pm-sw-1',
        name: 'Chicken Sandwich',
        description: 'Tikka, Cheese, Veggie Mayo Sauce, Iceberg Lettuce, Black Olive, Ring Onion, Sriracha Sauce, and Mayo Mustard Sauce. (Serve with Coleslaw, Dip, and Fries)',
        price: 850,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177470.jpg?width=150&height=150',
        category: 'Sandwiches'
      },
      {
        id: 'pm-sw-2',
        name: 'Stick-o-Sandwich',
        description: 'Mayo Mustard Sauce, Chicken Tikka, Onion, Capsicum, Jalapeno, And Cheese (Serve with Coleslaw, Dip, and Fries)',
        price: 750,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/177472.jpg?width=150&height=150',
        category: 'Sandwiches'
      },
      {
        id: 'pm-sw-3',
        name: 'Beef Sandwich',
        description: 'Hunter Beef, Cheese, Veggie Mayo Sauce, Ice Berg, Lettuce,black Olives,Ring Onion ,mustard sauce and garlic sauce served with Coleslaw, Dip sauce and Fries',
        price: 850,
        image: 'https://images.deliveryhero.io/image/fd-pk/products/177471.jpg?width=150&height=150',
        category: 'Sandwiches'
      },

      // Beverages Category
      {
        id: 'pm-bev-1',
        name: 'Pepsi - 345 ml',
        description: 'The bubbly goodness you need with your meals',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013614.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-2',
        name: 'Mountain Dew - 345 ml',
        description: 'The quintessential drink to stimulate your wits',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013615.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-3',
        name: '7up - 345 ml',
        description: 'The bubbly goodness you need with your meals',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13019128.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-4',
        name: 'Diet 7up - 345 ml',
        description: 'Quench your thirst with the tastiest drinks',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13019130.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-5',
        name: 'Diet Pepsi - 345 ml',
        description: 'The drink you need to boost your day',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013619.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-6',
        name: 'Mirinda - 345 ml',
        description: 'The ultimate drink to brighten up your day',
        price: 120,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013617.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-7',
        name: 'Pepsi - 1 Litre',
        description: 'Bottled up fizzy fun',
        price: 200,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013648.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-8',
        name: 'Mountain Dew - 1 Litre',
        description: 'The ultimate drink to enliven your senses',
        price: 200,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013650.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-9',
        name: '7up - 1 Litre',
        description: 'Need some refreshment? Have a quick drink',
        price: 200,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13019134.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-10',
        name: 'Mirinda - 1 Litre',
        description: 'Amplify your enjoyment with fizzy goodness',
        price: 200,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013647.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-11',
        name: 'Pepsi - 1.5 Litre',
        description: 'What you need to celebrate good moments',
        price: 250,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013784.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-12',
        name: 'Mountain Dew - 1.5 Litre',
        description: 'Sweet and tangy effervescence in your mouth to recharge you',
        price: 250,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013786.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-13',
        name: '7up - 1.5 Litre',
        description: 'Nothing brightens your day like a cold fizzy drink',
        price: 250,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13019137.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-14',
        name: 'Mirinda - 1.5 Litre',
        description: 'Maximize entertainment with this drink',
        price: 250,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013787.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-15',
        name: 'Aquafina Water - 500 ml',
        description: 'Drink it with your food or carry it around, water is your companion for the whole day.',
        price: 80,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013900.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-16',
        name: 'Aquafina Water - 1.5 Litre',
        description: 'Water as fresh as from the river',
        price: 150,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/13013899.jpg?width=150&height=150',
        category: 'Beverages'
      },
      {
        id: 'pm-bev-17',
        name: 'Slice Juice',
        description: 'Cherrish fresh mango juice with your food',
        price: 100,
        image: 'https://images.deliveryhero.io/image/fd-pk/Products/85014153.jpg?width=150&height=150',
        category: 'Beverages'
      }
    ]
  },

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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    dealTag: 'Rs.1161 off Rs.1161',
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/f1y9-listing.jpg?width=400&height=225',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
    menu: [
      { id: 'ks-1', name: 'Karachi Chicken Biryani Single', description: 'Famous spicy red masala chicken biryani with big potato.', price: 360, originalPrice: 420, category: 'Biryani', popular: true },
      { id: 'ks-2', name: 'Murgh Yakhni Pulao', description: 'Chicken infused long grain aromatic broth pulao.', price: 380, category: 'Pulao' }
    ]
  },
  {
    id: 's7hx',
    name: "Domino's Pizza",
    slug: 'dominos-pizza-f-7',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/s7hx-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: '10000+',
    deliveryTime: 'From 40 min',
    priceRange: '$$$',
    cuisines: ['Pizza', 'Fast Food'],
    deliveryFee: 0,
    freeDeliveryFirstOrder: false,
    inStorePrice: true,
    address: 'Islamabad',
    menu: [
      // POPULAR & DAILY DEALS
      {
        id: 'dm-pop-1',
        name: 'Small Pizzas Special',
        description: '2 Small Pizzas of your favorite flavors',
        price: 850,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/1f3b3103b43e2d6da5a027e645308a20.jpg?width=220&height=220'
      },
      {
        id: 'dm-pop-2',
        name: 'Epic Large',
        description: '1 Large Pizza and 1.5 Ltr Drink.',
        price: 1800,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/868282370ebbea3337211842cc8c28b5.jpg?width=220&height=220'
      },
      {
        id: 'dm-pop-3',
        name: 'Super Cheese',
        description: 'Pizza sauce base with cheese and cheese some more cheese.',
        price: 650,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/83d9119a3715c379b0e141cea291eeaa.jpg?width=220&height=220'
      },
      {
        id: 'dm-pop-4',
        name: 'Epic Medium',
        description: '1 Medium Pizza and 2 Small Drinks.',
        price: 1350,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/9294319cbe5d00427589cf976d23cee1.jpg?width=220&height=220'
      },
      {
        id: 'dm-pop-5',
        name: 'Epic Double Large',
        description: '2 Large Classic Pizzas + FREE 1.5 LTR Drink',
        price: 3400,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/28689e8af9631978d39b1165a25270d4.jpg?width=220&height=220'
      },
      {
        id: 'dm-pop-6',
        name: 'MyBox Pizza + 2 Sides',
        description: 'Create your own Combo by selecting from a variety of Pizzas, Sides, Desserts, Chicken.',
        price: 1050,
        category: 'Popular',
        popular: true,
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/49f32e3c7a979338d7e3a340d576e2ae.jpg?width=220&height=220'
      },

      // DAILY DEALS
      {
        id: 'dm-deal-1',
        name: 'Too Loaded For Two',
        description: '2 Pizza rolls (Any flavor) + 2 drinks + 1 lave cake.',
        price: 1350,
        category: 'DAILY DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/107e1d50a538b197a21523c707ae6464.jpg?width=150&height=150'
      },
      {
        id: 'dm-deal-2',
        name: 'Small Pizza Deal in Rs. 550',
        description: 'Rs. 100 Rs Off on Small Pizza',
        price: 550,
        category: 'DAILY DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/34af821a437ed0c78e8c1d6df467e719.jpg?width=150&height=150'
      },
      {
        id: 'dm-deal-3',
        name: 'Strong Pepsi Deal',
        description: 'Meltz + 345ml Drink.',
        price: 550,
        category: 'DAILY DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4501b95fc982025d4656a55a510c6d86.jpg?width=150&height=150'
      },

      // MYBOX PIZZA
      {
        id: 'dm-mbp-1',
        name: 'MyBox Pizza + 1 Side',
        description: 'Create your own Combo by selecting from a variety of Pizzas, Sides, Desserts, and Chicken.',
        price: 750,
        category: 'MYBOX PIZZA',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/80ddb9f2db11bfb5599065e03b5ed7af.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbp-2',
        name: 'MyBox Pizza + 1 Side + Drink',
        description: 'Create your own Combo by selecting from a variety of Pizzas, Sides, Desserts, Chicken & Drink.',
        price: 850,
        category: 'MYBOX PIZZA',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/b7196ac3fec9bc79fe14c08e0c1bb203.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbp-3',
        name: 'MyBox Pizza + 2 Sides with Drink',
        description: 'Create your own Combo by selecting from a variety of Pizzas, Sides, Desserts, Chicken & Drink.',
        price: 1150,
        category: 'MYBOX PIZZA',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/51d500eb9f07c66a58931faee29d17c8.jpg?width=150&height=150'
      },

      // MYBOX MELTZ
      {
        id: 'dm-mbm-1',
        name: 'MyBox Meltz + 1 Side + Dip',
        description: 'Create your own Combo by selecting from a variety of Meltz, Sides, Desserts, and Chicken.',
        price: 750,
        category: 'MYBOX MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e4d3111da80518caff39c48a3769491c.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbm-2',
        name: 'MyBox Meltz + 1 Side + Dip + Drink',
        description: 'Create your own Combo by selecting from a variety of Meltz, Sides, Desserts, Chicken & Drink.',
        price: 850,
        category: 'MYBOX MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/39651578a10728e78bc714837290379f.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbm-3',
        name: 'MyBox Meltz + 2 Sides + Dip',
        description: 'Create your own Combo by selecting from a variety of Meltz, Sides, Desserts, Chicken.',
        price: 1050,
        category: 'MYBOX MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/0b2dde93fab06eb310f7fe5eb46d47f4.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbm-4',
        name: 'MyBox Meltz + 2 Sides + Dip + Drink',
        description: 'Create your own Combo by selecting from a variety of Meltz, Sides, Desserts, Chicken & Drink.',
        price: 1150,
        category: 'MYBOX MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/6b2b2742aa3c654432143f639b5a181b.jpg?width=150&height=150'
      },

      // MYBOX PIZZA ROLLS
      {
        id: 'dm-mbpr-1',
        name: 'MyBox Loaded Pizza Roll+ 1 Side + Dip',
        description: 'Create your own Combo by selecting from a variety of Loaded Pizza Rolls, Sides, Desserts, and Chicken.',
        price: 750,
        category: 'MYBOX PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/c31a56d6780fdec700ee841fca5647b1.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbpr-2',
        name: 'MyBox Loaded Pizza Roll + 1 Side + Dip + Drink',
        description: 'Create your own Combo by selecting from a variety of Loaded Pizza Rolls, Sides, Desserts, Chicken & Drink.',
        price: 850,
        category: 'MYBOX PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/ad0823d994c22961bc103cf21ecd4fe2.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbpr-3',
        name: 'MyBox Loaded Pizza Roll + 2 Sides + Dip',
        description: 'Create your own Combo by selecting from a variety of Loaded Pizza Rolls, Sides, Desserts, Chicken.',
        price: 1050,
        category: 'MYBOX PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/babf6ffaff71312d73aa6f7e95fee645.jpg?width=150&height=150'
      },
      {
        id: 'dm-mbpr-4',
        name: 'MyBox Loaded Pizza Roll + 2 Sides + Dip + Drink',
        description: 'Create your own Combo by selecting from a variety of Loaded Pizza Rolls, Sides, Desserts, Chicken & Drink.',
        price: 1150,
        category: 'MYBOX PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e3fff874a04385fd290a551bf078e95d.jpg?width=150&height=150'
      },

      // EPIC DEALS
      {
        id: 'dm-epic-2',
        name: 'Epic Double Medium',
        description: '2 Medium Classic Pizzas + FREE 1.5 LTR Drink​',
        price: 2500,
        category: 'EPIC MEDIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/1ac2780697dd8d1dea84ad2bd321d979.jpg?width=150&height=150'
      },

      // GATHERING DEALS
      {
        id: 'dm-gath-1',
        name: 'Gathering For Four',
        description: '2 Medium Classic Pizza’s + 2 Sides + 1.5 LTR Drink.',
        price: 3200,
        category: 'GATHERING DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/fac3f60c6c4f6fb1c17e61b0c734deaf.jpg?width=150&height=150'
      },
      {
        id: 'dm-gath-2',
        name: 'Gathering For Six',
        description: '2 Large Classic Pizza’s + 2 Sides + 1.5 LTR Drink.',
        price: 5250,
        category: 'GATHERING DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/a08fcec5996350874c7c08fce3ff33e8.jpg?width=150&height=150'
      },
      {
        id: 'dm-gath-3',
        name: 'Pizza N Wings',
        description: '1 Medium Classic Pizza’s + 6 pcs Wings + 2 Small Drinks.',
        price: 1700,
        category: 'GATHERING DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4490ea7e4ec3cbe15143a9551f7ac92b.jpg?width=150&height=150'
      },

      // CLASSIC FLAVORS
      {
        id: 'dm-clf-1',
        name: 'Creamy Tikka',
        description: 'Cheese mayo base, mozzarella cheese, chicken tikka chunks, onions and jalapenos.',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/ff50d26ef7634fa80a174120e25b9d8f.jpg?width=150&height=150'
      },
      {
        id: 'dm-clf-2',
        name: 'Alfredo Pizza',
        description: 'Alfredo sauce, oregano, cheddar cheese, marinated grilled chicken, mushrooms and mozzarella cheese',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d580fcb7c471ee7e42074c5ce48e7244.jpg?width=150&height=150'
      },
      {
        id: 'dm-clf-3',
        name: 'Secret Sauce Boss',
        description: 'Secret Sauce Base, Mozzarella Cheese, Tex Mex Chicken, Olives, Capsicum, Onions, and topped with our Secret Sauce.',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4cc7a1cde9dd3818e09518f62323d4eb.jpg?width=150&height=150'
      },
      {
        id: 'dm-clf-4',
        name: 'Chicken Tikka',
        description: 'Pizza sauce base, mozzarella cheese, chicken tikka chunks and onions.',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/835ec9f3cd5f4a2776ecbfeaa863ec4b.jpg?width=150&height=150'
      },
      {
        id: 'dm-clf-5',
        name: 'Chicken Fajita',
        description: 'Pizza sauce base, mozzarella cheese, spicy chicken chunks, onions, and green peppers.',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/c11bec316d937621bce37bfdfa5968b1.jpg?width=150&height=150'
      },
      {
        id: 'dm-clf-6',
        name: 'Only Veggie',
        description: 'Pizza sauce base, mozzarella cheese, onions, green peppers, mushrooms and black olives',
        price: 650,
        category: 'CLASSIC FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7e46212d6131ef36c30381843854f63d.jpg?width=150&height=150'
      },

      // FAVORITE FLAVORS
      {
        id: 'dm-fav-1',
        name: 'Peri Peri',
        description: 'Pizza sauce base, mozzarella cheese, spicy chicken chunks, onions and green peppers topped with peri peri sauce.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/663db2cb84b9fa3891c61ea06215808d.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-2',
        name: 'Legend Dynamite',
        description: 'Cheddar cheese base, mozzarella cheese, grilled chicken, onions and oregano topped dynamite sauce.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/ed046f1488ea25aa1e8af1f9cddd4ac9.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-3',
        name: 'American BBQ Chicken',
        description: 'BBQ sauce base, mozzarella cheese, spicy chicken chunks and onions.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/324cf27c82987e5941eb6917d533c839.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-4',
        name: 'Legend Ranch',
        description: 'Cheddar cheese base, mozzarella cheese, grilled chicken, onions and oregano topped with ranch sauce.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/28b592e408b399c639cd2cbf8f535404.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-5',
        name: 'Chicken Seekh Kebab',
        description: 'Pizza sauce base, mozzarella cheese, chicken seekh kebab, green chilies and onions topped with ranch sauce.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/48dc430663b23434ecb89434096a570d.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-6',
        name: 'Creamy Peri Peri',
        description: 'Cheese mayo base, mozzarella cheese, spicy chicken chunks, green peppers, onions and jalapenos topped with peri peri sauce.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/464df0bdaa51f89e7f51c2b62474607a.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-7',
        name: 'Tex-Mex',
        description: 'Pizza sauce base, mozzarella cheese, Tex-Mex chicken chunks, onions, green peppers, jalapenos, black olives and oregano.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/451e00f219e037e2d96ff6e9dcebc8c9.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-8',
        name: 'Hawaiian Chicken',
        description: 'Pizza sauce base, mozzarella cheese, chicken chunks and pineapples.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7cba9ddc1d0e85a1ebec86fc9e4b0f3a.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-9',
        name: 'Smoked Sausage',
        description: 'Pizza sauce base, mozzarella cheese, smoked chicken sausages and mushrooms topped with BBQ seasoning.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/cfd75bfe89d0f87087923b828efdf669.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-10',
        name: 'Crispy Chicken Cheese Burger',
        description: 'Cheddar sauce base, mozzarella cheese, crispy chicken chunks and pickled cucumbers topped with burger sauce and ranch sauce',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/421bdacaa9613fa7ebaca13b062d79f6.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-11',
        name: 'Flaming Crispy Chicken Cheese Burger',
        description: 'Cheddar sauce base, mozzarella cheese, crispy chicken chunks, onions and pickled cucumbers topped with burger sauce and peri peri sauce',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/5c51d241d4fc1936376da2ab16109db7.jpg?width=150&height=150'
      },
      {
        id: 'dm-fav-12',
        name: 'Pakistani Hot',
        description: 'Pizza sauce base, mozzarella cheese, spicy chicken chunks, onions, green peppers and green chilies.',
        price: 750,
        category: 'FAVORITE FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d03835221deb827da04d6ae6e67e0f4e.jpg?width=150&height=150'
      },

      // PREMIUM FLAVORS
      {
        id: 'dm-prm-1',
        name: 'Pepperoni Hot',
        description: 'Pizza sauce base, mozzarella cheese, pepperoni and jalapenos and topped with sriracha hot sauce',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/a3293cb64ce59de736ae846d1a697c0c.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-2',
        name: 'Mushroom & Pepperoni',
        description: 'Pizza sauce base, mozzarella cheese, fresh mushrooms and beef pepperoni.',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/370f8cbb6588f4eb2ab05457407a9573.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-3',
        name: 'Pepperoni Passion',
        description: 'Pizza sauce base, mozzarella cheese and beef pepperoni.',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/834b5322732dd48d6028523a2f97629e.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-4',
        name: 'Chicken Supreme',
        description: 'Pizza sauce base, mozzarella cheese, chicken tikka chunks, Tex-Mex chicken chunks, chicken sausages, black olives, jalapenos, green chilies, onions and green peppers',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/074c34eb80169625f255124bf46c48c9.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-5',
        name: 'Extravaganza',
        description: 'Pizza sauce base, mozzarella cheese, beef chunks, beef pepperoni, onions, green peppers, mushrooms and black olives',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4b04a937edcf28ae818534e8a8c2aecc.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-6',
        name: 'Italiano',
        description: 'Pepperoni, mushrooms & beef.',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e6dc93d0223b6cefbb029a6ac3789a38.jpg?width=150&height=150'
      },
      {
        id: 'dm-prm-7',
        name: 'Beef Cheese Burger',
        description: 'Cheddar sauce base, mozzarella cheese, beef chunks, pickled cucumbers, topped with burger sauce and ketchup.',
        price: 850,
        category: 'PREMIUM FLAVORS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/b7bac4830fdd8259edc255b6dcd22c7d.jpg?width=150&height=150'
      },

      // SUPER LOADED PIZZAS
      {
        id: 'dm-sl-1',
        name: 'Super Loaded Seekh Kebab',
        description: '50% More Cheese and 50% More Chicken seekh kebab chunks, onions, and green chilies with pizza base sauce topped with ranch sauce.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/dc65ad2db625859caf2eaee4d9e02a8d.jpg?width=150&height=150'
      },
      {
        id: 'dm-sl-2',
        name: 'Super Loaded Fajita',
        description: '50% More Cheese and 50% More Chicken with onions, green peppers, jalapeños, black olives, and oregano.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7d84975da9f8b33b83a48753e6622e0a.jpg?width=150&height=150'
      },
      {
        id: 'dm-sl-3',
        name: 'Super Loaded Peri Peri',
        description: '50% More Cheese and 50% More Chicken with onions, and green peppers topped with Peri Peri Sauce.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/a53035522989673fa01aa9c997817a22.jpg?width=150&height=150'
      },
      {
        id: 'dm-sl-4',
        name: 'Super Loaded Creamy Tikka',
        description: '50% More Cheese and 50% More Chicken with onions and jalapeños with cheesy mayo base sauce.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/08f39d00e9176417dcecc0670b95dcdf.jpg?width=150&height=150'
      },
      {
        id: 'dm-sl-5',
        name: 'Super Loaded Tex Mex',
        description: '50% More Cheese and 50% More Chicken with onions, green peppers, jalapeños, black olives, and oregano.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/aa286242c0323494a133ba0418827709.jpg?width=150&height=150'
      },
      {
        id: 'dm-sl-6',
        name: 'Super Loaded Pepperoni Passion',
        description: '50% More Cheese and 50% More Pepperoni with pizza sauce base.',
        price: 2000,
        category: 'SUPER LOADED PIZZAS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/f222079a403dc48a7b7422c49e3d4e72.jpg?width=150&height=150'
      },

      // PREMIUM DEALS
      {
        id: 'dm-prd-1',
        name: 'Mozzarella Stuffed Crust',
        description: '1 Mozzarella Stuffed Crust Pizza with 1.5 Ltr drink.',
        price: 2000,
        category: 'PREMIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/9dc8ed2f7942ada65f8c934c7a0c80b2.jpg?width=150&height=150'
      },
      {
        id: 'dm-prd-2',
        name: 'Creamy Kebab Stuffed Crust',
        description: '1 Creamy Kebab Stuffed Crust Pizza with 1.5 Ltr drink.',
        price: 2000,
        category: 'PREMIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d238b2960de23382d9fc1aad43aecc4a.jpg?width=150&height=150'
      },
      {
        id: 'dm-prd-3',
        name: 'Cheese Burst Large',
        description: '1 Large Cheese Burst Pizza with Large Drink..',
        price: 2300,
        category: 'PREMIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/1952d6d234ad21fc60a9fb34c2101dc1.jpg?width=150&height=150'
      },
      {
        id: 'dm-prd-4',
        name: 'Double Melt Deal Large',
        description: '1 Large Double Melt Pizza with Large Drink.',
        price: 2900,
        category: 'PREMIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/1513dc399925d5e22e2e273fa78cb8ed.jpg?width=150&height=150'
      },
      {
        id: 'dm-prd-5',
        name: 'Super Loaded Large',
        description: '1 Super Loaded Large Pizza + 1.5 Ltr Drink',
        price: 2000,
        category: 'PREMIUM DEALS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4863fca1f5f03704ccc14a9e31fb36fb.jpg?width=150&height=150'
      },

      // LOADED PIZZA ROLLS
      {
        id: 'dm-pr-1',
        name: 'Chicken Tikka Pizza Roll + Dip',
        description: 'Pizza sauce, mozzarella cheese, chicken tikka chunks, onions, and dynamite sauce wrapped in our oven baked, always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/9645ba3fb39b455035a8fbccc2434ebb.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-2',
        name: 'Alfredo Pizza Roll + Dip',
        description: 'Alfredo sauce, oregano, cheddar cheese, mozzarella cheese, marinated grilled chicken and mushrooms wrapped in our oven-baked, always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/57a14f1fc59627f7df5f938337d7f01a.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-3',
        name: 'Peri Peri Pizza Roll + Dip',
        description: 'Cheese mayo, mozzarella cheese, spicy chicken chunks, onions, green peppers and Peri Peri sauce wrapped in our oven baked, always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/22163f795faa6e7799003e8b19fe84e7.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-4',
        name: 'Chicken Supreme Pizza Roll + Dip',
        description: 'Pizza sauce, mozzarella cheese, chicken tikka chunks, Tex Mex chicken chunks, chicken sausages, black olives, jalapenos, green chilies, onions, green peppers, and cheese mayo wrapped in our oven baked, always fresh dough.',
        price: 550,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/5792baf31311a96d103b51d5b94e2945.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-5',
        name: 'Flaming Chicken Cheese Pizza Roll',
        description: 'Cheddar Sauce, Peri peri sauce, mozzarella cheese, onions, pickled cucumbers, Kickers and Burger sauce wrapped in our oven baked always fresh dough',
        price: 550,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7abe034bce324977c50e2727e0ffaea0.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-6',
        name: 'Mushroom and Pepperoni Pizza Roll',
        description: 'Pizza sauce, mozzarella cheese, pepperoni, and mushrooms wrapped in our oven baked always fresh dough.',
        price: 550,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/02b9291401db5a387ad359bccd1d7220.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-7',
        name: 'Smoked Sausage Pizza Roll + Dip',
        description: 'Pizza sauce, mozzarella cheese, Chicken sausages, Mushrooms, and cheese mayo sauce wrapped in our oven baked always fresh dough',
        price: 550,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/400c3b652b54dbbf1c8a3824161187f2.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-8',
        name: 'American BBQ Chicken Pizza Roll +Dip',
        description: 'American BBQ sauce, mozzarella cheese, chicken tikka, onions, and cheese mayo sauce wrapped in our oven baked always fresh dough',
        price: 550,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/c32793295fabded07c42c79ad1c4cf12.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-9',
        name: 'Only Veggie Pizza Roll + Dip',
        description: 'Pizza sauce, mozzarella cheese, onions, green peppers, mushrooms, olives and cheese mayo wrapped in our oven baked always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4f2780333be16b661ff92b7289ee324e.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-10',
        name: 'Secret Sauce Boss Pizza Roll + Dip',
        description: 'Secret sauce, mozzarella cheese, Tex Mex chicken, olives, capsicum, and onions wrapped in our oven baked, always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/b4d182cb9ee83e6eac46ba0fc0b12d59.jpg?width=150&height=150'
      },
      {
        id: 'dm-pr-11',
        name: 'Chicken Seekh Kebab Pizza Roll + Dip',
        description: 'Pizza sauce, mozzarella cheese, chicken seekh kebab, green chilies, onions, and ranch sauce wrapped in our oven baked, always fresh dough.',
        price: 500,
        category: 'PIZZA ROLLS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e46daf3a1a74fc9801f0c3fe7e7b6267.jpg?width=150&height=150'
      },

      // MELTZ
      {
        id: 'dm-mlt-1',
        name: 'Meltz Creamy Peri',
        description: 'Cheese mayo, mozzarella cheese, spicy chicken chunks, green peppers, jalapenos, black olives, and oregano folded & packed with our signature Crunchy Thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/0c5defd47f9e8d74568a6dc5f6420d99.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-2',
        name: 'Meltz Alfredo',
        description: 'Alfredo sauce, oregano, cheddar cheese, mozzarella cheese, marinated grilled chicken and mushrooms, packed in our signature crunchy thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/c41ca7cf236c37b4de8748aa761aa2e5.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-3',
        name: 'Meltz Smokey Chicken Tikka',
        description: 'Pizza sauce, mozzarella cheese, chicken tikka chunks, onions, and jalapenos folded & packed with our signature Crunchy Thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d582f244f3abf134872435f90eea3be4.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-4',
        name: 'Meltz Only Veggie',
        description: 'Pizza sauce, mozzarella cheese, onions, green peppers, mushrooms, and black olives folded & packed with our signature Crunchy Thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/99467eb1706e8082d0e81415d8ddc97d.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-5',
        name: 'Meltz Flaming Cheese Burger',
        description: 'Cheddar sauce, mozzarella cheese, crispy chicken chunks, onions, pickled cucumbers and our secret burger sauce folded & packed with our signature Crunchy Thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/32cba82e92fd9ff16222d7b9f6b909cc.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-6',
        name: 'Meltz Legend Ranch',
        description: 'Cheddar sauce, mozzarella cheese, grilled chicken, onions, oregano, and ranch sauce folded & packed with our signature Crunchy Thin crust.',
        price: 500,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/762651a1f3b50ac8a3e4dd18d0b13a72.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-7',
        name: 'Meltz Pepperoni',
        description: 'Our signature Thin N Crispy crust, folded & packed with flavor and mozzarella beef pepperoni.',
        price: 550,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/a64698ee61c376db5167ff177d01c891.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-8',
        name: 'Meltz Chicken Supreme',
        description: 'Pizza sauce, mozzarella cheese, chicken tikka chunks, tex-mex chicken chunks, chicken sausages, black olives, jalapenos, green chilies, onions, green peppers folded & packed with our signature Crunchy Thin crust.',
        price: 550,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/8ed739c0f34db956a807c9f76098440b.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-9',
        name: 'Meltz Four Cheese',
        description: 'Pizza sauce topped with cheese, cheese and some more cheese folded & packed with our signature Crunchy Thin crust.',
        price: 550,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7e409e78818882dc1cc9e57b6e5e25de.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-10',
        name: 'Meltz Beef Cheese Burger',
        description: 'Cheddar sauce mozzarella cheese, beef chunks, pickled cucumbers, and secret burger sauce folded & packed with our signature Crunchy Thin crust.',
        price: 550,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d180575c6f3eaad030a258f4936aa788.jpg?width=150&height=150'
      },
      {
        id: 'dm-mlt-11',
        name: 'Meltz Pakistani Hot',
        description: 'Pizza sauce, mozzarella cheese, beef pepperoni, jalapenos, and siracha hot sauce folded & packed with our signature Crunchy Thin crust.',
        price: 550,
        category: 'MELTZ',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7dcdebac7e92094831641c396998b981.jpg?width=150&height=150'
      },

      // CHICKEN CORNER
      {
        id: 'dm-chk-1',
        name: 'Chicken and Chips',
        description: 'Enjoy 5 strips of our oven-baked crispy chicken with fries combo.',
        price: 850,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e1f2f6b30db842fbc7df30423670ee26.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-2',
        name: '4 Pcs Chicken Wings',
        description: 'Oven baked spicy wings, tossed with sauce of your choice',
        price: 450,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/ad3eb238ed6df8d538d9cb839f036fce.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-3',
        name: '6 Pcs Chicken Wings',
        description: '6 Pieces of scrumptious oven baked spicy wings available in Mild, BBQ, Hot and Peri Peri flavors',
        price: 650,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/157322141561c9d0c7c816ff49f709ee.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-4',
        name: '12 Pcs Chicken Wings',
        description: '12 Pieces of scrumptious oven baked spicy wings available in Mild, BBQ, Hot and Peri Peri flavors',
        price: 1150,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/aabf2711cb0275649fa76fa6a6daa8ab.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-5',
        name: '4 Pcs Chicken Kickers',
        description: '4 pieces of 100% chicken breast, lightly coated with spicy golden crumbing, served with a dip of your choice',
        price: 450,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/ce2e20aa91a8f59f5bec8e919082222f.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-6',
        name: '6 Pcs Chicken Kickers',
        description: '6 pieces of 100% chicken breast, lightly coated with spicy golden crumbing, served with a dip of your choice',
        price: 650,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/eb004672bd81c40b1736d2951b2b3b1c.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-7',
        name: '12 Pcs Chicken Kickers',
        description: '12 pieces of 100% chicken breast, lightly coated with spicy golden crumbing, served with a dip of your choice',
        price: 1150,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/86c0ee2d62782005021f503fa0155b0e.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-8',
        name: '4 Pcs Chicken Strips',
        description: 'Enjoy 4 strips of our oven-baked crispy chicken with a dip of your choice',
        price: 600,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/5103fb52c91a146d5f520ed0040657e3.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-9',
        name: '6 Pcs Chicken Strips',
        description: 'Enjoy 6 strips of our oven-baked crispy chicken with a dip of your choice',
        price: 750,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7038d96f11c9dfc57af46c5e3407a082.jpg?width=150&height=150'
      },
      {
        id: 'dm-chk-10',
        name: '8 Pcs Chicken Strips',
        description: 'Enjoy 8 strips of our oven-baked crispy chicken with two dips of your choice',
        price: 1150,
        category: 'CHICKEN CORNER',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/4c83738338ba7769269e17e1e349e4b5.jpg?width=150&height=150'
      },

      // BREADS
      {
        id: 'dm-brd-1',
        name: 'Garlic Bread Sticks',
        description: 'Freshly baked garlic bread sticks topped with oregano.',
        price: 400,
        category: 'BREADS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7a5310b915e10ce608c773e5678f1789.jpg?width=150&height=150'
      },
      {
        id: 'dm-brd-2',
        name: 'Parmesan Bread Bites',
        description: 'Freshly baked dough bites with garlic paste, topped with parmesan cheese, and served with marinara dipping sauce',
        price: 600,
        category: 'BREADS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/1668a9dd1ee166384ccf9ecfea2ac42a.jpg?width=150&height=150'
      },
      {
        id: 'dm-brd-3',
        name: 'Cheesy Garlic Bread',
        description: 'Freshly-baked garlic bread topped with herbs & cheese',
        price: 600,
        category: 'BREADS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/187593b3fa91704680baced65eb339df.jpg?width=150&height=150'
      },

      // DESSERTS
      {
        id: 'dm-des-1',
        name: 'Lava Cake - 1 Pc',
        description: 'Milk chocolate cake with a molten center, dusted with icing sugar',
        price: 400,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/64a0e941518e97ac25a2414eea63cd76.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-2',
        name: 'Choco Crunchy Fold',
        description: 'A thick layer of chocolate and cream cheese topped with cinnamon, all packed in a crispy crunchy baked bread and served with vanilla icing.',
        price: 600,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/24d33f403bc2d117507d3d1f40f72567.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-3',
        name: 'Lava Cake - 2 Pcs',
        description: 'Milk chocolate cake with a molten center, dusted with icing sugar',
        price: 750,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/5af28105282b624eb7d2cb82c3899d34.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-4',
        name: 'Cinna Bites',
        description: 'Bite sized oven baked bread topped with cinnamon & served with vanilla icing.',
        price: 400,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/b73c52f386b8c5699b70a1db052a3548.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-5',
        name: 'Choco Bread',
        description: 'Freshly-baked bread covered with chocolate & sprinkled with icing sugar',
        price: 400,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7aec5a74874d8b87617c5607753cd8b8.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-6',
        name: 'Choco Bread Twists',
        description: 'Freshly baked twisted soft bread served with Chocolate DIP',
        price: 400,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d56097eb0912233a2ce9b55c8ac1f865.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-7',
        name: 'Pop Dots',
        description: 'Eight chocolate-filled, crunchy treats sprinkled with icing sugar',
        price: 400,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/fdb1e70817435c02fcd9e013b84d876f.jpg?width=150&height=150'
      },
      {
        id: 'dm-des-8',
        name: 'Lava Cake - 3 Pcs',
        description: 'Milk chocolate cake with a molten center, dusted with icing sugar',
        price: 1100,
        category: 'DESSERTS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/38468c268bf82bff9581eff856ff3ded.jpg?width=150&height=150'
      },

      // FRIES & SIDES
      {
        id: 'dm-fr-1',
        name: 'Crinkle Oven Baked Fries',
        description: 'Oven-baked, crunchy crinkle-cut chips',
        price: 400,
        category: 'FRIES',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/270114041a609c53d5eaf5cd8668e6df.jpg?width=150&height=150'
      },
      {
        id: 'dm-fr-2',
        name: 'Potato Wedges',
        description: 'Oven-baked, crispy potato chunks with our secret seasoning',
        price: 450,
        category: 'FRIES',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/8b7c5c6f33dfb71ac7ad45ed1604a491.jpg?width=150&height=150'
      },

      // DIPS
      {
        id: 'dm-dip-1',
        name: 'Hot Dip',
        description: 'Chili Hot Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/74715237495a9f54c134198adc8d2344.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-2',
        name: 'BBQ Dip',
        description: 'BBQ Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/92a711ec8e8292d190457ffec9c69bf7.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-3',
        name: 'Marinara Dip',
        description: 'Traditional Marinara Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d5f3ec5f8696da932398b0d697a8a524.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-4',
        name: 'Ranch Dip',
        description: 'Classic Ranch Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/2f2eceb2d7c6dcd0eb24c733abcc1b78.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-5',
        name: 'Peri Peri Dip',
        description: 'Peri Peri Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/0ff48999f0ff7804acedb2bcd1281c75.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-6',
        name: 'Garlic Mayo Dip',
        description: 'Garlic Mayo Sauce',
        price: 85,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/7214b65db2cd9b6ac1aed5e1f3867ef1.webp?width=150&height=150'
      },
      {
        id: 'dm-dip-7',
        name: 'Ketchup',
        description: 'Big Dip Ketchup',
        price: 50,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/805a9f8162679e2081de2c3bb85c68e9.jpg?width=150&height=150'
      },
      {
        id: 'dm-dip-8',
        name: 'Chili Garlic',
        description: 'Big Dip Chilli garlic',
        price: 50,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/6987091ca45633355241330303279895.jpg?width=150&height=150'
      },
      {
        id: 'dm-dip-9',
        name: 'Condiment Bag',
        description: 'Ketchup, chili garlic sauce, and chili flakes sachets served.',
        price: 25,
        category: 'DIPS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/47a8dd896f021fcecdd8b2d77917f8ae.jpg?width=150&height=150'
      },

      // DRINKS
      {
        id: 'dm-drk-1',
        name: 'PEPSI',
        description: 'PEPSI 345ml chilled',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/0e41e9c83fc570cbddc580a35f26f9c8.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-2',
        name: 'STING',
        description: 'STING Berry Blast',
        price: 150,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/e06f2f776fee1e860664869472176346.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-3',
        name: '7UP',
        description: '7UP 345ml chilled',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/b38c17f97607a670f0f75c931f9373b8.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-4',
        name: 'MOUNTAIN DEW',
        description: 'Mountain Dew 345ml',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/bcec869283e65b877c89ab21f74f5fe0.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-5',
        name: 'AQUAFINA',
        description: 'Aquafina Mineral Water 500ml',
        price: 50,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/fefe2dbd6f2b90280369a4492518dd8e.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-6',
        name: 'PEPSI ZERO',
        description: 'Pepsi Zero 345ml',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/95154b7b5a2b41df86ad3574e4ed679e.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-7',
        name: '7UP MINT LEMONADE',
        description: '7Up Mint Lemonade',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/d68ef3cb727cc246fd294c066ad0f4b6.jpg?width=150&height=150'
      },
      {
        id: 'dm-drk-8',
        name: 'MIRINDA',
        description: 'Mirinda Orange 345ml',
        price: 130,
        category: 'DRINKS',
        image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/dominos_uat/721ed0a84b1ef27cd39d1168fae5431b.jpg?width=150&height=150'
      }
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
    dealTag: 'Rs.320 off Rs.320',
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
    menu: [
      { id: 'sv-1', name: 'Savour Special Pulao with 2 Shami Kebabs & Chicken Piece', description: 'The undisputed pride of Islamabad - fragrant basmati pulao served with two tender shami kebabs and golden roasted chicken piece.', price: 590, category: 'Signature Pulao', popular: true },
      { id: 'sv-2', name: 'Chicken Roast Leg Piece', description: 'Crispy spiced marinated chicken roast.', price: 340, category: 'Sides', popular: true },
      { id: 'sv-3', name: 'Savour Zarda Sweet Rice', description: 'Traditional sweetened saffron rice with nuts and gulab jamun.', price: 210, category: 'Desserts' },
      { id: 'sv-4', name: 'Extra Shami Kebab', description: 'Authentic Savour beef shami kebab.', price: 90, category: 'Sides' }
    ]
  },
  {
    id: 'kx63',
    name: 'S A Home Foods',
    slug: 's-a-home-foods-kx63',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/kx63-listing.jpg?width=400&height=225',
    rating: 4.8,
    reviewCount: 'New',
    deliveryTime: 'From 15 min',
    priceRange: '$',
    cuisines: ['Pakistani', 'Home Food'],
    deliveryFee: 0,
    originalDeliveryFee: 69,
    freeDeliveryFirstOrder: true,
    isNew: true,
    address: 'Islamabad',
    menu: [
      { id: 'sah-1', name: 'Aloo Qeema with 2 Chapati', description: 'Homestyle minced meat and potato curry with soft chapatis.', price: 420, category: 'Home Meals', popular: true }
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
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
    address: 'Islamabad',
    menu: [
      { id: 'af-1', name: 'Special Peshawari Chapli Kabab (Large 2 Pcs)', description: 'Crispy fried spiced beef patty with coriander seeds and fresh tomatoes.', price: 480, category: 'Kabab Special', popular: true },
      { id: 'af-2', name: 'Hot Afghani Nan (Family Size)', description: 'Fluffy large sesame studded Afghani flatbread freshly pulled from tandoor.', price: 80, category: 'Breads' },
      { id: 'af-3', name: 'Mutton Shinwari Tikka Boti', description: 'Charcoal grilled salted mutton cubes.', price: 1100, category: 'BBQ' }
    ]
  }
];

export const DAILY_DEALS_BANNERS = [
  {
    id: 'mega-feast-deal',
    title: 'Hot & Crispy Family Feasts',
    subtitle: 'Flat 40% OFF on KFC, Hardees & Broadway Deals',
    discount: '40% OFF',
    code: 'FEAST40',
    desktopImg: 'https://i.ibb.co/XryF0TCV/Chat-GPT-Image-Aug-17-2026-01-12-55-AM-1.jpg',
    mobileImg: 'https://i.ibb.co/XryF0TCV/Chat-GPT-Image-Aug-17-2026-01-12-55-AM-1.jpg',
    bgColor: 'from-pink-600 to-rose-500'
  },
  {
    id: 'optp-deal',
    title: 'OPTP (1-9th Aug)',
    subtitle: 'Flat 30% OFF on gourmet burgers & Belgian fries',
    discount: '30% OFF',
    code: 'OPTP30',
    desktopImg: 'https://images.deliveryhero.io/image/fd-pk/campaign-assets/b12b900c-8b3f-11f1-b792-7e7ccaf3d15f/desktop_tile_EnCvcc.png',
    mobileImg: 'https://images.deliveryhero.io/image/fd-pk/campaign-assets/b12b900c-8b3f-11f1-b792-7e7ccaf3d15f/mobile_tile_EnggpM.png',
    bgColor: 'from-pink-600 to-rose-500'
  },
  {
    id: 'main-discount-deal',
    title: 'Up to 30% Off - Main',
    subtitle: 'Big savings on all popular Islamabad hotspots',
    discount: 'UP TO 30%',
    code: 'FEAST30',
    desktopImg: 'https://images.deliveryhero.io/image/fd-pk/campaign-assets/3bbef853-81cb-11f1-8385-3a232ce53d7f/desktop_tile_EndkNJ.png',
    mobileImg: 'https://images.deliveryhero.io/image/fd-pk/campaign-assets/3bbef853-81cb-11f1-8385-3a232ce53d7f/mobile_tile_EnFmSA.png',
    bgColor: 'from-fuchsia-600 to-pink-500'
  },
  {
    id: 'homechef-deal',
    title: 'Homechefs Flat 15% OFF',
    subtitle: 'Fresh hygienic home-cooked meals by verified chefs',
    discount: '15% OFF',
    code: 'HC50',
    desktopImg: 'https://images.deliveryhero.io/image/foodpanda/web-acquisition/fp/rlp-nc-banner-background.webp',
    mobileImg: 'https://images.deliveryhero.io/image/foodpanda/web-acquisition/fp/rlp-nc-banner-logo.webp',
    bgColor: 'from-rose-500 to-pink-600'
  }
];

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Faisalabad',
  'Rawalpindi',
  'Gujranwala',
  'Peshawar',
  'Multan',
  'Hyderabad',
  'Islamabad',
  'Quetta',
  'Bahawalpur',
  'Sargodha',
  'Sialkot',
  'Sukkur',
  'Larkana',
  'Rahim Yar Khan',
  'Sheikhupura',
  'Jhang',
  'Dera Ghazi Khan',
  'Gujrat'
];

export const ISLAMABAD_ADDRESSES = [
  'Sector F-10/2, Islamabad',
  'Blue Area, Jinnah Avenue, Islamabad',
  'Sector F-7 Markaz, Jinnah Super, Islamabad',
  'Centaurus Mall, Sector F-8, Islamabad',
  'Sector G-9 Markaz, Karachi Company, Islamabad',
  'Sector E-11/3, Islamabad',
  'Sector G-10 Markaz, Islamabad',
  'Sector F-6 Super Market, Islamabad',
  'Sector I-8 Markaz, Islamabad',
  'Bahria Town Phase 4, Islamabad / Rawalpindi'
];

export function getRestaurantAddress(address: string | undefined, selectedCity: string): string {
  return selectedCity || 'Islamabad';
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
