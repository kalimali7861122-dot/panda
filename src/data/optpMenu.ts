import { Restaurant, MenuItem } from '../types';

export const OPTP_MENU: MenuItem[] = [
  // Popular
  {
    id: 'optp-pop-1',
    name: 'Azadi Deal 1',
    description: 'ShotGun & Original Fries',
    price: 690,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/e95288532b556255826326fb7077ffb2.jpeg?width=220&height=220',
    popular: true,
    category: 'Azadi Deals & Discounts'
  },
  {
    id: 'optp-pop-2',
    name: 'Nashville Hot Sandwich',
    description: 'Nashville Hot just got hotter! Enhanced flavour now using premium breast fillet.',
    price: 720,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/8d0f2c0568e25ce94ac5c549831c9e43.png?width=220&height=220',
    popular: true,
    category: 'Chicken Burgers'
  },
  {
    id: 'optp-pop-3',
    name: 'Loaded Nashville Fries (Large)',
    description: 'Nashville Flavors Unite: Spicy Chicken flavored chicken, Coleslaw, and Hot Garlic Mayo.',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/acd2fadf701ff00b290be03f7d725c89.png?width=220&height=220',
    popular: true,
    category: 'Loaded Fries'
  },
  {
    id: 'optp-pop-4',
    name: 'Al Arabi Burger Single',
    description: 'Experience the true Arabic taste — Al Arabi Chicken Burger with signature sauces.',
    price: 390,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/5c7acc177b9e8c76bff48a5c49fd00aa.png?width=220&height=220',
    popular: true,
    category: 'Chicken Burgers'
  },
  {
    id: 'optp-pop-5',
    name: 'Nashville Chicken Snack Wrap',
    description: 'Nashville chicken topped with Hot Garlic Sauce, pickles, and coleslaw.',
    price: 390,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/2f97535145208c041b26a788a36dae0e.png?width=220&height=220',
    popular: true,
    category: 'Wraps'
  },
  {
    id: 'optp-pop-6',
    name: 'Masala Fries',
    description: 'Hand-Cut Real Potatoes Dressed in Signature Masala Seasoning!',
    price: 390,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/57f86be83df214a2ee43b61d1c0b6943.png?width=220&height=220',
    popular: true,
    category: 'Handcut Fries'
  },

  // Everyday Value Picks
  {
    id: 'optp-ev-1',
    name: 'Crispy Chicken Snack Wrap',
    description: 'Golden crispy chicken, signature garlic mayo, and hand-cut fries.',
    price: 350,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/2162392d0c41efe1c8300319ec0a953c.png?width=150&height=150',
    category: 'Everyday Value Picks'
  },
  {
    id: 'optp-ev-2',
    name: '1 Pc Fried Chicken',
    description: 'OPTP\'s Southern Fried Chicken: A Taste that Truly Excites.',
    price: 270,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/eed7755d641cb81f1e3139a38b93510b.png?width=150&height=150',
    category: 'Everyday Value Picks'
  },
  {
    id: 'optp-ev-3',
    name: '2 Pcs Fried Chicken',
    description: 'Southern Fried Chicken: OPTP\'s Irresistible Delight.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/e0560aa4008fd76f37e307c7f74666f8.png?width=150&height=150',
    category: 'Everyday Value Picks'
  },

  // Beef Burgers
  {
    id: 'optp-beef-1',
    name: 'Smash Beef Single',
    description: 'Patty Perfection: Juicy Dance of Grilled Onions, Cheese, and Special Sauce.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/44f7ad5f63e76160d123d1d201916c35.png?width=150&height=150',
    category: 'Beef Burgers'
  },
  {
    id: 'optp-beef-2',
    name: 'Smash Beef Double',
    description: 'Double Patty Tango: Grilled Onions, Cheese, and Special Sauce on double patty smashed beef.',
    price: 1290,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/6ec2ee09e84d3224d45ea975108458bd.png?width=150&height=150',
    category: 'Beef Burgers'
  },

  // Chicken Burgers
  {
    id: 'optp-chicken-1',
    name: 'The ShotGun',
    description: 'Fast-Track to Flavor Frenzy – Bite into Speedy Delight!',
    price: 590,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/91228dec3f7d60146d3a1ad4a19614e9.png?width=150&height=150',
    category: 'Chicken Burgers'
  },
  {
    id: 'optp-chicken-2',
    name: 'Grilled Chicken',
    description: 'Grilled to perfection, premium chicken, special sauce and onions.',
    price: 650,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/637e01c138b732fee01520fdd8171712.png?width=150&height=150',
    category: 'Chicken Burgers'
  },
  {
    id: 'optp-chicken-3',
    name: 'Chicken Fillet Sandwich',
    description: 'Crispy chicken fillet with signature seasonings.',
    price: 680,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/fe725bce0065538e925e7ffe814530c3.png?width=150&height=150',
    category: 'Chicken Burgers'
  },

  // Loaded Fries
  {
    id: 'optp-loaded-1',
    name: 'Loaded Bomber Fries (Junior)',
    description: 'Chicken chunks, rich hot garlic mayo, and a cheesy finish.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/50a59778e0d9245939cd249ef7a58e52.png?width=150&height=150',
    category: 'Loaded Fries'
  },
  {
    id: 'optp-loaded-2',
    name: 'Loaded Bomber Fries (Large)',
    description: 'Chicken Chunks, Hot Garlic Mayo, and Cheese Finale!',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/ed3de408993bf941d92afd86994e3009.png?width=150&height=150',
    category: 'Loaded Fries'
  },

  // Handcut Fries
  {
    id: 'optp-handcut-1',
    name: 'Plain Fries',
    description: 'Your Portion of Real Potato Perfection!',
    price: 390,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/8c2a130034730a765d5e9e00cc2aad00.png?width=150&height=150',
    category: 'Handcut Fries'
  },
  {
    id: 'optp-handcut-2',
    name: 'Garlic Mayo Fries',
    description: 'Dive into Garlic Mayo Glory with Hand-Cut Real Potatoes!',
    price: 490,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/55c462bfd47ff1a7db0847c2431b6b40.png?width=150&height=150',
    category: 'Handcut Fries'
  },
  {
    id: 'optp-handcut-3',
    name: 'Hot Garlic Mayo Fries',
    description: 'Turn on the Heat with Hot Garlic Mayo Splendor on Hand-Cut Real Potatoes!',
    price: 490,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/cf357d8f15b2af8b07f05e6ce1f937ef.png?width=150&height=150',
    category: 'Handcut Fries'
  },
  {
    id: 'optp-handcut-4',
    name: 'Cheddar Cheese Fries',
    description: 'Cheddar Cheese-Coated Hand-Cut Real Potatoes Await!',
    price: 540,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/61923966adecc50ddb99458289dfed47.png?width=150&height=150',
    category: 'Handcut Fries'
  },

  // Cold Brews
  {
    id: 'optp-cold-1',
    name: 'Iced Caramel Latte (Short)',
    description: 'Smooth, refreshing iced coffee infused with rich caramel flavour.',
    price: 290,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/339842019b2f1f16e1c9ab00a56183ab.png?width=150&height=150',
    category: 'Cold Brews'
  },
  {
    id: 'optp-cold-2',
    name: 'Coconut Caramel Latte (Short)',
    description: 'Indulgent blend of silky iced coffee, tropical coconut, and sweet caramel.',
    price: 350,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/f6245237350d7205ac9b80060d834e50.png?width=150&height=150',
    category: 'Cold Brews'
  },

  // Extras & Drinks
  {
    id: 'optp-extra-1',
    name: 'Garlic Mayo',
    description: 'Elevate Your Meal with Garlic Mayo Magic!',
    price: 100,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/f7ce57dd94224ec4e160df08dbc92b28.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-2',
    name: 'Cheddar Cheese',
    description: 'Add Cheddar Cheese Dip Excellence to Your Feast!',
    price: 150,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/e642a841c4277cfd47e7335e4d6738c5.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-3',
    name: 'Spud Cola',
    description: 'Cola Rush: 250 ml Spud - Ultimate Cola Fizz!',
    price: 190,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/1deda093418b39866b38f4a8dfdd2d81.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-4',
    name: 'Coca-Cola Diet',
    description: '350ml Diet Coke – Your Flavorful Meal Companion!',
    price: 190,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/c70bf44fa9f443712157f9ea49ad210b.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-5',
    name: 'Sprite',
    description: '350ml Sprite – Fizz Up Your OPTP Culinary Journey!',
    price: 190,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/602ce150f788b803ac27d66a2b3313f2.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-6',
    name: 'Coca-Cola - 1 Litre',
    description: '1 Litre Coke Selection – Perfect Refreshment!',
    price: 299,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/9fcf9d63aa3cfef883464915d72b8bb0.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-7',
    name: 'Sprite - 1 Litre',
    description: '1 Litre Sprite – Fizz Up Your OPTP Journey!',
    price: 299,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/9860e3d0159644aaae93b57015e01cf1.png?width=150&height=150',
    category: 'Extras & Drinks'
  },
  {
    id: 'optp-extra-8',
    name: 'Mineral Water',
    description: 'Stay Fresh during Your OPTP Visit or On-the-Go!',
    price: 90,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/14539ea0c799b82ca714368f93276d4c.png?width=150&height=150',
    category: 'Extras & Drinks'
  },

  // Sandos
  {
    id: 'optp-sando-1',
    name: 'Chopped Beef & Cheese Sando',
    description: 'Juicy chopped beef, grilled onions, melted cheese, and creamy sauce.',
    price: 890,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/1150274ea04c19b10aefb5035cc884f5.png?width=150&height=150',
    category: 'Sandos'
  },
  {
    id: 'optp-sando-2',
    name: 'Crispy Caesar Chicken Sando',
    description: 'Golden crispy chicken fillet, Parmesan Caesar dressing, and melted cheese.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/257b37ca339a31152eb170bbf0df2ef9.png?width=150&height=150',
    category: 'Sandos'
  },

  // Wings
  {
    id: 'optp-wings-1',
    name: 'Crispy Wings',
    description: 'Fried to perfection—juicy on the inside, irresistibly crisp on the outside.',
    price: 590,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/21adc3077fa3cef869e1ecfe7eedde42.png?width=150&height=150',
    category: 'Wings'
  },
  {
    id: 'optp-wings-2',
    name: 'Spicy Korean Wings',
    description: 'Bite into the ultimate fusion of crispy and creamy—OPTP Wings in Spicy Korean flavor.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/abb047bb822f806b14d2d2eb2f05e04a.png?width=150&height=150',
    category: 'Wings'
  }
];

export const OPTP_RESTAURANT: Restaurant = {
  id: 'v7hv',
  name: 'OPTP',
  slug: 'optp-islamabad',
  image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/PK-OPTP-PROD/8d0f2c0568e25ce94ac5c549831c9e43.png',
  logo: '/image.png',
  rating: 4.3,
  reviewCount: '1000+',
  deliveryTime: '20-30 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Fries'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'F-7 Markaz, Islamabad',
  menu: OPTP_MENU
};
