import { Restaurant, MenuItem } from "../types";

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
export const FOURTEENTH_STREET_PIZZA_RESTAURANT: Restaurant = {
  id: 'fsp',
  name: '14th Street Pizza',
  slug: '14th-street-pizza',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/s5ge-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-pk/LH/s5ge-listing.jpg',
  rating: 4.5,
  reviewCount: '1000+',
  deliveryTime: '30-45 min',
  priceRange: '$$$',
  cuisines: ['Pizza', 'Fast Food'],
  deliveryFee: 0,
  originalDeliveryFee: 199,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  address: 'Kuala Lumpur',
  city: 'Kuala Lumpur',
  menu: FOURTEENTH_STREET_PIZZA_MENU
};
