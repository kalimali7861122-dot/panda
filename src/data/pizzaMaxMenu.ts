import { Restaurant, MenuItem } from '../types';

export const PIZZA_MAX_MENU: MenuItem[] = [
  // Popular
  {
    id: 'pmax-pop-1',
    name: 'Super Max Pizza',
    description: 'Our signature pizza topped with chicken, pepperoni, mushrooms, and olives.',
    price: 999,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98507007.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'pmax-pop-2',
    name: 'Max Garlic Bread',
    description: 'Delicious oven-baked garlic bread topped with mozzarella.',
    price: 399,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98504652.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  
  // Pizza
  {
    id: 'pmax-p-1',
    name: 'Chicken Tikka Pizza',
    description: 'Traditional chicken tikka, onions, and mozzarella cheese.',
    price: 899,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98507008.jpg?width=150&height=150',
    category: 'Pizza'
  },
  {
    id: 'pmax-p-2',
    name: 'Fajita Lover Pizza',
    description: 'Spicy chicken fajita, green peppers, and onions.',
    price: 899,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98507007.jpg?width=150&height=150',
    category: 'Pizza'
  },

  // Sides
  {
    id: 'pmax-s-1',
    name: 'Bihari Chicken Spin Rolls',
    description: 'Crispy rolls filled with flavorful bihari chicken.',
    price: 399,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98504654.jpg?width=150&height=150',
    category: 'Sides'
  },

  // Beverages
  {
    id: 'pmax-b-1',
    name: 'Soft Drink',
    description: 'Refreshing carbonated drink.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/11466722.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const PIZZA_MAX_RESTAURANT: Restaurant = {
  id: 'pm-1',
  name: 'Pizza Max',
  slug: 'pizza-max-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/v7hv-listing.jpg?width=400&height=225',
  logo: '/image.png',
  rating: 4.5,
  reviewCount: '2000+',
  deliveryTime: '25-35 min',
  priceRange: '$$',
  cuisines: ['Pizza', 'Fast Food'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'F-7 Markaz, Islamabad',
  menu: PIZZA_MAX_MENU
};
