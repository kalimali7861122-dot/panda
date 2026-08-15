import { Restaurant, MenuItem } from '../types';

export const SWEET_CREME_MENU: MenuItem[] = [
  // Popular
  {
    id: 'sc-pop-1',
    name: '2 Super Cups',
    description: 'A Deal Of Two Super Cups',
    price: 384,
    originalPrice: 480,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/54445740.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'sc-pop-2',
    name: 'Matilda With Vanilla Base',
    description: 'The best Matilda chocolate cake you will ever have: rich, moist and chocolatey with a silky and delectable chocolate with creamy soft serve',
    price: 690,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/95103593.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'sc-pop-3',
    name: 'Molten Lava with Vanilla Base',
    description: 'Serves One, Our Rockstar consisting deliciously rich molten chocolate center. Comes together with vanilla or chocolate soft serve. Worth a Try..!!',
    price: 610,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488576.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'sc-pop-4',
    name: 'Bluberry Boba Cup',
    description: 'Blueberry boba cups typically contain small, chewy tapioca pearls, also known as boba With Preimum Soft Serve.',
    price: 360,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/93734781.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'sc-pop-5',
    name: 'Brownie With Vanilla Base',
    description: 'Comes with soft and chewy brownie with rich & creamy soft serve of Vanilla or Chocolate.',
    price: 490,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488572.jpg?width=220&height=220',
    popular: true
  },
  {
    id: 'sc-pop-6',
    name: 'Dairy Milk Blizzard',
    description: 'Our irresistible thick combination of Dairy Milk chunks with creamy Vanilla or Chocolate soft serve.',
    price: 690,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488513.jpg?width=220&height=220',
    popular: true
  },

  // Deals & Discounts
  {
    id: 'sc-deal-1',
    name: '2 Super Cups',
    description: 'A Deal Of Two Super Cups',
    price: 384,
    originalPrice: 480,
    category: 'Deals & Discounts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/54445740.jpg?width=150&height=150',
    popular: true
  },

  // Chillers
  {
    id: 'sc-chil-1',
    name: 'Watermelon Mint',
    description: 'Serves One, A Watermelon Mint Chiller is a refreshing, hydrating summer beverage combining blended fresh, juicy watermelon with cool mint, lime, and often a sweet, tangy, and icy slush texture.',
    price: 340,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/nuqa/product/9d18b158-4bd9-494e-8d00-83f637404487.jpg?width=150&height=150'
  },
  {
    id: 'sc-chil-2',
    name: 'Orange Mango Twist',
    description: 'Serves One, An Orange Mango Twist Chiller is a refreshing, tropical blended beverage typically combining the sweet, rich flavor of ripe mangoes with the zesty, bright citrus of oranges.',
    price: 340,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/nuqa/product/2c2dd677-0d60-4014-8aa8-69cbdbc1875f.jpg?width=150&height=150'
  },
  {
    id: 'sc-chil-3',
    name: 'Lemon Soda',
    description: 'Serves One, Lemon soda is a carbonated beverage made with lemon juice, sugar, salt, and soda water',
    price: 240,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/95053991.jpg?width=150&height=150'
  },
  {
    id: 'sc-chil-4',
    name: 'Blue Ocean',
    description: 'Serves One, Blue Ocean is a popular fizzy drink known for its vibrant blue color and tangy, fruity flavor.',
    price: 340,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/95055511.jpg?width=150&height=150'
  },
  {
    id: 'sc-chil-5',
    name: 'Green Apple',
    description: 'Serves One, A Green Apple is a carbonated soft drink with a flavor profile that typically combines the sweetness of apple with a tart, crisp taste characteristic of green apples.',
    price: 340,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/95055513.jpg?width=150&height=150'
  },
  {
    id: 'sc-chil-6',
    name: 'Pink Guava',
    description: 'Serves One, A Pink guava is refreshing, vibrant beverages known for their sweet, aromatic flavor and tropical appeal.',
    price: 340,
    category: 'Chillers',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/nuqa/product/ea12040d-7f57-47a0-8939-114c1b760b9b.jpg?width=150&height=150'
  },

  // Boba Cups
  {
    id: 'sc-boba-1',
    name: 'Mango Boba Cup',
    description: 'Servers One, A mango boba cup features our creamy soft serve with chewy mango boba pearls as a topping, offering a sweet and textured taste.',
    price: 360,
    category: 'Boba Cups',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/93734748.jpg?width=150&height=150'
  },
  {
    id: 'sc-boba-2',
    name: 'Lychee Boba Cup',
    description: 'Serves One, A Lychee Boba Cup is the combination of the flavors of lychee with the texture of boba and creamy soft serve.',
    price: 360,
    category: 'Boba Cups',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/93734780.jpg?width=150&height=150'
  },
  {
    id: 'sc-boba-3',
    name: 'Strawberry Boba Cup',
    description: 'Serves One, A Strawberry Boba Cup typically features a creamy soft serve with chewy tapioca pearls (boba), often with a strawberry popping boba for an added burst of flavor and texture.',
    price: 360,
    category: 'Boba Cups',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/93734786.jpg?width=150&height=150'
  },
  {
    id: 'sc-boba-4',
    name: 'Bluberry Boba Cup',
    description: 'Serves One, Blueberry boba cups typically contain small, chewy tapioca pearls, also known as boba With Preimum Soft Serve.',
    price: 360,
    category: 'Boba Cups',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/93734781.jpg?width=150&height=150',
    popular: true
  },

  // Tea & Coffee
  {
    id: 'sc-tc-1',
    name: 'Cardamom Tea',
    description: 'Serves One, Aromatic tea for your caffeine needs',
    price: 240,
    category: 'Tea & Coffee',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14172624.jpg?width=150&height=150'
  },

  // Blizzards
  {
    id: 'sc-bliz-1',
    name: 'Cookie & Cream Blizzard',
    description: 'Serves One, Our Super-rich dense combination of Oreo cookies chunks with Vanilla or Chocolate soft serve. Highly recommended ..!!',
    price: 630,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488499.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-2',
    name: 'Mint Cookie & Cream Blizzard',
    description: 'Serves One, Our Super-rich dense combination of Mint & Oreo cookies chunks with Vanilla or Chocolate soft serve. Highly recommended ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488500.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-3',
    name: 'Kit Kat Blizzard',
    description: 'Serves One, Our Super-rich dense combination of KitKat chunks with Vanilla or Chocolate soft serve. Highly recommended ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488502.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-4',
    name: 'Kit Kat Xtreme Blizzard',
    description: 'Serves One, Our Xtremely Loved, thick combination of chocolate brownie & KitKat chucks with creamy Vanilla or Chocolate soft serve. An indulgent pleasure..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488505.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-5',
    name: 'M&M\'S Blizzard',
    description: 'Serves One, Our Super-rich dense combination of M&Ms chunks with creamy Vanilla or Chocolate soft serve. Highly Addictive ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488504.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-6',
    name: 'Snickers Blizzard',
    description: 'Serves One, Our Super-rich dense combination of Snickers chunks with creamy Vanilla or Chocolate soft serve. Highly Addictive ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488503.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-7',
    name: 'Mint Chocolate Chip Blizzard',
    description: 'Serves One, Our Super-rich dense combination of Mint chocolate chip chunks with Vanilla or Chocolate soft serve. Highly recommended ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488501.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-8',
    name: 'Dairy Milk Blizzard',
    description: 'Serves One, Our irresistible thick combination of Dairy Milk chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488513.jpg?width=150&height=150',
    popular: true
  },
  {
    id: 'sc-bliz-9',
    name: 'Mango Cheesecake Blizzard',
    description: 'Serves One, Our irresistible thick combination of Mango Cheesecake chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488514.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-10',
    name: 'Blueberry Cheesecake Blizzard',
    description: 'Serves One, Our irresistible thick combination of Blueberry Cheesecake chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488515.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-11',
    name: 'Strawberry Cheesecake Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Strawberry Cheesecake chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488516.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-12',
    name: 'Lotus Cheesecake Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Lotus Cheesecake chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 760,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488517.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-13',
    name: 'Caramel Cheesecake Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Caramel Cheesecake chunks with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488518.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-14',
    name: 'Caramel Biscotti Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Caramel Biscotti with creamy Vanilla or Chocolate soft serve. A Dreamy Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488519.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-15',
    name: 'Toblerone Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Toblerone chunks with creamy Vanilla or Chocolate soft serve. A memorable Delight ..!!',
    price: 690,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488520.jpg?width=150&height=150'
  },
  {
    id: 'sc-bliz-16',
    name: 'Ferrero Rocher Blizzard',
    description: 'Serves One, Our mouth watering thick combination of Ferrero Rocher chunks with creamy Vanilla or Chocolate soft serve. A memorable Delight ..!!',
    price: 760,
    category: 'Blizzards',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488523.jpg?width=150&height=150'
  },

  // Sundae
  {
    id: 'sc-sun-1',
    name: 'Choco Fudge Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Choco Fudge Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488526.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-2',
    name: 'Strawberry Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Strawberry Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488527.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-3',
    name: 'Blueberry Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Blueberry Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488528.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-4',
    name: 'Caramel Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Caramel Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488529.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-5',
    name: 'Mango Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Mango Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488530.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-6',
    name: 'Vanilla Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Vanilla Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488533.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-7',
    name: 'Special Nutty Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Chocolate Sauce & Crushed Nuts topping with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488534.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-8',
    name: 'Lotus Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Lotus Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 620,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488537.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-9',
    name: 'Pistachio Sundae',
    description: 'Serves One, Our mouth watering thick combination of Pistachio Sauce with creamy Vanilla or Chocolate soft serve. A memorable Delight ..!!',
    price: 620,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/83840111.jpg?width=150&height=150'
  },
  {
    id: 'sc-sun-10',
    name: 'Hazelnut Sundae',
    description: 'Serves One, Our mouth watering combo of House-made Hazelnut Sauce with creamy Vanilla or Chocolate soft serve. A treat for the senses ..!!',
    price: 560,
    category: 'Sundae',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/nuqa/product/5e81f068-1ee7-4ef9-b51e-2c357b3a89c6.jpg?width=150&height=150'
  },

  // Loaded Sundae
  {
    id: 'sc-lsun-1',
    name: 'Cookie & Cream Fudge Sundae',
    description: 'Serves One, A culinary delight of House-made Fudge Sauce & Crushed Oreo topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488538.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-2',
    name: 'Strawberry Cornetto Sundae',
    description: 'Serves One, A culinary delight of House-made Strawberry Sauce & Crushed Waffle topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488539.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-3',
    name: 'Chocolate Cornetto Sundae',
    description: 'Serves One, A culinary delight of House-made Chocolate Sauce & Crushed Waffle topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488540.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-4',
    name: 'Brownie Explosion Sundae',
    description: 'Serves One, A culinary delight of House-made Chocolate Sauce & Brownie Chunks topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488541.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-5',
    name: 'Cookie Monster Sundae',
    description: 'Serves One, A culinary delight of House-made Chocolate Sauce & Crushed Cookie topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488542.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-6',
    name: 'Chunky M&M\'S Sundae',
    description: 'Serves One, A culinary delight of House-made Chocolate Sauce & M&Ms topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 620,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488543.jpg?width=150&height=150'
  },
  {
    id: 'sc-lsun-7',
    name: 'Super Sonic Super Fudge Sundae',
    description: 'Serves One, A culinary delight with layers House-made Choco Fudge Sauce, Brownie chunks & nuts topping with creamy Vanilla or Chocolate soft serve. An excitement to taste buds ..!!',
    price: 790,
    category: 'Loaded Sundae',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488569.jpg?width=150&height=150'
  },

  // Desserts
  {
    id: 'sc-des-1',
    name: 'Brownie With Vanilla Base',
    description: 'Serves One, Comes with soft and chewy brownie with rich & creamy soft serve of Vanilla or Chocolate.',
    price: 490,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488572.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-2',
    name: 'Super Fudge Brownie With Vanilla Base',
    description: 'Serves One, Our special lip-smacking pleasure with brownie, choco fudge sauce & chocolate chunks with Creamy Vanilla Or Chocolate Soft Serve. A Treat for senses ..!!',
    price: 570,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488574.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-3',
    name: 'Cookie with Vanilla Base',
    description: 'Serves One, Our special lip-smacking pleasure with brownie, choco fudge sauce & Home-made cookie with Creamy Vanilla Or Chocolate Soft Serve. A Treat for senses ..!!',
    price: 460,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488575.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-4',
    name: 'Double Sauce Brownie with Vanilla Base',
    description: 'Serves One, Our special lip-smacking pleasure with brownie & chocolate sauce with Creamy Vanilla Or Chocolate Soft Serve. A Treat for senses ..!!',
    price: 540,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14286226.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-5',
    name: 'Cheesecake Slice',
    description: 'Serves One, Rich and creamy, with a perfectly tangy finish. Enjoy a slice of heaven whenever you want ..!!',
    price: 540,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488577.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-6',
    name: 'Cheesecake with Topping',
    description: 'Serves One, Made with heart, cheesecake slice with topping of your choice. Enjoy a slice of heaven whenever you want ..!!',
    price: 620,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488578.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-7',
    name: 'Molten Lava Cake',
    description: 'Serves One, A decadent chocolate cake with a warm, gooey center filled with chocolate.',
    price: 440,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488580.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-8',
    name: 'Matilda Cake',
    description: 'Serves One, The best Matilda chocolate cake you will ever have rich moist and chocolatey with a silky and delectable chocolate',
    price: 560,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/82634760.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-9',
    name: 'Pistachio Kunafa Cake',
    description: 'Serves One, A Pistachio Kunafa Cake is a dessert that combines the crispy, syrupy goodness of kunafa (shredded pastry) with the rich, creamy flavor of pistachio',
    price: 640,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/88312034.jpg?width=150&height=150'
  },
  {
    id: 'sc-des-10',
    name: 'Loaded Pistachio Kunafa Cake',
    description: 'Serves One, A Loaded Pistachio Kunafa Cake is a dessert that combines the crispy, syrupy goodness of kunafa (shredded pastry) with the rich, creamy flavor of pistachio & Loaded with topping of Pistachio Sauce & Nuts.',
    price: 820,
    category: 'Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/91031508.jpg?width=150&height=150'
  },

  // Cup
  {
    id: 'sc-cup-1',
    name: 'Super Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base. Your perfect solution for sweet cravings ..!!',
    price: 240,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488581.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-2',
    name: 'Super Brownie Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Brownie. Your perfect solution for sweet cravings ..!!',
    price: 310,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488582.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-3',
    name: 'Super Cookie & Cream Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Oreo. Your perfect solution for sweet cravings ..!!',
    price: 310,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488583.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-4',
    name: 'Super Nutty Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Nuts. Your perfect solution for sweet cravings ..!!',
    price: 310,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488584.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-5',
    name: 'Super Dip Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Chocolate Base. Your perfect solution for sweet cravings ..!!',
    price: 330,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488585.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-6',
    name: 'Super Pista Badam Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Pistachio and Almonds. Your perfect solution for sweet cravings ..!!',
    price: 340,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488587.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-7',
    name: 'Super Cookie Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Cookies. Your perfect solution for sweet cravings ..!!',
    price: 310,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488588.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-8',
    name: 'Super Caramel Biscotti Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of Crushed Cookies & House-made Caramel sauce. Your perfect solution for sweet cravings ..!!',
    price: 330,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488589.jpg?width=150&height=150'
  },
  {
    id: 'sc-cup-9',
    name: 'Super Cornetto Cup',
    description: 'Serves One, Our Superstar Cup filled with soft serve of Vanilla Or Chocolate Base along with topping of waffle chunks. Your perfect solution for sweet cravings ..!!',
    price: 310,
    category: 'Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488590.jpg?width=150&height=150'
  },

  // Kids Cup
  {
    id: 'sc-kcup-1',
    name: 'Bunty Kids Cup',
    description: 'Serves One, Kids-sized served with soft serve of Chocolate or Vanilla along with topping of bunties. The PERFECT treat for your little ones.',
    price: 280,
    category: 'Kids Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488591.jpg?width=150&height=150'
  },
  {
    id: 'sc-kcup-2',
    name: 'Strawberry Top Kids Cup',
    description: 'Serves One, Kids-sized served with soft serve of Chocolate or Vanilla along with topping of House-made Strawberry sauce. The PERFECT treat for your little ones.',
    price: 320,
    category: 'Kids Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488592.jpg?width=150&height=150'
  },
  {
    id: 'sc-kcup-3',
    name: 'Chocolate Top Kids Cup',
    description: 'Serves One, Kids-sized served with soft serve of Chocolate or Vanilla along with topping of House-made Chocolate sauce. The PERFECT treat for your little ones.',
    price: 320,
    category: 'Kids Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488593.jpg?width=150&height=150'
  },
  {
    id: 'sc-kcup-4',
    name: 'Sprinkle Kids Cup',
    description: 'Serves One, Kids-sized served with soft serve of Chocolate or Vanilla along with topping of itty bitty candies sprinkles. The PERFECT treat for your little ones.',
    price: 280,
    category: 'Kids Cup',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488594.jpg?width=150&height=150'
  },

  // Cookie
  {
    id: 'sc-cook-1',
    name: 'Cookie',
    description: 'Serves 1',
    price: 320,
    category: 'Cookie',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14286201.jpg?width=150&height=150'
  },
  {
    id: 'sc-cook-2',
    name: 'Brownie',
    description: 'Serves One, Enjoy a chewy and fudgy brownie. Make a special occasion even more special',
    price: 340,
    category: 'Cookie',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14286232.jpg?width=150&height=150'
  },

  // Shakes
  {
    id: 'sc-shak-1',
    name: 'Vanilla Shake',
    description: 'Serves One, A smooth & luxurious blend of milk and soft serve Vanilla. Heavenly refreshing & Crave-worthy. ',
    price: 660,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488597.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-2',
    name: 'Chocolate Shake',
    description: 'Serves One, A smooth & luxurious blend of milk and Chocolate soft serve. Heavenly refreshing & Crave-worthy. ',
    price: 660,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488598.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-3',
    name: 'Cookie & Cream Shake',
    description: 'Serves One, A smooth & luxurious blend of milk, Vanilla or Chocolate soft serve & Oreo. Heavenly refreshing & Crave-worthy. ',
    price: 660,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488600.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-4',
    name: 'Chocolate Cookie & Cream Shake',
    description: 'Serves One, A smooth & luxurious blend of milk, Vanilla soft serve, Oreo & Home-made chocolate sauce. Heavenly refreshing & Crave-worthy. ',
    price: 660,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488601.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-5',
    name: 'Mint Cookie & Cream Shake',
    description: 'Serves One, A smooth & luxurious blend of milk, Vanilla soft serve, Oreo & Mint. Heavenly refreshing & Crave-worthy. ',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488602.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-6',
    name: 'Mint Shake',
    description: 'Serves One, A smooth & luxurious blend of milk, Vanilla soft serve & fresh Mint. Heavenly refreshing & Crave-worthy. ',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488603.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-7',
    name: 'Mint Choco Chip Shake',
    description: 'Serves One, A smooth & luxurious blend of milk, Vanilla soft serve, fresh Mint & Choco chips. Heavenly refreshing & Crave-worthy. ',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488604.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-8',
    name: 'Caramel Cheesecake Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with Caramel cheesecake chunks. This drink will Hook with your Taste buds ..!!',
    price: 720,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488608.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-9',
    name: 'Strawberry Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Home-made Strawberry sauce. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488609.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-10',
    name: 'Strawberry Cheesecake Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Strawberry cheesecake chunks. This drink will Hook with your Taste buds ..!!',
    price: 720,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488610.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-11',
    name: 'Blueberry Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Home-made Blueberry sauce. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488614.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-12',
    name: 'Blueberry Cheesecake Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Blueberry cheesecake. This drink will Hook with your Taste buds ..!!',
    price: 720,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488615.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-13',
    name: 'Mocha Fudge Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve, Chocolate & Coffee. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488616.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-14',
    name: 'Chocolate Xtreme Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve, chocolate & brownie. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488617.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-15',
    name: 'Java Break Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Choco chips. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488618.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-16',
    name: 'Lotus Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with House-made Lotus sauce. This drink will Hook with your Taste buds ..!!',
    price: 760,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488619.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-17',
    name: 'Lotus Cheesecake Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with Lotus cheesecake chunks. This drink will Hook with your Taste buds ..!!',
    price: 760,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488620.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-18',
    name: 'Caramel Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve & Home-made Caramel sauce. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/14172609.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-19',
    name: 'Caramel Biscotti Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with Caramel Biscotti. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/38488622.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-20',
    name: 'Hazelnut Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with House-made Hazelnut sauce. This drink will Hook with your Taste buds ..!!',
    price: 690,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/nuqa/product/ec227ce4-19ee-43b7-b9cd-5d739c91d2a1.jpg?width=150&height=150'
  },
  {
    id: 'sc-shak-21',
    name: 'Pistachio Shake',
    description: 'Serves One, A thick & rich blend of milk, Vanilla soft serve with House-made Pistachio sauce. This drink will Hook with your Taste buds ..!!',
    price: 760,
    category: 'Shakes',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/88581692.jpg?width=150&height=150'
  }
];

export const SWEET_CREME_RESTAURANT: Restaurant = {
  id: 'sc',
  name: 'Sweet Creme',
  slug: 'sweet-creme',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/nuqa-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-pk/LH/nuqa-listing.jpg',
  rating: 4.8,
  reviewCount: '1000+',
  deliveryTime: '20-35 min',
  priceRange: '$$',
  cuisines: ['Desserts', 'Beverages', 'Ice Cream'],
  deliveryFee: 0,
  originalDeliveryFee: 99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  address: 'Islamabad',
  city: 'Islamabad',
  menu: SWEET_CREME_MENU
};
