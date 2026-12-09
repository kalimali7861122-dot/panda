import { Restaurant, MenuItem } from '../types';

const BK_MY_IMG_BASE = 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/cb7pe_v2';

export const BURGER_KING_MENU: MenuItem[] = [
  // Limited Time Offer
  {
    id: 'bk-lto-1',
    name: 'Mozzarella Tendercrisp',
    description: 'The Mozzarella Tendercrisp combines a golden-fried chicken thigh with generous melt of real mozzarella cheese! Topped with double layers of Swiss and American cheese, nachos cheese sauce and ketchup.',
    price: 21.99,
    image: `${BK_MY_IMG_BASE}/668f4f7beff98e6e9f4fb9cb32414496.png?width=300`,
    popular: true,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-2',
    name: 'Mozzarella Tendercrisp Medium Meal',
    description: 'Mozzarella Tendercrisp served with medium fries and medium drink.',
    price: 26.50,
    image: `${BK_MY_IMG_BASE}/e6d3f03cd14859a64e4b6897a6fbd106.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-3',
    name: 'Mozzarella Tendercrisp Large Meal',
    description: 'Mozzarella Tendercrisp served with large fries and large drink.',
    price: 28.99,
    image: `${BK_MY_IMG_BASE}/02d53ede1823817f3c53c8b342b6eaa7.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-4',
    name: 'Mozzarella XL Beef',
    description: 'The Mozzarella XL Beef Burger stacks a flame-grilled beef patty with a hearty portion of real mozzarella cheese! Topped with double layers of Swiss and American cheese, nachos cheese sauce, and ketchup.',
    price: 21.99,
    image: `${BK_MY_IMG_BASE}/3139837ceb21557621f051530fc80116.png?width=300`,
    popular: true,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-5',
    name: 'Mozzarella XL Beef Medium Meal',
    description: 'Mozzarella XL Beef with medium fries and drink.',
    price: 26.50,
    image: `${BK_MY_IMG_BASE}/fabd263a133994a4a828648aa1c8bad6.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-6',
    name: 'Mozzarella XL Beef Large Meal',
    description: 'Mozzarella XL Beef with large fries and drink.',
    price: 28.99,
    image: `${BK_MY_IMG_BASE}/12a6b1c5fa652ba3ac67edc8c6cb3913.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-7',
    name: 'Double Mozzarella Tendercrisp',
    description: 'Double chicken thigh with real mozzarella cheese, Swiss and American cheese.',
    price: 24.99,
    image: `${BK_MY_IMG_BASE}/ca59a3e1460def9e914257337ba49dc1.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-8',
    name: 'Double Mozzarella Tendercrisp Medium Meal',
    description: 'Double Mozzarella Tendercrisp with medium meal sides.',
    price: 29.50,
    image: `${BK_MY_IMG_BASE}/4dd974d16a0413d6decafb4033b81dfa.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-9',
    name: 'Double Mozzarella Tendercrisp Large Meal',
    description: 'Double Mozzarella Tendercrisp with large meal sides.',
    price: 31.99,
    image: `${BK_MY_IMG_BASE}/fde0ac36c326bedc75afe342ccb0857e.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-10',
    name: 'Double Mozzarella XL Beef',
    description: 'Double flame-grilled beef patties with mozzarella cheese.',
    price: 24.99,
    image: `${BK_MY_IMG_BASE}/ea14ab240b6e2910871eb46dcb15a3a8.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-11',
    name: 'Double Mozzarella XL Beef Medium Meal',
    description: 'Double Mozzarella XL Beef with medium meal sides.',
    price: 29.50,
    image: `${BK_MY_IMG_BASE}/251134daeab09b9a9ae70030e2c4aa91.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-12',
    name: 'Double Mozzarella XL Beef Large Meal',
    description: 'Double Mozzarella XL Beef with large meal sides.',
    price: 31.99,
    image: `${BK_MY_IMG_BASE}/a1997d50f6538362ef2b0d5d737e4058.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-13',
    name: 'Triple Mozzarella Tendercrisp',
    description: 'Triple chicken thigh with generous mozzarella cheese.',
    price: 27.99,
    image: `${BK_MY_IMG_BASE}/e01f59bfd0b94f41c492268bf52a6431.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-14',
    name: 'Triple Mozzarella Tendercrisp Medium Meal',
    description: 'Triple Mozzarella Tendercrisp medium meal.',
    price: 32.50,
    image: `${BK_MY_IMG_BASE}/93d5f74ded166864bc74f623ea4697dd.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-15',
    name: 'Triple Mozzarella Tendercrisp Large Meal',
    description: 'Triple Mozzarella Tendercrisp large meal.',
    price: 34.99,
    image: `${BK_MY_IMG_BASE}/987c25bff1954910bb69186a059e7a8c.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-16',
    name: 'Triple Mozzarella XL Beef',
    description: 'Triple flame-grilled beef patties with mozzarella cheese.',
    price: 27.99,
    image: `${BK_MY_IMG_BASE}/baf58cc8a7ee726086b875b26450eea7.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-17',
    name: 'Triple Mozzarella XL Beef Medium Meal',
    description: 'Triple Mozzarella XL Beef medium meal.',
    price: 32.50,
    image: `${BK_MY_IMG_BASE}/8c09bbfab73eab5eaf2f41856b7e04a7.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-18',
    name: 'Triple Mozzarella XL Beef Large Meal',
    description: 'Triple Mozzarella XL Beef large meal.',
    price: 34.99,
    image: `${BK_MY_IMG_BASE}/a96afa86c46d8d10f81c07a948d15ef6.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-19',
    name: 'Iced KitKat',
    description: 'Refreshing Iced KitKat chocolate drink.',
    price: 8.00,
    image: `${BK_MY_IMG_BASE}/39bdec90a47785a944a2da1c65665d8c.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-20',
    name: 'Hot KitKat',
    description: 'Warm, comforting Hot KitKat beverage.',
    price: 7.50,
    image: `${BK_MY_IMG_BASE}/2521a151c9f2ce18453e15b81da57274.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-21',
    name: 'Iced Milo Dino',
    description: 'Loaded iced Milo with extra Milo powder on top.',
    price: 9.80,
    image: `${BK_MY_IMG_BASE}/a80f63cc66b17b6987f78ed73e41da79.png?width=300`,
    category: 'Limited Time Offer'
  },
  {
    id: 'bk-lto-22',
    name: 'Kaya Pandan Pie',
    description: 'Crispy pie crust filled with sweet kaya pandan custard.',
    price: 8.90,
    image: `${BK_MY_IMG_BASE}/ee42ca3208ddcabfcba74eea7c74b706.png?width=300`,
    category: 'Limited Time Offer'
  },

  // Single Deals
  {
    id: 'bk-sd-1',
    name: 'Chick n Crisp + Fries (M)',
    description: 'Crispy chicken burger served with medium fries.',
    price: 15.95,
    image: `${BK_MY_IMG_BASE}/5ade3d85517391947b579fa9945287f5.png?width=300`,
    category: 'Single Deals'
  },
  {
    id: 'bk-sd-2',
    name: 'Long Chicken + Coke (M)',
    description: 'Long chicken sandwich served with medium Coca-Cola.',
    price: 16.95,
    image: `${BK_MY_IMG_BASE}/259c28fb67d403f243a49493e68539dd.png?width=300`,
    category: 'Single Deals'
  },
  {
    id: 'bk-sd-3',
    name: 'Whopper + 6pcs Nuggets',
    description: 'Signature Whopper paired with 6pcs chicken nuggets.',
    price: 16.95,
    image: `${BK_MY_IMG_BASE}/522c9f1e9b969983652ce265b3bfefb5.png?width=300`,
    popular: true,
    category: 'Single Deals'
  },
  {
    id: 'bk-sd-4',
    name: '1pcs Fried Chicken + Potato Bites',
    description: 'Crispy fried chicken piece with fluffy potato bites.',
    price: 16.95,
    image: `${BK_MY_IMG_BASE}/54c418d2d8fe0f3a9a43a72106acf14b.png?width=300`,
    category: 'Single Deals'
  },
  {
    id: 'bk-sd-5',
    name: 'Mozzarella Cheese Stick (M) + Apple Pie',
    description: 'Melted mozzarella cheese sticks with a warm apple pie.',
    price: 16.95,
    image: `${BK_MY_IMG_BASE}/50bd48bd871853bf46ef8145aa7d3e84.png?width=300`,
    category: 'Single Deals'
  },

  // Bundle
  {
    id: 'bk-bun-1',
    name: 'Snack Box',
    description: 'A tasty mix of crispy nuggets, onion rings, potato bites, and a sweet pie for a perfect snack.',
    price: 25.70,
    image: `${BK_MY_IMG_BASE}/9039bb3147ba9a9516a240b3896ec276.png?width=300`,
    category: 'Bundle'
  },
  {
    id: 'bk-bun-2',
    name: 'Kongsi (2 pax) A',
    description: 'Cheeseburger + BBQ Beefacon + Medium Fries + 6pcs Nugget + 2 Medium Drink',
    price: 42.35,
    image: `${BK_MY_IMG_BASE}/5905cb9a2d3dff2049f8a1663f01178d.png?width=300`,
    category: 'Bundle'
  },
  {
    id: 'bk-bun-3',
    name: 'Kongsi (2 pax) B',
    description: 'Spicy Tendercrisp + Chick n Crisp + Cheesy Fries + Medium Onion Ring + 2 Medium Drink',
    price: 42.35,
    image: `${BK_MY_IMG_BASE}/4634b6da0fa73342ec79cecfc7a2ef01.png?width=300`,
    category: 'Bundle'
  },
  {
    id: 'bk-bun-4',
    name: 'Kongsi (3-4 pax) C',
    description: 'Mushroom Swiss + Long Cheesy Onion Beef + Long Chicken + Chick n Crisp + Medium Onion Ring + Large Fries + Cheesy Fries + 4 Medium Drink',
    price: 69.95,
    image: `${BK_MY_IMG_BASE}/38b4bbe17d49a81e7394e7dc47e9e736.png?width=300`,
    category: 'Bundle'
  },
  {
    id: 'bk-bun-5',
    name: 'Kongsi (3-4 pax) D',
    description: 'Spicy Tendercrisp + Fish n Crisp + 2 Chick n Crisp + Large Fries + 6pcs Nugget + Medium Onion Ring + 4 Medium Drink',
    price: 69.95,
    image: `${BK_MY_IMG_BASE}/3735fef2c9b784691bb1abc0b8b682b1.png?width=300`,
    category: 'Bundle'
  },

  // Royal
  {
    id: 'bk-roy-1',
    name: 'Triple Whopper Jr with Cheese',
    description: 'When one ain’t enough, go for TRIPLE! This Triple Whopper Jr. with Cheese comes with pickles, ketchup, mayo, fresh tomatoes, crisp lettuce, fresh onions and three 100% flame-grilled beef patties.',
    price: 23.00,
    image: `${BK_MY_IMG_BASE}/1b14b3da386dd3bcbc1efda64741673a.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-2',
    name: 'Triple Whopper Jr with Cheese Medium Meal',
    description: 'Triple Whopper Jr with Cheese medium meal.',
    price: 27.30,
    image: `${BK_MY_IMG_BASE}/4654113888d837d8e3cfe1287a886926.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-3',
    name: 'Triple Whopper Jr with Cheese Large Meal',
    description: 'Triple Whopper Jr with Cheese large meal.',
    price: 29.95,
    image: `${BK_MY_IMG_BASE}/18fd2ef9df3e4338e39f3c5231db7e53.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-4',
    name: 'Steakhouse Whopper',
    description: 'Signature Steakhouse Whopper, packed with American cheese, Beefacon strips, crispy onion and a mouth-watering 5-inch 100% beef flame-grilled patty.',
    price: 23.90,
    image: `${BK_MY_IMG_BASE}/2cf3660729b36dfd61b73681859b3dc5.png?width=300`,
    popular: true,
    category: 'Royal'
  },
  {
    id: 'bk-roy-5',
    name: 'Steakhouse Whopper Medium Meal',
    description: 'Steakhouse Whopper medium meal.',
    price: 28.20,
    image: `${BK_MY_IMG_BASE}/058abf6430318ba76d699315b27810e3.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-6',
    name: 'Supreme Nachos Spicy Tendercrisp',
    description: 'Juicy Tendercrisp patty, crispy chicken strip, fresh lettuce and nacho cheese sauce.',
    price: 21.25,
    image: `${BK_MY_IMG_BASE}/8d0157275c79d9db02733ee8833207bd.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-7',
    name: 'Supreme Nachos Spicy Tendercrisp Medium Meal',
    description: 'Supreme Nachos Spicy Tendercrisp medium meal.',
    price: 25.70,
    image: `${BK_MY_IMG_BASE}/2c08c2c9bb09631dc804814f8ba4f25e.png?width=300`,
    category: 'Royal'
  },
  {
    id: 'bk-roy-8',
    name: 'Supreme Nachos Spicy Tendercrisp Large Meal',
    description: 'Supreme Nachos Spicy Tendercrisp large meal.',
    price: 28.20,
    image: `${BK_MY_IMG_BASE}/3c79f57337a6d78fd69a41454a390903.png?width=300`,
    category: 'Royal'
  },

  // Real Whopper
  {
    id: 'bk-rw-1',
    name: 'Whopper',
    description: 'THE REAL WHOPPER - Meaty flame-grilled beef patty, topped with tangy pickles, ketchup, fresh tomatoes, crisp lettuce and fresh onions, finished with mayo and served on a toasted 5 sesame seed bun.',
    price: 20.25,
    image: `${BK_MY_IMG_BASE}/3df9f4d3ae2b97f8e76aa2fd7ab68ef0.png?width=300`,
    popular: true,
    category: 'Real Whopper'
  },
  {
    id: 'bk-rw-2',
    name: 'Whopper Medium Meal',
    description: 'Whopper with medium fries and drink.',
    price: 23.90,
    image: `${BK_MY_IMG_BASE}/7ad603b0c9ce1018d94e27f3cfe766fb.png?width=300`,
    category: 'Real Whopper'
  },
  {
    id: 'bk-rw-3',
    name: 'Whopper Large Meal',
    description: 'Whopper with large fries and drink.',
    price: 26.50,
    image: `${BK_MY_IMG_BASE}/f9125db7a03fceb6878a38f024081f95.png?width=300`,
    category: 'Real Whopper'
  },
  {
    id: 'bk-rw-4',
    name: 'Whopper with Cheese',
    description: 'All the great taste of the Real Whopper with Cheese.',
    price: 22.90,
    image: `${BK_MY_IMG_BASE}/870f27552ddedce5d05178e2fbd24486.png?width=300`,
    popular: true,
    category: 'Real Whopper'
  },
  {
    id: 'bk-rw-5',
    name: 'Whopper with Cheese Medium Meal',
    description: 'Whopper with Cheese medium meal.',
    price: 26.55,
    image: `${BK_MY_IMG_BASE}/025d53e6082452db0602e990539abfe6.png?width=300`,
    category: 'Real Whopper'
  },
  {
    id: 'bk-rw-6',
    name: 'Whopper with Cheese Large Meal',
    description: 'Whopper with Cheese large meal.',
    price: 29.95,
    image: `${BK_MY_IMG_BASE}/34808ee66a0ef17c7c5b3fcc4b9a0a79.png?width=300`,
    category: 'Real Whopper'
  },

  // Chicken
  {
    id: 'bk-chk-1',
    name: 'Tendergrill',
    description: 'Flame-grilled chicken thighs to soft, juicy perfection.',
    price: 18.50,
    image: `${BK_MY_IMG_BASE}/6e9521ff6463c427bcfbf1e3b4d45bb4.png?width=300`,
    category: 'Chicken'
  },
  {
    id: 'bk-chk-2',
    name: 'Tendergrill Medium Meal',
    description: 'Tendergrill chicken burger with medium fries and drink.',
    price: 22.25,
    image: `${BK_MY_IMG_BASE}/f44401c29c5596c722776174532df9eb.png?width=300`,
    category: 'Chicken'
  }
];

export const BURGER_KING_RESTAURANT: Restaurant = {
  id: 'cb7pe',
  name: 'Burger King',
  slug: 'burger-king-kuala-lumpur',
  image: 'https://foodpanda.dhmedia.io/image/fd-my/LH/cb7pe-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-my/my-logos/cb7pe-logo.jpg',
  rating: 4.7,
  reviewCount: '8000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Flame-Grilled'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: BURGER_KING_MENU
};
