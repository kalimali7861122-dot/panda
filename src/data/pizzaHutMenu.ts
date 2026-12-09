import { Restaurant, MenuItem } from '../types';

export const PIZZA_HUT_MENU: MenuItem[] = [
  // Promotions & Featured
  {
    id: 'ph-1',
    name: 'Regular Creamy Grilled Chicken',
    description: 'Delicious creamy grilled chicken pizza with mozzarella cheese.',
    price: 37.59,
    originalPrice: 46.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2067388580.jpg?width=300',
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'ph-2',
    name: 'Regular Streaky Beef Brisket',
    description: 'Savory streaky beef brisket on a regular pizza crust.',
    price: 39.98,
    originalPrice: 49.98,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2067388581.jpg?width=300',
    popular: true,
    category: 'Promotions'
  },
  {
    id: 'ph-3',
    name: 'Regular Creamy Beef',
    description: 'Creamy beef pizza loaded with cheese.',
    price: 37.59,
    originalPrice: 46.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2067388582.jpg?width=300',
    category: 'Promotions'
  },
  {
    id: 'ph-4',
    name: 'My Party Box',
    description: 'Party box combination of delicious pizza and sides.',
    price: 19.99,
    originalPrice: 24.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2067388583.jpg?width=300',
    popular: true,
    category: 'Promotions'
  },

  // Mac & Cheese
  {
    id: 'ph-mc-1',
    name: "Hut’s Creamy Chicken Mac & Cheese",
    description: 'Macaroni pasta baked in rich, creamy cheese sauce with chicken.',
    price: 21.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2060981381.jpg?width=300',
    popular: true,
    category: 'Mac & Cheese'
  },
  {
    id: 'ph-mc-2',
    name: "Hut’s Creamy Beef Mac & Cheese",
    description: 'Macaroni pasta baked in rich, creamy cheese sauce with savory beef.',
    price: 21.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2060981382.jpg?width=300',
    category: 'Mac & Cheese'
  },

  // Party Boxes & WeCombos
  {
    id: 'ph-pb-1',
    name: 'WeCombo Party Box 4',
    description: 'Great party combination for 4 persons.',
    price: 76.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2060981384.jpg?width=300',
    category: 'Party Boxes'
  },
  {
    id: 'ph-pb-2',
    name: 'WeCombo Party Box 6',
    description: 'Great party combination for 6 persons.',
    price: 109.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2060981385.jpg?width=300',
    category: 'Party Boxes'
  },
  {
    id: 'ph-pb-3',
    name: 'Long Party Box',
    description: 'Long party box with variety of pizzas and sides.',
    price: 111.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2061377048.jpg?width=300',
    category: 'Party Boxes'
  },
  {
    id: 'ph-pb-4',
    name: 'Long Party Box Lite',
    description: 'Lighter version of the long party box.',
    price: 111.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2061377049.jpg?width=300',
    category: 'Party Boxes'
  },
  {
    id: 'ph-pb-5',
    name: 'Long Party Box Jumbo',
    description: 'Jumbo long party box for large gatherings.',
    price: 141.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2061377050.jpg?width=300',
    category: 'Party Boxes'
  },

  // MyBox Specials
  {
    id: 'ph-mb-1',
    name: 'MyBox Pizza Genshin - Standard',
    description: '1 Main + 1 side + 1 drink + genshin impact in-game rewards',
    price: 22.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1972530507.jpg?width=300',
    category: 'MyBox Specials'
  },
  {
    id: 'ph-mb-2',
    name: 'MyBox Melts Genshin - Standard',
    description: '1 Main + 1 side + 1 drink + genshin impact in-game rewards',
    price: 22.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1972530508.jpg?width=300',
    category: 'MyBox Specials'
  },
  {
    id: 'ph-mb-3',
    name: 'MyBox Pasta Genshin Standard',
    description: '1 Main + 1 side + 1 drink + genshin impact in-game rewards',
    price: 22.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1972530509.jpg?width=300',
    category: 'MyBox Specials'
  },
  {
    id: 'ph-mb-4',
    name: 'MyBox Potato Wedges',
    description: '1 Personal pizza, 1 potato wedges & 1 soft beverage can',
    price: 16.99,
    originalPrice: 19.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1972530507.jpg?width=300',
    category: 'MyBox Specials'
  },
  {
    id: 'ph-mb-5',
    name: 'MyBox Crispy Fries',
    description: '1 Personal pizza, 1 crispy fries & 1 soft beverage can',
    price: 16.99,
    originalPrice: 19.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1972530508.jpg?width=300',
    category: 'MyBox Specials'
  },
  {
    id: 'ph-mb-6',
    name: 'MyBox Melts',
    description: '1 Melts + 1 Side + 1 Soft Beverage Can',
    price: 21.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1485924050.jpg?width=300',
    category: 'MyBox Specials'
  },

  // Pizzas
  {
    id: 'ph-pz-1',
    name: 'Hawaiian Chicken',
    description: 'Served with tomato sauce, chicken meat, pineapples & mozzarella cheese',
    price: 24.69,
    originalPrice: 37.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1289915.jpg?width=300',
    popular: true,
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-2',
    name: 'Beef Pepperoni',
    description: 'Served with tomato sauce, beef pepperoni & mozzarella cheese.',
    price: 24.69,
    originalPrice: 37.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1289913.jpg?width=300',
    popular: true,
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-3',
    name: 'Aloha Chicken',
    description: 'Served with thousand island sauce, chicken rolls, chicken salami, pineapples & mozzarella cheese.',
    price: 24.69,
    originalPrice: 37.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1289914.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-4',
    name: 'Chicken Pepperoni',
    description: 'Served with tomato sauce, chicken pepperoni & mozzarella cheese.',
    price: 24.69,
    originalPrice: 37.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1309552.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-5',
    name: 'Island Tuna',
    description: 'Served with thousand island sauce, tuna, pineapples, onions & mozzarella cheese.',
    price: 24.69,
    originalPrice: 37.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1309553.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-6',
    name: 'Super Supreme',
    description: 'Served with tomato sauce, ground beef, beef pepperoni, beef cabanossi, chicken loaf, mushrooms, pineapples, capsicums, olives, onions & mozzarella cheese',
    price: 28.97,
    originalPrice: 41.39,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1289912.jpg?width=300',
    popular: true,
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-7',
    name: 'Chicken Supreme',
    description: 'Served with tomato sauce, chicken meat, chicken salami, chicken loaf, mushrooms, capsicums, onions & mozzarella cheese.',
    price: 28.97,
    originalPrice: 41.39,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310078.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'ph-pz-8',
    name: 'Hawaiian Supreme',
    description: 'Served with tomato sauce, chicken meat, chicken loaf, pineapples & mozzarella cheese.',
    price: 28.97,
    originalPrice: 41.39,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310075.jpg?width=300',
    category: 'Pizzas'
  },

  // Pasta & Rice
  {
    id: 'ph-pst-1',
    name: 'Creamy Carbonara Spaghetti',
    description: 'Served with creamy sauce, chicken rolls, mushrooms, garlic, & onions',
    price: 14.69,
    originalPrice: 19.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310270.jpg?width=300',
    popular: true,
    category: 'Pasta & Rice'
  },
  {
    id: 'ph-pst-2',
    name: 'Assam Pedas Pasta',
    description: 'Served with asam pedas sauce, chicken pepperoni, mushrooms, onions, garlic, capsicums & chili flakes.',
    price: 14.69,
    originalPrice: 19.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310272.jpg?width=300',
    category: 'Pasta & Rice'
  },
  {
    id: 'ph-pst-3',
    name: 'Chicken Bolognaise Spaghetti',
    description: 'Served with tomato bolognaise sauce, chicken meatballs & onions',
    price: 14.69,
    originalPrice: 19.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/546183649.jpg?width=300',
    category: 'Pasta & Rice'
  },
  {
    id: 'ph-pst-4',
    name: 'Salami Mac & Cheese',
    description: 'Creamy mac and cheese with sliced salami.',
    price: 15.44,
    originalPrice: 20.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1509181585.jpg?width=300',
    category: 'Pasta & Rice'
  },
  {
    id: 'ph-pst-5',
    name: 'Cheeesy Tom Yum Seafood Spaghetti',
    description: 'Spaghetti with tom yum sauce, topped with krispy prawn served with cheese sauce',
    price: 23.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1537234069.jpg?width=300',
    category: 'Pasta & Rice'
  },
  {
    id: 'ph-pst-6',
    name: 'Cheese Tarik Baked Rice - Creamy Chicken',
    description: 'Baked rice with creamy chicken and stretchy mozzarella cheese tarik.',
    price: 21.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1924665900.jpg?width=300',
    category: 'Pasta & Rice'
  },

  // Wings & Chicken
  {
    id: 'ph-wng-1',
    name: 'Krispy Wings – Original (Mini Bucket)',
    description: 'Juicy original golden crispy wings served to perfection with light crunchiness bite',
    price: 19.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1424387679.jpg?width=300',
    popular: true,
    category: 'Wings & Chicken'
  },
  {
    id: 'ph-wng-2',
    name: 'Krispy Wings – BBQ (Mini Bucket)',
    description: 'Juicy original golden crispy wings tossed with BBQ sauce served to perfection',
    price: 21.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1424387696.jpg?width=300',
    category: 'Wings & Chicken'
  },
  {
    id: 'ph-wng-3',
    name: 'Krispy Wings – Tangy Cheese (Mini Bucket)',
    description: 'Juicy original golden crispy wings tossed with tangy cheese sauce',
    price: 21.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1424387759.jpg?width=300',
    category: 'Wings & Chicken'
  },
  {
    id: 'ph-wng-4',
    name: 'MyWings Box',
    description: '6 Pcs wingettes and drumettes + 1 Crispy Fries + 1 Soft Beverage Can',
    price: 29.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1491071663.jpg?width=300',
    category: 'Wings & Chicken'
  },
  {
    id: 'ph-wng-5',
    name: 'WingStreet Roasted Wings - New Orleans',
    description: 'Oven-roasted drumettes in New Orleans style marinade',
    price: 25.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/546183645.jpg?width=300',
    category: 'Wings & Chicken'
  },

  // Sides & Poppers
  {
    id: 'ph-sd-1',
    name: 'Krispy Fries',
    description: 'Crispy golden fries',
    price: 6.74,
    originalPrice: 8.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/1414682210.jpg?width=300',
    category: 'Sides & Poppers'
  },
  {
    id: 'ph-sd-2',
    name: 'Krispy Wedges',
    description: 'Fried potato wedges',
    price: 7.49,
    originalPrice: 9.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310265.jpg?width=300',
    category: 'Sides & Poppers'
  },
  {
    id: 'ph-sd-3',
    name: 'Krispy Onion Rings',
    description: 'Fried onion rings',
    price: 8.24,
    originalPrice: 10.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310266.jpg?width=300',
    category: 'Sides & Poppers'
  },
  {
    id: 'ph-sd-4',
    name: 'Garlic Bread',
    description: 'Garlic & butter on a sesame seed bun',
    price: 7.99,
    originalPrice: 9.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310261.jpg?width=300',
    category: 'Sides & Poppers'
  },
  {
    id: 'ph-sd-5',
    name: 'Cream of Mushroom Soup',
    description: 'A hearty bowl of rich mushroom soup',
    price: 5.99,
    originalPrice: 7.49,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1289920.jpg?width=300',
    category: 'Sides & Poppers'
  },

  // Desserts
  {
    id: 'ph-des-1',
    name: 'Huts Chocolate Lava Cake',
    description: 'Chocolate lava cake filled with warm chocolate sauce',
    price: 13.99,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1310269.jpg?width=300',
    popular: true,
    category: 'Desserts'
  },
  {
    id: 'ph-des-2',
    name: 'Huts Moist Chocolate Cake',
    description: '1 Sliced of huts moist chocolate cake',
    price: 10.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2046926081.jpg?width=300',
    category: 'Desserts'
  },

  // Beverages
  {
    id: 'ph-bev-1',
    name: 'Mineral Water',
    description: 'Bottled mineral water',
    price: 4.00,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/546183658.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'ph-bev-2',
    name: 'Fuze Tea - Lemon Tea',
    description: 'Canned iced lemon tea',
    price: 7.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/546183659.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'ph-bev-3',
    name: 'Coca-Cola Rasa Asli',
    description: 'Canned Coca-Cola Classic',
    price: 7.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/546183653.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'ph-bev-4',
    name: 'Coca-Cola Zero Sugar',
    description: 'Canned Coke Zero Sugar',
    price: 7.59,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/546183654.jpg?width=300',
    category: 'Beverages'
  }
];

export const PIZZA_HUT_RESTAURANT: Restaurant = {
  id: 'pizza-hut-my',
  name: 'Pizza Hut',
  slug: 'pizza-hut-kuala-lumpur',
  image: 'https://dam.mediacorp.sg/image/upload/s--2yRq1qrb--/c_lfill,dpr_2.0,g_face:auto,h_800/f_auto,q_auto/v1/mediacorp/8days/image/2026/11/12/1_4.png',
  logo: 'https://images.deliveryhero.io/image/fd-my/my-logos/cf9zu-logo.jpg',
  rating: 4.7,
  reviewCount: '14000+',
  deliveryTime: '20-30 min',
  priceRange: '$$',
  cuisines: ['Pizza', 'Italian', 'Fast Food'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: PIZZA_HUT_MENU
};
