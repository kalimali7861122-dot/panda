import { Restaurant, MenuItem } from '../types';

export const KABABJEES_MENU: MenuItem[] = [
  // Celebration Deals & Discounts
  {
    id: 'kj-deal-1',
    name: 'Crunch & Munch',
    description: '6 Chicken Strips, fries, 2 dips, and 2 330ml drink',
    price: 1040,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/ae5y/product/a59c85eb-6cda-412b-a752-f032c4be322b.jpg?width=150&height=150',
    category: 'Celebration Deals & Discounts'
  },
  {
    id: 'kj-deal-2',
    name: 'Celebration Deal',
    description: 'Chick N Crunch, Crispy Chicken Piece & Regular Drink',
    price: 620,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/47670571.jpg?width=150&height=150',
    popular: true,
    category: 'Celebration Deals & Discounts'
  },
  {
    id: 'kj-deal-3',
    name: '3 Stripzilla & 3 Drinks Deal',
    description: 'Three delicious Stripzilla paired with three refreshing drinks.',
    price: 1190,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/85d63359-f48b-4de6-8fdd-289cfb14408e.jpg?width=150&height=150',
    category: 'Celebration Deals & Discounts'
  },

  // Burritos & Wraps
  {
    id: 'kj-bw-1',
    name: 'Spicy Gigantic Burrito',
    description: 'Crispy chicken, fries, lettuce, jalapeños, salsa powder, mayo, cheese and spicy sriracha.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/80048650.jpg?width=150&height=150',
    spicy: true,
    popular: true,
    category: 'Burritos & Wraps'
  },
  {
    id: 'kj-bw-2',
    name: 'Siracha Wrap',
    description: 'Crispy chicken filling with Spicy sauce in a warm tortilla.',
    price: 450,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/67210495/79887fd1-a028-4946-b50f-24b219136e94.jpg?width=150&height=150',
    spicy: true,
    category: 'Burritos & Wraps'
  },

  // The Original Korean Range
  {
    id: 'kj-kr-1',
    name: 'Original Korean Burger',
    description: 'Handcrafted red buns, Zenga patty, savory-spicy Korean sauce and rich mayo.',
    price: 720,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/85866153.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },
  {
    id: 'kj-kr-2',
    name: 'Original Korean Hot Wings 8 Pc',
    description: 'Crispy wings tossed in bold, savory-spicy Korean sauce.',
    price: 750,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/85866154.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },
  {
    id: 'kj-kr-3',
    name: 'Original Korean Chicky Bites 9Pc',
    description: 'Bite sized crispy chicken coated in mouthwatering Korean sauce.',
    price: 600,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/85866159.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },
  {
    id: 'kj-kr-4',
    name: 'Original Korean Loaded Fries',
    description: 'Crispy fries with salsa powder, Korean sauce, jalapeños and crushed chilies.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/85867307.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },
  {
    id: 'kj-kr-5',
    name: 'Original Korean Rice',
    description: 'Buttery rice with crispy Hot Shots in signature Korean sauce.',
    price: 590,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/88727102/1a59a8a4-b66a-47a8-babc-f63543d866fc.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },
  {
    id: 'kj-kr-6',
    name: 'Original Korean Extreme Spicy Ramen Noodles',
    description: 'Fiery noodles paired with crispy chicken bites.',
    price: 1020,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/89180483/7a822c4a-1fd3-4edc-ac96-b5d3f4cf0c55.jpg?width=150&height=150',
    spicy: true,
    category: 'The Original Korean Range'
  },

  // Loaded Fries & Rice
  {
    id: 'kj-fr-1',
    name: 'Rice N Spice',
    description: 'Spiced rice with crispy Hot Shots and signature Vietnamese sauce.',
    price: 420,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/81582250/3e30df53-ee64-48a3-bd42-fdc7673da64b.jpg?width=150&height=150',
    category: 'Loaded Fries & Rice'
  },
  {
    id: 'kj-fr-2',
    name: 'Crunchy Cheesey Overloaded Fries',
    description: 'Crispy fries with chicken bites, cheese sauce and extra crunchy chips.',
    price: 720,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/97428435.jpg?width=150&height=150',
    popular: true,
    category: 'Loaded Fries & Rice'
  },
  {
    id: 'kj-fr-3',
    name: 'Classic Mayo Loaded Fries',
    description: 'Fries with chicken chunks, mayo-garlic sauce and cheese sauce.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/82031451/1838b03a-6d4f-4681-9d60-ac6db93621ca.jpg?width=150&height=150',
    category: 'Loaded Fries & Rice'
  },
  {
    id: 'kj-fr-4',
    name: 'Spicy Salsa Cheesy Loaded Fries',
    description: 'Salsa fries with cheese sauce, jalapeños and crushed chilies.',
    price: 720,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/82031452/b888eecc-4ef0-4d8a-88e7-839b45d0204e.jpg?width=150&height=150',
    spicy: true,
    category: 'Loaded Fries & Rice'
  },
  {
    id: 'kj-fr-5',
    name: 'Crunchy Cheesey Overloaded Rice',
    description: 'Rice with chicken bites, cheese sauce and crunchy chips.',
    price: 450,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/ae5y/product/cbd4bd27-8c8f-4785-83e3-26339117f6fc.jpg?width=150&height=150',
    category: 'Loaded Fries & Rice'
  },

  // Wing It (8 Pc Buckets)
  {
    id: 'kj-w-1',
    name: 'Plain Crispy Wings',
    description: '8 Pcs. Crisp to perfection, crispy yet juicy wings.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/52012272/671d31a3-8fc9-4aea-ab93-1bc9cd382b84.jpg?width=150&height=150',
    popular: true,
    category: 'Wing It (8 Pc Buckets)'
  },
  {
    id: 'kj-w-2',
    name: 'Sizzling Salsa Wings',
    description: '8 Pcs. Dusted with our special sizzling salsa seasoning.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/52010360/f153fd85-13a2-4646-8c21-17a6486d52ae.jpg?width=150&height=150',
    category: 'Wing It (8 Pc Buckets)'
  },
  {
    id: 'kj-w-3',
    name: 'Buffalo Spicy Wings',
    description: '8 pcs. Crispy wings topped with tangy spicy buffalo sauce.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/52010363/882a217d-a950-4be0-bd17-33ece9638eee.jpg?width=150&height=150',
    spicy: true,
    category: 'Wing It (8 Pc Buckets)'
  },
  {
    id: 'kj-w-4',
    name: 'Thai Sweet Chilli Wings',
    description: '8 pcs. Crispy Fried wings tossed in sweet yet spicy chili sauce.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/52012249/b87f8ad2-12ae-426f-9c6d-d3aac0fc64fe.jpg?width=150&height=150',
    category: 'Wing It (8 Pc Buckets)'
  },
  {
    id: 'kj-w-5',
    name: 'Honey Mustard Wings',
    description: '8 Pcs. Crispy fried wings tossed in sweet honey mustard sauce.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/55770446/bbcc0c6e-fc91-49fa-989e-e52df568118c.jpg?width=150&height=150',
    category: 'Wing It (8 Pc Buckets)'
  },

  // Chicken Bites (9 PC)
  {
    id: 'kj-cb-1',
    name: 'Plain Crispy Chicken Bites',
    description: '9 Pcs. Crisp to perfection chicken bites.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/60877172/9658708b-8ef0-4dd3-864d-d21423e3740a.jpg?width=150&height=150',
    category: 'Chicken Bites (9 PC)'
  },
  {
    id: 'kj-cb-2',
    name: 'Sizzling Salsa Chicken Bites',
    description: '9 Pcs. Dusted with our special sizzling salsa seasoning.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/60877175/ab428cce-eedb-4ace-894d-f1e3d4f49fbe.jpg?width=150&height=150',
    category: 'Chicken Bites (9 PC)'
  },
  {
    id: 'kj-cb-3',
    name: 'Buffalo Spicy Chicken Bites',
    description: '9 Pcs. Topped with tangy spicy buffalo sauce.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/60879594/7169d4ff-f1d4-4ea1-919b-ca6a08f614cf.jpg?width=150&height=150',
    spicy: true,
    category: 'Chicken Bites (9 PC)'
  },
  {
    id: 'kj-cb-4',
    name: 'Thai Sweet Chilli Chicken Bites',
    description: '9 Pcs. Tossed in sweet yet spicy chili sauce.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/60879608/cd0c591d-7a92-4450-b306-618ef63f6cc8.jpg?width=150&height=150',
    category: 'Chicken Bites (9 PC)'
  },
  {
    id: 'kj-cb-5',
    name: 'Honey Mustard Chicken Bites',
    description: '9 Pcs. Tossed in sweet honey mustard sauce.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/60879609/9f2538c4-a85f-4812-b0e4-cdee1323ac59.jpg?width=150&height=150',
    category: 'Chicken Bites (9 PC)'
  },

  // Kiddie Corner
  {
    id: 'kj-kc-1',
    name: 'Zing Chicken Strips (4Pcs)',
    description: 'Crunchy chicken strips, a must for kids.',
    price: 500,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50608750/525fc12c-cef2-45d5-bc28-6123c4cc0e20.jpg?width=150&height=150',
    category: 'Kiddie Corner'
  },
  {
    id: 'kj-kc-2',
    name: 'Kiddie Meal 3',
    description: 'Chick n Crunch Burger, Small Fries, Drink or Water.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/ysx7/product/ef0c2575-7a90-45ad-98b9-e47e96dbe09f.jpg?width=150&height=150',
    category: 'Kiddie Corner'
  },

  // Meal Deals
  {
    id: 'kj-md-1',
    name: '2 Pc Meal Deal',
    description: '2 Crispy Chicken Pc, Regular Fries, Coleslaw, & Regular Drink.',
    price: 750,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259576/8a0e02aa-9213-422a-98cf-219f5f8b0fbf.jpg?width=150&height=150',
    category: 'Meal Deals'
  },
  {
    id: 'kj-md-2',
    name: 'Ultimate Feast Box',
    description: '5 Piece Crispy Chicken, Large Fries & 2 Regular Drinks.',
    price: 1390,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259578/8f97d928-d5b4-4e79-aa6f-2126ab77c3fd.jpg?width=150&height=150',
    category: 'Meal Deals'
  },
  {
    id: 'kj-md-3',
    name: 'Flavor Craver',
    description: 'Zenga Burger, 1 Pc Chicken, Regular Fries, Coleslaw & 1 Regular Drink.',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259577/2814ef7e-9425-4a0d-940c-aec782f2709b.jpg?width=150&height=150',
    category: 'Meal Deals'
  },
  {
    id: 'kj-md-4',
    name: 'Ultimate Crunch Feast',
    description: '2 Zenga Burger, 2 Crispy Chicken Piece, Large Fries, & 2 Regular Drinks.',
    price: 1560,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/100753206/d147b641-1793-4c0f-a58a-cf250b22769f.jpg?width=150&height=150',
    popular: true,
    category: 'Meal Deals'
  },

  // Exclusive Family Packs
  {
    id: 'kj-fp-1',
    name: 'Mega Snack Box',
    description: '9 Pcs Crispy Fried Chicken.',
    price: 2090,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259580/e79b2d86-c8d9-472a-9e53-d2bb792220a4.jpg?width=150&height=150',
    category: 'Exclusive Family Packs'
  },
  {
    id: 'kj-fp-2',
    name: 'Family Combo 1',
    description: '4 Chick N Crunch Burger, 4 Crispy Chicken Piece, 2 Dinner Roll & 4PC 330ML Drink.',
    price: 2250,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/101598151/d969e6d1-63a4-4d0d-82b5-f2c3f7f9479b.jpg?width=150&height=150',
    category: 'Exclusive Family Packs'
  },
  {
    id: 'kj-fp-3',
    name: 'Family Combo 2',
    description: '2 Zenga Burger, 2 Chick N Crunch Burger, 4 Crispy Chicken Piece, 2 Dinner Roll & 4 pc Drink.',
    price: 2450,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/101598152/b89c9d77-5704-4052-a8f5-42d38a43a447.jpg?width=150&height=150',
    category: 'Exclusive Family Packs'
  },
  {
    id: 'kj-fp-4',
    name: 'Family Combo 3',
    description: '4 Zenga Burger, 4 Chicken Piece, 2 Dinner Roll & 4pc 330ml Drink.',
    price: 2650,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/101598153/10965d9e-3a5a-42fa-823a-090de0d87e50.jpg?width=150&height=150',
    category: 'Exclusive Family Packs'
  },

  // Burgers & Deals
  {
    id: 'kj-b-1',
    name: 'Chick N Crunch Burger',
    description: 'Crispy goodness, made of chest chicken meat.',
    price: 310,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/71844375/15ef3b04-350c-4190-9a7b-f418a8439a01.jpg?width=150&height=150',
    category: 'Burgers & Deals'
  },
  {
    id: 'kj-b-2',
    name: 'Siracha Burger',
    description: 'Spicy take on value burger with chest pc chicken fillet and Spicy sauce.',
    price: 450,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/88727461/042fad15-9a6d-4082-be9f-73e4b9325012.jpg?width=150&height=150',
    spicy: true,
    category: 'Burgers & Deals'
  },
  {
    id: 'kj-b-3',
    name: 'Zenga Burger',
    description: 'Crispy, juicy chicken patty (Thigh pc) with lettuce and albaik sauce.',
    price: 600,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259585/e37c5f9b-1ab0-4c6f-bc36-7bdc92b5e2dc.jpg?width=150&height=150',
    category: 'Burgers & Deals'
  },
  {
    id: 'kj-b-4',
    name: 'The Majesty Burger',
    description: 'Double crispy chicken patty with spicy goodness.',
    price: 770,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259574/618671b0-a6da-4159-bef8-41ffcb184899.jpg?width=150&height=150',
    spicy: true,
    popular: true,
    category: 'Burgers & Deals'
  },
  {
    id: 'kj-b-5',
    name: 'StripZilla',
    description: 'Cornmeal-dusted bun with crispy chicken strips and tenders.',
    price: 390,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/102556643/944117a8-36e7-4eea-ac9f-e01ce36e3206.jpg?width=150&height=150',
    category: 'Burgers & Deals'
  },

  // Crispy French Fries
  {
    id: 'kj-ff-1',
    name: 'Crispy Hot Fries',
    description: 'Soft Potato Wedges With A Crispy Exterior.',
    price: 340,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/58220205.jpg?width=150&height=150',
    category: 'Crispy French Fries'
  },

  // Something Sweet
  {
    id: 'kj-s-1',
    name: 'CHOCO-HEAVEN CAKE IN A CAN',
    description: 'Moist chocolate sponge, ganache, and fudge in a can.',
    price: 420,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/91034467.jpg?width=150&height=150',
    category: 'Something Sweet'
  },

  // Snacks
  {
    id: 'kj-sn-1',
    name: 'Chicken Piece',
    description: 'Amplify your chicken experience by indulging yourself to try ours.',
    price: 320,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259591/42c0080c-a42d-409f-8fcb-65e182a79201.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kj-sn-2',
    name: 'Dinner Roll',
    description: 'A small individual loaf of bread.',
    price: 50,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259593/e760b9f8-c367-4c46-ba4a-abee36287026.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kj-sn-3',
    name: 'Coleslaw',
    description: 'Mixture of Mayo plus veggies.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/50259595/f403891b-6d22-484f-a361-c1e2c8857142.jpg?width=150&height=150',
    category: 'Snacks'
  },

  // Beverages
  {
    id: 'kj-bv-1',
    name: 'Regular Drink',
    description: 'Refreshing PET Bottle.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/63345471/5cfdd7a0-86bb-438d-a96f-9efbf40c6823.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const KABABJEES_RESTAURANT: Restaurant = {
  id: 'dtja',
  name: 'Kababjees Fried Chicken',
  slug: 'kababjees-fried-chicken-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/dtja-listing.jpg?width=400&height=225',
  logo: '/images.png',
  rating: 4.7,
  reviewCount: '1000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Fried Chicken'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Centaurus Mall Food Court, Islamabad',
  menu: KABABJEES_MENU
};
