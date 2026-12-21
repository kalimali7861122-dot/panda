import { Restaurant, MenuItem } from '../types';

export const PASTA_PANAS_MENU: MenuItem[] = [
  {
    id: 'pp-panas-1',
    name: 'Laza Mac',
    description: 'Imagine if Mac & Cheese and Lasagna were to have a kid together, that’s our Laza Mac. Macaroni mixed in our special in house sauce and topped with Mozzarella and parsley.',
    price: 24.20,
    category: 'Pasta & Mac',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/df91cf4dda591e248f5435412736f5c2.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-2',
    name: 'Mac & Cheese',
    description: 'Perfect for cheese lovers! Macaroni tossed with our special secret cheese sauce, loaded with garlic to cut the richness of cheese, topped with more Mozzarella for that added oomph.',
    price: 24.20,
    category: 'Pasta & Mac',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/4ba4163561ae82b805ca922befa5b7d0.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-3',
    name: 'Bolognese',
    description: 'Everyone’s all time favourite pasta. Meaty, sweet, and a whole lotta yum! Spaghetti tossed in tangy and sweet tomato sauce, and garnished with parsley.',
    price: 20.00,
    category: 'Pasta & Mac',
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/bbbad33b49c7060aa316a645951f807d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-4',
    name: 'Carbonara',
    description: 'Carbo-loading never tasted this good! Spaghetti tossed in our special cream based sauce. Our Carbonara sauce will always have a place in your heart.',
    price: 24.20,
    category: 'Pasta & Mac',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/9223ab9f3d4a3a33ddc8e23a4a0ee70a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-5',
    name: 'Spicy Chili Mac',
    description: 'If you’re a fan of spicy food then Chili Mac will be your go-to choice: Macaroni tossed in tomato sauce and loaded with chili flakes that’ll sure pack a spicy punch!',
    price: 21.40,
    category: 'Pasta & Mac',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/624aa4e0f46b2acefa768cfa28989cf0.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-6',
    name: 'Aglio Olio',
    description: 'Two words: Aglio Coolio! This classic dish is all about simplicity. Spaghetti tossed in olive oil and chili flakes, this dish will surely make your happiness level go up and will definitely keep your calories low.',
    price: 11.60,
    category: 'Pasta & Mac',
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/76d4a21bd3be2252467b7903a740ed2f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-7',
    name: 'Creamy Bolognese',
    description: 'Creamy & Tomatoey. A beautiful combination of wholesome pasta cream and tangy sweet tomato sauce, mixed in with Spaghetti. Definitely one of our best sellers.',
    price: 24.20,
    category: 'Pasta & Mac',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/d86905f691aab3e96833d24fb293a4c6.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-8',
    name: 'Spicy Shoyu Mac',
    description: 'What happens when you combine Japanese, Malay, & Italian delicacies in one plate? Three words: Spicy Shoyu Mac! A delicious combination of flavour profiles: Spicy, Fragrant, Umami, & Creamy.',
    price: 11.60,
    category: 'Pasta & Mac',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/d996268f6c4460a02d3346976e36e38f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-9',
    name: 'Pesto Mushrooms',
    description: 'Pasta tossed in fragrant basil pesto sauce with sautéed mushrooms.',
    price: 15.40,
    category: 'Specialty Pasta',
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/e297ff38ddf5004121852a8f0b754641.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-10',
    name: 'Spicy Creamy Gochujang',
    description: 'Rich creamy pasta infused with spicy Korean gochujang sauce.',
    price: 21.00,
    category: 'Specialty Pasta',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/e26ffa66b8da60288b6a192d559c2a0b.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-11',
    name: 'Creamy Tom Yam',
    description: 'Pasta tossed in tangy, spicy, and creamy tom yam sauce.',
    price: 21.00,
    category: 'Specialty Pasta',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/69fdf7222f0045194ac099a6d0d679de.jpg?width=187.5&height=187.5'
  },
  {
    id: 'pp-panas-12',
    name: 'Cheesy Shoyu Mac',
    description: 'Macaroni tossed in savory Japanese shoyu cheese sauce and melted mozzarella.',
    price: 21.00,
    category: 'Specialty Pasta',
    image: 'https://foodpanda.dhmedia.io/image/menu-import-gateway-prd/regions/AS/chains/aliments_my/48cb00d0986b5ea55eb32c9d6b093b20.jpg?width=187.5&height=187.5'
  }
];

export const PASTA_PANAS_RESTAURANT: Restaurant = {
  id: 'pasta-panas',
  name: 'Pasta Panas',
  slug: 'pasta-panas',
  image: 'https://images.deliveryhero.io/image/fd-my/LH/t1hj-listing.jpg',
  logo: 'https://images.deliveryhero.io/image/fd-my/my-logos/cl6pl-logo.jpg',
  rating: 4.8,
  reviewCount: '1.5k+',
  deliveryTime: 'From 20 min',
  priceRange: '$$' as const,
  cuisines: ['Pasta', 'Italian', 'Western', 'Halal'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: '20% off',
  address: 'Kuala Lumpur',
  menu: PASTA_PANAS_MENU
};
