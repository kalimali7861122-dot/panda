import { Restaurant, MenuItem } from '../types';

export const SUBWAY_MENU: MenuItem[] = [
  // Popular
  {
    id: 'sub-pop-1',
    name: 'Spring Deal',
    description: 'Enjoy Chicken Sub (Selected Flavor with your choice of drink)',
    price: 695.5,
    originalPrice: 1070,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s9hu/product/43522843/5e3d41ed-9051-4ebe-9e44-de90b2019dac.jpg?width=220&height=220',
    popular: true,
    category: 'Spring Deals'
  },
  {
    id: 'sub-pop-2',
    name: 'Cookie',
    description: 'Freshly baked chocolate chip cookie',
    price: 300,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1346911.jpg?width=220&height=220',
    popular: true,
    category: 'Dessert & Chips'
  },
  {
    id: 'sub-pop-3',
    name: 'Chicken Tikka',
    description: 'The all-time favorite chicken Tikka sub. Its classic!',
    price: 805,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982958.jpg?width=220&height=220',
    popular: true,
    category: 'Sandwiches'
  },
  {
    id: 'sub-pop-4',
    name: 'Chicken Teriyaki',
    description: 'Savory-sweet, smothered in a thick chicken teriyaki sauce.',
    price: 860,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982824.jpg?width=220&height=220',
    popular: true,
    category: 'Sandwiches'
  },
  {
    id: 'sub-pop-5',
    name: 'Roasted Chicken Breast',
    description: 'Tender chicken patty on freshly baked bread.',
    price: 730,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982960.jpg?width=220&height=220',
    popular: true,
    category: 'Sandwiches'
  },
  {
    id: 'sub-pop-6',
    name: 'Chicken Fajita',
    description: 'Tender chicken pieces tossed in fajita seasoning.',
    price: 805,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982812.jpg?width=220&height=220',
    popular: true,
    category: 'Sandwiches'
  },

  // Dil Dil Pepsi Deals
  {
    id: 'sub-pepsi-1',
    name: 'Pepsi Kombo',
    description: '6 Inches sub & soft drink - 345 ml',
    price: 699,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/37910505.jpg?width=150&height=150',
    category: 'Dil Dil Pepsi Deals'
  },

  // All New Mini Sub
  {
    id: 'sub-mini-1',
    name: 'Mini Sub',
    description: '3 inch Sub with a Breaded Chicken Patty',
    price: 460,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/34771855.jpg?width=150&height=150',
    category: 'All New Mini Sub'
  },

  // Celebration Deals
  {
    id: 'sub-cricket-1',
    name: 'Cricket Deal 3',
    description: 'Mini Sub, Chicken - Breaded chicken patty with lettuce, tomato, pickles with mayo',
    price: 399,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/35206098.jpg?width=150&height=150',
    category: 'Celebration Deals & Discounts'
  },
  {
    id: 'sub-cricket-2',
    name: 'Cricket Deal 4',
    description: '6 Inch sub (Tikka OR Tandoori)',
    price: 649,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/40150741.jpg?width=150&height=150',
    category: 'Celebration Deals & Discounts'
  },

  // Sandwiches
  {
    id: 'sub-sw-1',
    name: 'Veggie Delite',
    description: 'Stuffed with full of delicious, cool and crisp vegetables',
    price: 580,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982963.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-2',
    name: 'Chicken Chapli Sub',
    description: 'A flavorsome blend of delectable and luscious local flavors.',
    price: 730,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/3150529.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-3',
    name: 'Chicken Mughlai Sub',
    description: 'A spicy blend of flavors for your acquired taste buds.',
    price: 730,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/3150530.jpg?width=150&height=150',
    spicy: true,
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-4',
    name: 'Chicken Tandoori',
    description: 'Taste of the locals, with sensational Tandoori Chicken.',
    price: 805,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982813.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-5',
    name: 'BBQ Chicken',
    description: 'Crisp on the outside and flavorful inside - BBQ Chicken Sub.',
    price: 860,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982823.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-6',
    name: 'Peri Peri Chicken',
    description: 'Flavorful blend of tender Peri Peri chicken strips.',
    price: 860,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982955.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-7',
    name: 'Italian B.M.T',
    description: 'The delish Italian classic sub paired with spicy pepperoni.',
    price: 1450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982964.jpg?width=150&height=150',
    spicy: true,
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-8',
    name: 'Turkey Breast',
    description: 'Succulent sliced turkey breast! No need to hold back.',
    price: 1450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982961.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-9',
    name: 'Tuna',
    description: 'Catch the real taste of tuna, fresh high-protein creation mixed with mayo.',
    price: 1450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982968.jpg?width=150&height=150',
    category: 'Sandwiches'
  },
  {
    id: 'sub-sw-10',
    name: 'Steak & Cheese',
    description: 'Unleash your cheesy cravings with steak and cheese sub.',
    price: 1450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/4982956.jpg?width=150&height=150',
    category: 'Sandwiches'
  },

  // Salads
  {
    id: 'sub-sl-1',
    name: 'Veggie Delite Salad',
    description: 'Freshly cut and crunchy vegetables.',
    price: 640,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/847999.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-2',
    name: 'Roasted Chicken Breast Salad',
    description: 'Flavorful Roasted Chicken Breast bites with vegetables.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/1409132.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-3',
    name: 'Mughlai Salad',
    description: 'Indulge in the rich and flavorful blend of Mughlai spices.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/20524156.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-4',
    name: 'Chapli Salad',
    description: 'Savor the bold and zesty flavors of the Peshawari cuisine.',
    price: 790,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/20524155.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-5',
    name: 'Chicken Fajita Salad',
    description: 'Juicy bites of delish chicken added on top of healthy vegetables.',
    price: 865,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1346968.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-6',
    name: 'Chicken Tikka Salad',
    description: 'Tasteful blend of tender tikka chicken strips.',
    price: 865,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/848010.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-7',
    name: 'Chicken Tandoori Salad',
    description: 'Taste of the locals, with flavorful Tandoori Chicken.',
    price: 865,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/1203112.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-8',
    name: 'BBQ Chicken Salad',
    description: 'Enjoy the flavors of Bar B Que with fresh vegetables.',
    price: 920,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1346984.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-9',
    name: 'Chicken Teriyaki Salad',
    description: 'Flavorful blend of tender teriyaki glazed chicken strips.',
    price: 920,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/848066.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-10',
    name: 'Peri Peri Salad',
    description: 'Everything but the bread! Turn your favorite Peri-Peri Sub into a salad.',
    price: 920,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/848061.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-11',
    name: 'Tuna Salad',
    description: 'The fresh breeze of the ocean in a bowl.',
    price: 1510,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/847990.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-12',
    name: 'Turkey Breast Salad',
    description: 'Enjoy the flavors of Turkey Breast without the bread.',
    price: 1510,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/848002.jpg?width=150&height=150',
    category: 'Salads'
  },
  {
    id: 'sub-sl-13',
    name: 'Steak & Cheese Salad',
    description: 'Spicy taste of Steak and cheesy goodness in a salad.',
    price: 1510,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/848073.jpg?width=150&height=150',
    spicy: true,
    category: 'Salads'
  },
  {
    id: 'sub-sl-14',
    name: 'Italian BMT Salad',
    description: 'Turkey bites added on top of a healthy meal of fresh vegetables.',
    price: 1510,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/1409135.jpg?width=150&height=150',
    category: 'Salads'
  },

  // Platters
  {
    id: 'sub-pl-1',
    name: 'Subway Together 1',
    description: 'Sub platter with 6 cookies and two 1.5 litre soft drinks',
    price: 10075,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1655343.jpg?width=150&height=150',
    category: 'Platters'
  },
  {
    id: 'sub-pl-2',
    name: 'Subway Together 2',
    description: 'Three 6 inch sub with 3 cookies and 3 soft drinks 345ml',
    price: 3290,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/1655178.jpg?width=150&height=150',
    category: 'Platters'
  },
  {
    id: 'sub-pl-3',
    name: 'Cookie Platter',
    description: 'Crafted with butter, sugar, and flour for the perfect melt-in-your-mouth experience.',
    price: 8430,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/847818.jpg?width=150&height=150',
    category: 'Platters'
  },

  // Value Meals
  {
    id: 'sub-vm-1',
    name: 'Veggie & Cheese Toasties',
    description: 'Mini Tasty Toasties, served with vegetables and cheese.',
    price: 300,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/3148242.jpg?width=150&height=150',
    category: 'Value Meals'
  },
  {
    id: 'sub-vm-2',
    name: 'Chicken & CheeseToasties',
    description: 'A crispy, buttery toast filled with tender chicken and melted cheese.',
    price: 410,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/20524157.jpg?width=150&height=150',
    category: 'Value Meals'
  },

  // Dessert & Chips
  {
    id: 'sub-dc-1',
    name: 'Chips',
    description: 'Flavored potato crisps, a delightful crunch in every bite!',
    price: 100,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1347273.jpg?width=150&height=150',
    category: 'Dessert & Chips'
  },
  {
    id: 'sub-dc-2',
    name: 'Brownie',
    description: 'Chocolate Dessert',
    price: 450,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13721430.jpg?width=150&height=150',
    category: 'Dessert & Chips'
  },

  // Beverages
  {
    id: 'sub-bv-1',
    name: 'Slice Juice - 200 Ml',
    description: 'A sizzling cold beverage to quench your thirst.',
    price: 100,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/679273.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-2',
    name: 'Aquafina Water - 500 ml',
    description: 'Pure water for a perfect taste!',
    price: 100,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/12633776.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-3',
    name: 'Pepsi - 345 ml',
    description: 'The Bold, Refreshing & STRONG cola!',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13292000.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-4',
    name: 'Mirinda - 345 ml',
    description: 'A vibrant, tongue-tingling, and Flavorful Orange refreshment!',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13292001.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-5',
    name: '7up - 345 ml',
    description: 'A Light & Refreshing Lemon-lime soda.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/13291920.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'sub-bv-6',
    name: 'Mountain Dew - 345 ml',
    description: 'Mountain Dew exhilarates & quenches thirst with its one of a kind citrus taste!',
    price: 150,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/43137122.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const SUBWAY_RESTAURANT: Restaurant = {
  id: 's9hu',
  name: 'Subway',
  slug: 'subway-islamabad',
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
  address: 'Sector F-8, Islamabad',
  menu: SUBWAY_MENU
};
