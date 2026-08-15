import { Restaurant, MenuItem } from '../types';

export const HARDEES_MENU: MenuItem[] = [
  // Popular
  {
    id: 'hardees-pop-1',
    name: 'Double Feast',
    description: '1 Chicken Fillet + 1 Crispy Chicken Sandwich + 1 regular fries + 2 regular drinks',
    price: 1199,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s8sp/product/4f93d4d5-666a-4c14-85cb-fde2617880dc.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'hardees-pop-2',
    name: 'Crispy Curls',
    description: 'Premium quality skin on, seasoned crispy curly fries',
    price: 750,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/271200.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'hardees-pop-3',
    name: 'Natural Cut Fries',
    description: 'Premium quality skin on, natural cut french fries',
    price: 290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/271199.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'hardees-pop-4',
    name: '6 Pieces Chicken Golden Bites',
    description: 'Crispy breaded chicken bites cooked to a golden crisp.',
    price: 350,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7775141.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'hardees-pop-5',
    name: 'Chicken Fillet Sandwich',
    description: '100% whole muscle chicken fillet on a layer of lettuce and mayonnaise on our special Hardees sesame bun.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701623.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'hardees-pop-6',
    name: 'Jalapeno Chicken Sandwich',
    description: '100% whole muscle chicken fillet topped with melted Swiss cheese, Jalapeno coins, covered with signature Santa fe sauce on a layer of fresh tomatoes and crunchy lettuce on our special Hardees sesame bun.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701622.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },

  // Delicious Deals
  {
    id: 'hardees-deal-1',
    name: 'Delicious Deal',
    description: 'Enjoy a crispy golden chicken fillet sandwich paired with a refreshing 350ml pet bottle beverage.',
    price: 870,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/t5mo/product/5f492b01-383f-4edd-ba7f-c330811ee3f4.jpg?width=150&height=150',
    category: 'Delicious Deals'
  },

  // New Paratha Wraps
  {
    id: 'hardees-wrap-1',
    name: 'Jalapeño Crispy Paratha Wrap',
    description: 'A crispy chicken patty, fresh lettuce, cheese slice, spicy jalapeños, and signature Santa Fe sauce inside a flaky paratha.',
    price: 850,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/t5mo/product/4b019476-7153-4481-bfa8-6a6453cc5715.jpg?width=150&height=150',
    spicy: true,
    category: 'New Paratha Wraps'
  },

  // Chicken Sandwiches
  {
    id: 'hardees-cs-1',
    name: 'Mushroom n Swiss Chicken Sandwich',
    description: '100% whole muscle chicken fillet covered with two slices of melted Swiss cheese and our unique Mushroom sauce.',
    price: 1030,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701628.jpg?width=150&height=150',
    category: 'Chicken Sandwiches'
  },
  {
    id: 'hardees-cs-2',
    name: 'Grilled Chicken Jr Sandwich',
    description: 'Grilled chicken Fillet along with lettuce, tomatoes, mayonnaise served with our plain bun.',
    price: 490,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2771547.jpg?width=150&height=150',
    category: 'Chicken Sandwiches'
  },
  {
    id: 'hardees-cs-3',
    name: 'Crispy Chicken Sandwich',
    description: '100% real chicken meat, hand-breaded and fried to golden brown on a layer of crunchy lettuce and mayonnaise.',
    price: 590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/6909849.jpg?width=150&height=150',
    category: 'Chicken Sandwiches'
  },
  {
    id: 'hardees-cs-4',
    name: 'Grilled Chicken Sandwich',
    description: '100% all-white meat chicken fillet, marinated in lemon herb seasoning, chargrilled to perfection.',
    price: 760,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701624.jpg?width=150&height=150',
    category: 'Chicken Sandwiches'
  },
  {
    id: 'hardees-cs-5',
    name: 'Super Star Chicken Sandwich',
    description: 'Two 100% whole muscle chicken fillets, topped with two slices of melted Swiss cheese, covered in signature Santa fe sauce.',
    price: 1290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701626.jpg?width=150&height=150',
    category: 'Chicken Sandwiches'
  },
  {
    id: 'hardees-cs-6',
    name: 'Jalapeno Crispy Chicken',
    description: '100% real chicken meat, hand-breaded and fried to golden brown topped with melted Swiss cheese and Jalapeno coins.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/73906281.jpg?width=150&height=150',
    spicy: true,
    category: 'Chicken Sandwiches'
  },

  // Chargrilled Burgers
  {
    id: 'hardees-bg-1',
    name: 'Mushroom & Swiss Burger',
    description: '100% All-beef chargrilled patty covered with two slices of melted Swiss cheese and unique Mushroom sauce.',
    price: 1330,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701637.jpg?width=150&height=150',
    category: 'Chargrilled Burgers'
  },
  {
    id: 'hardees-bg-2',
    name: 'Big Burger',
    description: '100% All-beef chargrilled patty, topped with a slice of melted American cheese, mustard, ketchup, dill pickles and onions.',
    price: 940,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701639.jpg?width=150&height=150',
    category: 'Chargrilled Burgers'
  },
  {
    id: 'hardees-bg-3',
    name: 'Famous Star Burger',
    description: '100% All-beef chargrilled patty, topped with melted American cheese, covered with unique Special sauce.',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701636.jpg?width=150&height=150',
    category: 'Chargrilled Burgers'
  },
  {
    id: 'hardees-bg-4',
    name: 'Jalapeno Burger',
    description: '100% All-beef chargrilled patty topped with jalapenos coins and a slice of melted Swiss cheese.',
    price: 1190,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701638.jpg?width=150&height=150',
    spicy: true,
    category: 'Chargrilled Burgers'
  },
  {
    id: 'hardees-bg-5',
    name: 'Super Star Burger',
    description: 'Two chargrilled 100% all-beef patties, topped with two slices of melted American cheese, covered in unique Special sauce.',
    price: 1590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701635.jpg?width=150&height=150',
    category: 'Chargrilled Burgers'
  },

  // Wraps
  {
    id: 'hardees-wr-1',
    name: 'Jalapeño Wraptor',
    description: 'Wraptor, loaded with fiery heat and topped with our signature Santa Fe sauce and Jalapeño coins',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/67640213.jpg?width=150&height=150',
    spicy: true,
    category: 'Wraps'
  },
  {
    id: 'hardees-wr-2',
    name: 'Sante Fe Wraptor',
    description: 'Two pieces of 100% whole muscle Chicken tenders wrapped in toasted tortilla bread with signature Santa Fe sauce.',
    price: 539,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/33453441.jpg?width=150&height=150',
    category: 'Wraps'
  },
  {
    id: 'hardees-wr-3',
    name: 'Honey Mustard Wraptor',
    description: 'Two pieces of 100% whole muscle Chicken tenders wrapped in toasted tortilla bread with signature Honey Mustard sauce.',
    price: 539,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/45943071.jpg?width=150&height=150',
    category: 'Wraps'
  },
  {
    id: 'hardees-wr-4',
    name: 'Chicken Loader',
    description: 'Loaded with premium Philly chicken steak on 100% chargrilled chicken patty, topped with American and Swiss cheese.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7775113.jpg?width=150&height=150',
    category: 'Wraps'
  },
  {
    id: 'hardees-wr-5',
    name: 'Grilled Wraptor',
    description: 'Get your favorite grilled wraptor',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/91025646.jpg?width=150&height=150',
    category: 'Wraps'
  },

  // Low Carb
  {
    id: 'hardees-lc-1',
    name: 'Low Carb Wrap',
    description: 'Juicy 100% Angus beef, chargrilled over an open flame, wrapped in iceberg lettuce leaves.',
    price: 1530,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/39063089.jpg?width=150&height=150',
    category: 'Low Carb Lettuce Wraps'
  },

  // Star Savers
  {
    id: 'hardees-ss-1',
    name: 'Santa Fe Curly Chicken Sandwich',
    description: 'Crispy chicken tender paired with crispy Curls and a creamy Santa Fe sauce in a soft bun.',
    price: 450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98604259.jpg?width=150&height=150',
    category: 'Star Savers'
  },
  {
    id: 'hardees-ss-2',
    name: 'Hand-Breaded Chicken Tender Sandwich',
    description: 'Two pieces of 100% all-white chicken tenders, hand-breaded and fried to golden brown.',
    price: 350,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7775144.jpg?width=150&height=150',
    category: 'Star Savers'
  },
  {
    id: 'hardees-ss-3',
    name: 'Hand Breaded One Tender Wrap',
    description: 'Crunchy hand-breaded chicken tender rolled in a warm wrap for classic flavor',
    price: 199,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98604261.jpg?width=150&height=150',
    category: 'Star Savers'
  },

  // Chicken Tenders
  {
    id: 'hardees-ct-1',
    name: 'Golden Chicken Bites - 9 Pieces',
    description: 'Premium all white chicken meat for the ultimate crunch of bite-sized chicken',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/5244221.jpg?width=150&height=150',
    category: 'Chicken Tenders'
  },
  {
    id: 'hardees-ct-2',
    name: '3 Pieces Hand Breaded Chicken Tenders',
    description: 'Three pieces of 100% whole muscle Chicken tenders, breaded with special spices.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/5244219.jpg?width=150&height=150',
    category: 'Chicken Tenders'
  },
  {
    id: 'hardees-ct-3',
    name: '3 Pieces Spicy Hand Breaded Chicken Tenders',
    description: 'Three pieces of 100% whole muscle Chicken tenders, breaded in a spicy seasoning.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/5244220.jpg?width=150&height=150',
    spicy: true,
    category: 'Chicken Tenders'
  },
  {
    id: 'hardees-ct-4',
    name: 'Chicken Tenders 5 Pieces',
    description: 'Five pieces of 100% whole muscle Chicken tenders, breaded with special spices.',
    price: 990,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/39063091.jpg?width=150&height=150',
    category: 'Chicken Tenders'
  },

  // Sides
  {
    id: 'hardees-sd-1',
    name: 'Natural Cut Fries',
    description: 'Premium quality skin on, natural cut french fries',
    price: 290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/271199.jpg?width=150&height=150',
    category: 'Sides'
  },
  {
    id: 'hardees-sd-2',
    name: 'Crispy Curls',
    description: 'Premium quality skin on, seasoned crispy curly fries',
    price: 750,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/271200.jpg?width=150&height=150',
    category: 'Sides'
  },
  {
    id: 'hardees-sd-3',
    name: 'Loaded Fries',
    description: 'Natural cut french fries loaded with cheese, santa fe sauce and jalapeno coins',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/515364.jpg?width=150&height=150',
    category: 'Sides'
  },

  // Ice Cream Shakes
  {
    id: 'hardees-sh-1',
    name: 'Hand Scooped Coconut Ice Cream Shake',
    description: 'A smooth and refreshing shake made with hand-scooped coconut ice cream.',
    price: 1100,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98332442.jpg?width=150&height=150',
    category: 'Ice Cream Shakes'
  },

  // Desserts
  {
    id: 'hardees-ds-1',
    name: 'Churros',
    description: 'A sweet treat of five churros, seasoned with cinnamon and paired with warm chocolate syrup.',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s8sp/product/0d1f2a56-cae2-4216-899b-466948346a0d.jpg?width=150&height=150',
    category: 'Desserts'
  },
  {
    id: 'hardees-ds-2',
    name: 'Ice Cream Cookie Sundae',
    description: 'Creamy hand scoop dairy ice cream topped with delicious rich chocolate syrup.',
    price: 300,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7770840.jpg?width=150&height=150',
    category: 'Desserts'
  },
  {
    id: 'hardees-ds-3',
    name: 'Chocolate Chip Cookie',
    description: 'Delicious chocolate chip cookie',
    price: 250,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/271203.jpg?width=150&height=150',
    category: 'Desserts'
  },

  // Sauces
  {
    id: 'hardees-sc-1',
    name: 'Santafe Sauce',
    description: 'A flavorful condiment to enhance your meal.',
    price: 100,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/39059263.jpg?width=150&height=150',
    category: 'Sauces'
  },
  {
    id: 'hardees-sc-2',
    name: 'Honey Mustard Sauce',
    description: 'A flavorful condiment to enhance your meal.',
    price: 100,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/5574513.jpg?width=150&height=150',
    category: 'Sauces'
  },

  // Beverages
  {
    id: 'hardees-bv-1',
    name: 'Coffee',
    description: 'Enjoy a strong coffee brew to start your day!',
    price: 250,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7770843.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'hardees-bv-2',
    name: 'Tea',
    description: 'Your favorite cup of Karak chai',
    price: 250,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/7770844.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'hardees-bv-3',
    name: 'Mineral Water',
    description: 'A sizzling cold beverage to quench your thirst.',
    price: 90,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1110279.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'hardees-bv-4',
    name: 'Coca Cola',
    description: 'A sizzling cold beverage to quench your thirst.',
    price: 180,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13014909.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const HARDEES_RESTAURANT: Restaurant = {
  id: 's8sp',
  name: "Hardee's",
  slug: 'hardees-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/Products/79701637.jpg?width=400&height=225',
  logo: '/Hardees-Logo-20171.png',
  rating: 4.5,
  reviewCount: '3000+',
  deliveryTime: '20-35 min',
  priceRange: '$$',
  cuisines: ['Burgers', 'Fast Food', 'American'],
  deliveryFee: 0,
  originalDeliveryFee: 85,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'Flat 50% OFF',
  address: 'F-7 Jinnah Super Market, Islamabad',
  menu: HARDEES_MENU
};
