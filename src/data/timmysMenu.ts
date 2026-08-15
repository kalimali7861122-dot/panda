import { Restaurant, MenuItem } from '../types';

export const TIMMYS_MENU: MenuItem[] = [
  // Popular
  {
    id: 'timmys-pop-1',
    name: 'Regular Wrap',
    description: 'Deep fried crispy chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light tortilla bread',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/7572669.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'timmys-pop-2',
    name: 'Regular Wrap Combo',
    description: '1 Regular Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1040,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96204995.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'timmys-pop-3',
    name: 'Jumbo Wrap',
    description: '3 Deep fried crispy chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light large tortilla bread',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/7572661.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'timmys-pop-4',
    name: 'Jumbo Wrap Combo',
    description: '1 Jumbo Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96205003.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'timmys-pop-5',
    name: 'Grilled Regular Wrap',
    description: '3 Grilled chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light tortilla bread',
    price: 740,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/28104603.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'timmys-pop-6',
    name: 'Clucker (Original) Combo',
    description: '1 Clucker (Original). 1 Regular Fries, 1 Regular Soft Drink',
    price: 940,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98006987.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },

  // Wraps & Combos
  {
    id: 'timmys-wc-1',
    name: 'Regular Wrap',
    description: '2 Deep fried crispy chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light tortilla bread',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/7572669.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-2',
    name: 'Regular Wrap Combo',
    description: '1 Regular Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1040,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96204995.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-3',
    name: 'Jumbo Wrap',
    description: '3 Deep fried crispy chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light large tortilla bread',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/7572661.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-4',
    name: 'Jumbo Wrap Combo',
    description: '1 Jumbo Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96205003.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-5',
    name: 'Grilled Regular Wrap',
    description: '3 Grilled chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light tortilla bread',
    price: 740,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/28104603.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-6',
    name: 'Grilled Regular Wrap Combo',
    description: '1 Grilled Regular Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96204997.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-7',
    name: 'Grilled Jumbo Wrap',
    description: '4 Grilled chicken breast strips loaded with potato fries, lettuce & choice of any 2 sauces wrapped in soft and light large tortilla bread',
    price: 1040,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/28104625.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },
  {
    id: 'timmys-wc-8',
    name: 'Grilled Jumbo Wrap Combo',
    description: '1 Grilled Jumbo Wrap, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1390,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96204998.jpg?width=150&height=150',
    category: 'Wraps & Combos'
  },

  // Chicken Burgers & Combos
  {
    id: 'timmys-cbc-1',
    name: 'Crunch Burger',
    description: 'Deep fried crispy chicken breast fillet, lettuce & Timmys special sauce',
    price: 430,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/44715761.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-2',
    name: 'Clucker (Original)',
    description: 'Deep fried crispy chicken thigh fillet, lettuce & Mayonnaise in a sesame seeds wheat flour bun',
    price: 590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98006985.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-3',
    name: 'Clucker (Original) Combo',
    description: '1 Clucker (Original). 1 Regular Fries, 1 Regular Soft Drink',
    price: 940,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98006987.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-4',
    name: 'Clucker (Sauce Choices)',
    description: 'Deep Fried Crispy chicken thigh fillet, lettuce & Choice of any 2 sauces in a sesame seeds wheat flour bun.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/12038463.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-5',
    name: 'Clucker (Sauce Choices) Combo',
    description: '1 Clucker (Sauce Choices), 1 Regular Fries, 1 Regular Soft Drink',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96205000.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-6',
    name: 'Thrill Of The Grill',
    description: 'Grilled chicken breast fillet, cheese slice, lettuce, onion, tomato, pickle, thousand island & mustard sauce in a sesame seeds wheat flour bun.',
    price: 740,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/12038466.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-7',
    name: 'Thrill Of The Grill Combo',
    description: '1 Thrill of the Grill Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96205002.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-8',
    name: 'Mighty Clucker (Original)',
    description: '2 x Deep fried crispy chicken thigh fillet, cheese slice, lettuce & Mayonnaise in a potato flour bun.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98006986.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-9',
    name: 'Mighty Clucker (Original) Combo',
    description: '1 Mighty Clucker (Original), 1 Regular Soft Drink, 1 Regular Fries',
    price: 1340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98007023.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-10',
    name: 'Mighty Clucker (Sauce Choices)',
    description: '2 x Deep fried crispy chicken thigh fillet, lettuce & Choice of any 2 sauces in a potato flour bun.',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/10481369.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-11',
    name: 'Mighty Clucker (Sauce Choices) Combo',
    description: '1 Mighty Clucker Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1400,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96204999.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-12',
    name: 'Heavy Loader',
    description: '2 x Grilled chicken breast fillet, 2 x cheese slices, lettuce, onion, tomato, pickle, thousand island & mustard sauce in a potato flour bun.',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/12038476.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },
  {
    id: 'timmys-cbc-13',
    name: 'Heavy Loader Combo',
    description: '1 Heavy Loader Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1440,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96870582.jpg?width=150&height=150',
    category: 'Chicken Burgers & Combos'
  },

  // Beef Burgers & Combos
  {
    id: 'timmys-bbc-1',
    name: 'The Cheese Burger Combo',
    description: '1 The Cheese Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96870583.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-2',
    name: 'Belly Buster',
    description: 'Prime Beef patty, cheese slice, onion, jalapeno, thousand island & mustard sauce in a potato flour bun.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/21170840.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-3',
    name: 'Belly Buster Combo',
    description: '1 Belly Buster Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96205001.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-4',
    name: 'Epic Cheese Burger',
    description: '2x Prime Beef patties, 3 cheese slices, onion & tomato ketchup in a potato flour bun.',
    price: 1490,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/21171216.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-5',
    name: 'Epic Cheese Burger Combo',
    description: '1 Epic Cheese Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1840,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96870584.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-6',
    name: 'Belt Stretcher',
    description: '2x Prime Beef patties, 2 cheese slices, onion, jalapeno, thousand island & mustard sauce in a potato flour bun.',
    price: 1490,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/21170857.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },
  {
    id: 'timmys-bbc-7',
    name: 'Belt Stretcher Combo',
    description: '1 Belt Stretcher Burger, 1 Regular Fries, 1 Regular Soft Drink',
    price: 1840,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/96870585.jpg?width=150&height=150',
    category: 'Beef Burgers & Combos'
  },

  // Fried Chicken
  {
    id: 'timmys-fc-1',
    name: '1 Piece Fried Chicken',
    description: 'Crispy Fried Chicken',
    price: 350,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/21171214.jpg?width=150&height=150',
    category: 'Fried Chicken'
  },
  {
    id: 'timmys-fc-2',
    name: '3 Pieces Fried Chicken',
    description: 'Crispy Fried Chicken',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/21170855.jpg?width=150&height=150',
    category: 'Fried Chicken'
  },
  {
    id: 'timmys-fc-3',
    name: '9 Pieces Fried Chicken',
    description: 'Crispy Fried Chicken',
    price: 2490,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/21170856.jpg?width=150&height=150',
    category: 'Fried Chicken'
  },

  // Chicken & Chips
  {
    id: 'timmys-cc-1',
    name: '6 Pieces Chicken Nuggets & Chips',
    description: '6 Pieces Chicken Nuggets & Chips with Dip',
    price: 590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/17284845.jpg?width=150&height=150',
    category: 'Chicken & Chips'
  },
  {
    id: 'timmys-cc-2',
    name: '3 Pieces Chicken Tenders & Chips',
    description: '3 pieces of hot & crispy chicken tenders with fries & sauce dip of your choice',
    price: 740,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/9950804.jpg?width=150&height=150',
    category: 'Chicken & Chips'
  },
  {
    id: 'timmys-cc-3',
    name: '6 Pieces Fried Wings & Chips',
    description: 'Fried Wings and Chips',
    price: 740,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/23508171.jpg?width=150&height=150',
    category: 'Chicken & Chips'
  },

  // Fries & Beverages
  {
    id: 'timmys-fb-1',
    name: 'Fries',
    description: 'Single serving',
    price: 290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7459932.jpg?width=150&height=150',
    category: 'Fries & Beverages'
  },
  {
    id: 'timmys-fb-2',
    name: 'Soft Drink',
    description: 'Click on the product to see choices',
    price: 140,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/11466722.jpg?width=150&height=150',
    category: 'Fries & Beverages'
  },
  {
    id: 'timmys-fb-3',
    name: 'Dasani Water - 500 ml',
    description: 'The only thing that quenches your thirst best.',
    price: 90,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/12478902.jpg?width=150&height=150',
    category: 'Fries & Beverages'
  },
  {
    id: 'timmys-fb-4',
    name: 'Sauce Dip',
    description: 'Sauce Dip of your choice!',
    price: 90,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/52610165.jpg?width=150&height=150',
    category: 'Fries & Beverages'
  }
];

export const TIMMYS_RESTAURANT: Restaurant = {
  id: 'timmys-1',
  name: 'Timmy\'s',
  slug: 'timmys-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/v7hv-listing.jpg?width=400&height=225',
  logo: '/image.png',
  rating: 4.5,
  reviewCount: '1500+',
  deliveryTime: '20-30 min',
  priceRange: '$$',
  cuisines: ['Burgers', 'Shakes', 'Pizza'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'F-7 Markaz, Islamabad',
  city: 'Islamabad',
  menu: TIMMYS_MENU
};
