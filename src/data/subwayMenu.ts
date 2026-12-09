import { Restaurant, MenuItem } from '../types';

export const SUBWAY_MENU: MenuItem[] = [
  // 6-Inch Subs
  {
    id: 'sub-6-1',
    name: '6-Inch Roasted Chicken',
    description: 'Roasted Chicken 6inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992195.jpg?width=300',
    popular: true,
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-2',
    name: '6-Inch BBQ Chicken',
    description: 'BBQ Chicken 6-inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992196.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-3',
    name: '6-Inch Bulgogi Chicken',
    description: 'Bulgogi Chicken 6-inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992257.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-4',
    name: '6-Inch Chicken Teriyaki',
    description: 'Chicken Teriyaki 6-inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992258.jpg?width=300',
    popular: true,
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-5',
    name: '6-Inch Spicy Mayo Chicken',
    description: 'Spicy Mayo Chicken 6-inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992259.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-6',
    name: '6-Inch Chicken Slice',
    description: 'Chicken Slice 6-inch',
    price: 20.00,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992260.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-7',
    name: '6-Inch Italian B.M.T.',
    description: 'Italian BMT 6-inch',
    price: 22.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992261.jpg?width=300',
    popular: true,
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-8',
    name: '6-Inch Steak & Cheese',
    description: 'Steak & Cheese 6-inch',
    price: 23.25,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992263.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-9',
    name: '6-Inch Roast Beef',
    description: 'Roast Beef 6-inch',
    price: 23.25,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992300.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-10',
    name: '6-Inch Spicy Italian',
    description: 'Spicy Italian 6-inch',
    price: 23.25,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992301.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-11',
    name: '6-Inch Meatball Marinara',
    description: 'Meatball Marinara 6-inch',
    price: 22.05,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992303.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-12',
    name: '6-Inch Tuna',
    description: 'Tuna 6-inch',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992304.jpg?width=300',
    category: '6-Inch Subs'
  },
  {
    id: 'sub-6-13',
    name: '6-Inch Veggie Delite',
    description: 'Veggie Delite 6-inch',
    price: 12.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992310.jpg?width=300',
    category: '6-Inch Subs'
  },

  // Footlong Subs
  {
    id: 'sub-fl-1',
    name: 'Tuna Footlong',
    description: 'Footlong Tuna',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994013.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-2',
    name: 'Roasted Chicken Footlong',
    description: 'Footlong Roasted Chicken',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993878.jpg?width=300',
    popular: true,
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-3',
    name: 'BBQ Chicken Footlong',
    description: 'Footlong BBQ chicken',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993884.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-4',
    name: 'Bulgogi Chicken Footlong',
    description: 'Footlong Bulgogi Chicken',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993895.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-5',
    name: 'Chicken Teriyaki Footlong',
    description: 'Footlong Chicken Teriyaki',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993918.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-6',
    name: 'Spicy Mayo Chicken Footlong',
    description: 'Footlong Spicy Mayo Chicken',
    price: 33.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993920.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-7',
    name: 'Chicken Slice Footlong',
    description: 'Footlong Chicken Slice',
    price: 33.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993921.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-8',
    name: 'Italian B.M.T. Footlong',
    description: 'Footlong BMT Italian',
    price: 35.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993926.jpg?width=300',
    popular: true,
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-9',
    name: 'Steak & Cheese Footlong',
    description: 'Footlong Steak & Cheese',
    price: 36.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993928.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-10',
    name: 'Roast Beef Footlong',
    description: 'Footlong Roast Beef',
    price: 36.70,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993933.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-11',
    name: 'Spicy Italian Footlong',
    description: 'Footlong Spicy Italian',
    price: 36.70,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993942.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-12',
    name: 'Meatball Marinara Footlong',
    description: 'Footlong Meatball Marinara',
    price: 35.50,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993947.jpg?width=300',
    category: 'Footlong Subs'
  },
  {
    id: 'sub-fl-13',
    name: 'Veggie Delite Footlong',
    description: 'Footlong Veggie Delite',
    price: 21.70,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994029.jpg?width=300',
    category: 'Footlong Subs'
  },

  // Wraps
  {
    id: 'sub-wr-1',
    name: 'Roasted Chicken Wrap',
    description: 'Wrap Roasted Chicken',
    price: 21.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992757.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-2',
    name: 'BBQ Chicken Wrap',
    description: 'Wrap BBQ Chicken',
    price: 21.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992758.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-3',
    name: 'Chicken Teriyaki Wrap',
    description: 'Wrap Teriyaki Chicken',
    price: 21.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992760.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-4',
    name: 'Spicy Mayo Chicken Wrap',
    description: 'Wrap Spicy Mayo Chicken',
    price: 21.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992761.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-5',
    name: 'Chicken Slice Wrap',
    description: 'Wrap Chicken Slice',
    price: 21.10,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992762.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-6',
    name: 'Italian B.M.T. Wrap',
    description: 'Wrap BMT Italian',
    price: 23.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992764.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-7',
    name: 'Roast Beef Wrap',
    description: 'Wrap Roast Beef',
    price: 24.35,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992766.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-8',
    name: 'Spicy Italian Wrap',
    description: 'Wrap Spicy Italian',
    price: 24.35,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992767.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-9',
    name: 'Tuna Wrap',
    description: 'Wrap Tuna',
    price: 21.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992769.jpg?width=300',
    category: 'Wraps'
  },
  {
    id: 'sub-wr-10',
    name: 'Veggie Delite Wrap',
    description: 'Wrap Veggie Delite',
    price: 14.00,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992773.jpg?width=300',
    category: 'Wraps'
  },

  // Salads
  {
    id: 'sub-sl-1',
    name: 'Roasted Chicken Salad',
    description: 'Fresh salad with roasted chicken',
    price: 23.75,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993807.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-2',
    name: 'BBQ Chicken Salad',
    description: 'Fresh salad with BBQ chicken',
    price: 22.95,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993811.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-3',
    name: 'Bulgogi Chicken Salad',
    description: 'Fresh salad with bulgogi chicken',
    price: 22.95,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993822.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-4',
    name: 'Chicken Teriyaki Salad',
    description: 'Fresh salad with chicken teriyaki',
    price: 23.75,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993825.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-5',
    name: 'Chicken Slice Salad',
    description: 'Fresh salad with chicken slice',
    price: 23.30,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993832.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-6',
    name: 'Italian B.M.T. Salad',
    description: 'Fresh salad with Italian B.M.T.',
    price: 25.75,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993836.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-7',
    name: 'Steak & Cheese Salad',
    description: 'Fresh salad with steak & cheese',
    price: 26.65,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993842.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-8',
    name: 'Roast Beef Salad',
    description: 'Fresh salad with roast beef',
    price: 26.65,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993844.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-9',
    name: 'Spicy Italian Salad',
    description: 'Fresh salad with spicy Italian',
    price: 26.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993846.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-10',
    name: 'Tuna Salad',
    description: 'Fresh salad with tuna',
    price: 23.75,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993851.jpg?width=300',
    category: 'Salads'
  },
  {
    id: 'sub-sl-11',
    name: 'Veggie Delite Salad',
    description: 'Fresh salad with veggies',
    price: 16.20,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536993867.jpg?width=300',
    category: 'Salads'
  },

  // Sides & Bowls
  {
    id: 'sub-sd-1',
    name: 'Corn In Cup (Garlic Herb Butter)',
    description: 'Filled with buttery and aromatic corn and infused with garlic herb butter that will leave you scooping for more.',
    price: 8.21,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1534661783.jpg?width=300',
    popular: true,
    category: 'Sides & Bowls'
  },
  {
    id: 'sub-sd-2',
    name: 'Mac & Cheese Bowl',
    description: 'Warm, creamy macaroni and cheese.',
    price: 12.75,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1331374873.jpg?width=300',
    category: 'Sides & Bowls'
  },
  {
    id: 'sub-sd-3',
    name: 'Cheesy Meatball Bowl',
    description: 'Hearty meatballs in marinara sauce with melted cheese.',
    price: 16.40,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1443528104.jpg?width=300',
    category: 'Sides & Bowls'
  },
  {
    id: 'sub-sd-4',
    name: 'Mister Potato Chips',
    description: 'Crispy potato chips.',
    price: 3.70,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992689.jpg?width=300',
    category: 'Sides & Bowls'
  },
  {
    id: 'sub-sd-5',
    name: 'Corn In Cup (Garlic Herb Butter) Alt',
    description: 'Filled with buttery and aromatic corn.',
    price: 11.30,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536992690.jpg?width=300',
    category: 'Sides & Bowls'
  },

  // Cookies & Desserts
  {
    id: 'sub-cs-1',
    name: '1 Pc Cookie',
    description: 'Freshly baked cookie',
    price: 3.85,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1331374948.jpg?width=300',
    category: 'Cookies & Desserts'
  },
  {
    id: 'sub-cs-2',
    name: '3 Pcs Cookies',
    description: 'Box of 3 freshly baked cookies',
    price: 10.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1331373898.jpg?width=300',
    popular: true,
    category: 'Cookies & Desserts'
  },
  {
    id: 'sub-cs-3',
    name: '6 Pcs Cookies',
    description: 'Box of 6 freshly baked cookies',
    price: 20.45,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1331373899.jpg?width=300',
    category: 'Cookies & Desserts'
  },

  // Beverages
  {
    id: 'sub-bv-1',
    name: 'Bottled Coke',
    description: 'Bottled Coca-Cola',
    price: 6.05,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994508.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-2',
    name: 'Bottled Coke Zero Sugar',
    description: 'Bottled Coke Zero Sugar',
    price: 6.05,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994512.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-3',
    name: 'Bottled Fuze Tea Passion Fruit',
    description: 'Fuze Tea Passion Fruit',
    price: 6.05,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994525.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-4',
    name: 'Bottled Glaceau Vitamin Water Triple Berry',
    description: 'Glaceau Vitamin Water Triple Berry',
    price: 8.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994535.jpg?width=300',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-5',
    name: 'Bottled Mineral Water',
    description: 'Bottled mineral water',
    price: 4.55,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1536994537.jpg?width=300',
    category: 'Beverages'
  }
];

export const SUBWAY_RESTAURANT: Restaurant = {
  id: 's9hu',
  name: 'Subway',
  slug: 'subway-kuala-lumpur',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/s9hu-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-pk/LH/s9hu-listing.jpg',
  rating: 4.7,
  reviewCount: '4000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Healthy Food', 'Fast Food', 'Sandwiches'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: SUBWAY_MENU
};
