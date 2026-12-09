import { Restaurant, MenuItem } from '../types';

export const STARBUCKS_MENU: MenuItem[] = [
  // Bundles & Combos
  {
    id: 'sb-bund-1',
    name: 'Hot Latte + Croissant Bun with Chicken Loaf, Egg & Cheese',
    description: 'Hot Latte paired with buttery croissant filled with chicken loaf, egg and sliced cheese.',
    price: 28.87,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/0b96ce9c918c570e12df586ea8c0fe05.jpg?width=300',
    popular: true,
    category: 'Bundles & Combos'
  },
  {
    id: 'sb-bund-2',
    name: 'Hot Caramel Macchiato + Curry Puff with Potato & Egg',
    description: 'Hot Caramel Macchiato with flaky Malaysian curry puff filled with fragrant curry potato and egg.',
    price: 25.60,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/51ed2556c21e8c0431469ed16832e13a.jpg?width=300',
    popular: true,
    category: 'Bundles & Combos'
  },
  {
    id: 'sb-bund-3',
    name: 'Hot Chocolate + Jumbo Croissant',
    description: 'Rich hot chocolate with buttery & flaky baked croissant.',
    price: 24.48,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/fe10be46dda132b39314740db4cf71f4.jpg?width=300',
    popular: true,
    category: 'Bundles & Combos'
  },
  {
    id: 'sb-bund-4',
    name: 'Java Chip Frappuccino + Donut',
    description: 'Bittersweet mocha sauce, java chips, coffee and milk blended with ice, paired with signature fluffy sugar donut.',
    price: 26.19,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/5cda13be738443d831b4a72a6fdb58b1.jpg?width=300',
    popular: true,
    category: 'Bundles & Combos'
  },

  // Seasonal & Holiday Specials
  {
    id: 'sb-seas-1',
    name: 'Toffee Nut Crunch Latte',
    description: 'Shots of rich espresso join the heartwarming flavors of buttery Toffee Nut and subtle notes of toasted nuts in the Toffee Nut Crunch Latte.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/18bdfd097c23ec7f1df8d4f824f75e19.jpg?width=300',
    popular: true,
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-2',
    name: 'Iced Toffee Nut Crunch Latte',
    description: 'Shots of rich espresso join the heartwarming flavors of buttery Toffee Nut and subtle notes of toasted nuts over ice.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/218e7bc1432c9ace29245b8dac3409f3.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-3',
    name: 'Toffee Nut Crunch Frappuccino®',
    description: 'A blend of Toffee Nut flavored syrup, Frappuccino Roast milk and ice. Finished with whipped cream and Toffee Nut Crunch topping.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/cf242e1501761acad41d6dac632b9ddd.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-4',
    name: 'Toffee Nut Crunch Cream Frappuccino®',
    description: 'A blend of Toffee Nut flavored syrup, milk and ice. Finished with whipped cream and Toffee Nut Crunch topping.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/63e6d70e23c518641e97d1dc57f8e3a0.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-5',
    name: 'Toffee Nut Crunch Cold Brew',
    description: 'Starbucks Signature Cold Brew, with a Toffee Nut flavored foam and crunchy Toffee Nut topping.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/ce534aaa53d9e01c08f4dbd08893544a.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-6',
    name: 'Peppermint Mocha Latte',
    description: 'A chocolatey coffee beverage highlighted with peppermint notes. Topped off with whipped cream, Chocolate drizzle and Candy Cane sprinkles.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/66964c68b5e167ab0ff565c6a2ade8b8.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-7',
    name: 'Iced Peppermint Mocha Latte',
    description: 'Our all-star festive Peppermint Mocha served over ice.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/da2f77e7420ba23e5ceab5e20a0f1170.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-8',
    name: 'Peppermint Mocha Frappuccino®',
    description: 'Frappuccino Roast coffee blended with milk, Mocha sauce, Peppermint flavored syrup and ice.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/eafc5ae3b3fb24c57bf1c31dfeb6e782.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-9',
    name: 'Peppermint Mocha Cream Frappuccino®',
    description: 'Mocha sauce blended with Peppermint flavored syrup, milk and ice without coffee.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/e28bc75f94582922701e196945fc4b7d.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-10',
    name: 'Melted Mochi Mallow Latte',
    description: 'Hot caramel latte with marshmallow flavored sauce at the bottom. Topped with marshmallow foam, mini marshmallow and chocolate powder.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/9960a733c497f467173d321b839908e3.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-11',
    name: 'Iced Melted Mochi Mallow Latte',
    description: 'Iced caramel latte with marshmallow flavored sauce at the bottom.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/c8e90efbf110b931c231c29c95e107c4.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-12',
    name: 'Melted Mochi Mallow Frappuccino® Blended Beverage',
    description: 'Caramel Frappuccino with marshmallow flavored sauce at the bottom.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/78348aae9dddf9e0052f2ca143b7983f.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-13',
    name: 'Melted Mochi Mallow Cream Frappuccino® Blended Beverage',
    description: 'Caramel cream Frappuccino with marshmallow flavored sauce.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/5cff532116597467f4e7d0a9b1da1b8b.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-14',
    name: 'Melted Mochi Mallow Matcha Latte',
    description: 'Matcha latte with marshmallow flavored sauce at the bottom.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/075382a6440e93b742f5303d7edd7b5c.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-15',
    name: 'Ice Melted Mochi Mallow Matcha Latte',
    description: 'Iced matcha latte with marshmallow flavored sauce at the bottom.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/5f0c573b53afeefd54a12ac171a9aaf5.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },
  {
    id: 'sb-seas-16',
    name: 'Melted Mochi Mallow Matcha Frappuccino® Blended Beverage',
    description: 'Matcha Frappuccino with marshmallow flavored sauce at the bottom.',
    price: 17.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/be4b5f8f3fdced5046dd1f6562823374.jpg?width=300',
    category: 'Seasonal & Holiday Specials'
  },

  // Handcrafted Coffee
  {
    id: 'sb-cof-1',
    name: 'Cold Brew',
    description: 'Handcrafted in small batches daily, slow-steeped in cool water for 20 hours for a smooth flavor.',
    price: 14.31,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/5e41d36c8843a19abdd791353ef2f856.webp?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-2',
    name: 'Vanilla Sweet Cream Cold Brew',
    description: 'Accented with vanilla and topped with house-made vanilla sweet cream.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/8d0d7365dffe4e54f899b18fede9636d.jpg?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-3',
    name: 'Caffé Latte',
    description: 'Rich, full-bodied espresso in steamed milk, lightly topped with foam.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/0932de3e8f8dd60bb84f49e9e0f0ff05.webp?width=300',
    popular: true,
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-4',
    name: 'Iced Caffé Latte',
    description: 'Rich, full-bodied espresso over fresh milk and ice.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/5f26098afd8ad5a754faf1faf6540aed.webp?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-5',
    name: 'Caramel Macchiato Espresso',
    description: 'Steamed milk and sweet vanilla syrup topped with rich espresso and caramel drizzle.',
    price: 18.02,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/8fcbbc07232c189a3097898407ac09c8.jpeg?width=300',
    popular: true,
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-6',
    name: 'Iced Caramel Macchiato Espresso',
    description: 'Milk and sweet vanilla syrup over ice topped with rich espresso and caramel drizzle.',
    price: 18.02,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/6e9bf683b040e33ad2442bed9e96dd7a.webp?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-7',
    name: 'Caffé Mocha',
    description: 'Our rich, full-bodied espresso combined with bittersweet mocha sauce and steamed milk.',
    price: 17.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/1f8d7a8ea67469f056d1f4ec8063a295.jpeg?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-8',
    name: 'Iced Caffé Mocha',
    description: 'Espresso combined with bittersweet mocha sauce and milk over ice.',
    price: 17.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/492a890915b1571707c980dfda03c1c7.webp?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-9',
    name: 'Doubleshot® Iced Shaken Espresso (7oz)',
    description: 'Two fresh shots of espresso, hand shaken with classic syrup, ice and sweetened whipped cream.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/6cfab86c0a2b02c8117ccca73c528875.webp?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-10',
    name: 'Caffé Americano',
    description: 'Espresso shot combines with hot water.',
    price: 10.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/d45fee2db9f122666429ca9f9fdd2110.jpg?width=300',
    category: 'Handcrafted Coffee'
  },
  {
    id: 'sb-cof-11',
    name: 'Iced Caffé Americano',
    description: 'Espresso shot combines with cold water over ice.',
    price: 10.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/408a34b37912ccc85f4314709e0055de.webp?width=300',
    category: 'Handcrafted Coffee'
  },

  // Frappuccino®
  {
    id: 'sb-frap-1',
    name: 'Dark Mocha Frappuccino®',
    description: 'Coffee, pure dark cocoa, java chips, milk and ice.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/ceff9714ec7a9e99bf45ee39311eabe1.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-2',
    name: 'Java Chip Frappuccino®',
    description: 'The blend of bittersweet mocha sauce, java chips, coffee and milk that brings you endless java joy.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/93f15b141300bdda71f394de20c6774f.webp?width=300',
    popular: true,
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-3',
    name: 'Chocolate Cream Chip Frappuccino®',
    description: 'Bittersweet chocolate sauce, java chips, milk and ice. No whipped cream.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/ff37d1a3bfaf4cd319c69da7a05a2e75.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-4',
    name: 'Green Tea Cream Frappuccino®',
    description: 'The blend of sweetened green tea, milk and ice.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/bdf6af83160f6195390ab3e3dcca427f.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-5',
    name: 'Mocha Frappuccino®',
    description: 'Coffee, bittersweet chocolate sauce and milk all come together.',
    price: 17.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/3d9b6af6cf1b00058d87ed63fcbefb8a.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-6',
    name: 'Caramel Frappuccino®',
    description: 'Caramel syrup meets coffee, milk and ice.',
    price: 17.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/be3442308de30cfd49b81e0d858eb612.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-7',
    name: 'Caramel Cream Frappuccino®',
    description: 'Caramel syrup meets milk and ice (no coffee).',
    price: 16.43,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/e0c701b496962ce1b08239073e08234c.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-8',
    name: 'Vanilla Cream Frappuccino',
    description: 'This rich and creamy blend of vanilla bean, milk and ice.',
    price: 16.43,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/505a48fb421cf86115bcac81de044e29.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-9',
    name: 'Espresso Frappuccino®',
    description: 'A shot of rich espresso combine with milk and ice.',
    price: 17.49,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/610f108745954c8b9d544977ae8d706d.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-10',
    name: 'Caramel Macchiato Frappuccino®',
    description: 'Smooth milk meets ice and sweet Vanilla syrup, topped with caramel drizzle and espresso.',
    price: 20.67,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/d56317219d39731a5b003af9f9cca52a.webp?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-11',
    name: 'Caramel Cookies Cream Frappuccino Blended Beverage',
    description: 'A rich and creamy blend of caramel syrup, Frappuccino chips, milk and ice. Layered with KitKat crumble topping.',
    price: 16.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/3410a225b6ac3fccc6cddfc1e090173a.jpg?width=300',
    category: 'Frappuccino®'
  },
  {
    id: 'sb-frap-12',
    name: 'Matcha Cream Frappuccino',
    description: 'Sweetened matcha green tea blended with milk and ice.',
    price: 20.67,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/8c93bda981d5fa4f157ef24792b101d4.png?width=300',
    category: 'Frappuccino®'
  },

  // Tea & Other Beverages
  {
    id: 'sb-tea-1',
    name: 'Chocolate',
    description: 'Steamed milk combined with Mocha sauce and topped with whipped cream and Mocha drizzle.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/eeb8c2cc7c6944b3f9dcb14cf1e3285a.jpeg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-2',
    name: 'Iced Chocolate',
    description: 'Milk combined with Mocha sauce and topped with whipped cream and Mocha drizzle.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/7950782443a06e08e2c7b4892041fd88.jpeg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-3',
    name: 'Green Tea Latte',
    description: 'Invigorating green tea and steamed milk.',
    price: 18.02,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/3e902ee320b8169d245899ee1658ee0f.jpg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-4',
    name: 'Iced Green Tea Latte',
    description: 'Invigorating green tea and milk over ice.',
    price: 18.02,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/8c019484b2bba0e720bb26bdd626f783.webp?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-5',
    name: 'Iced Shaken Lemon Zen Tea',
    description: 'Refreshing tea and sweet lemonade, shaken with ice.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/1e0a7bbd39be25d25ff3e85ed3c301b1.webp?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-6',
    name: 'Matcha Latte',
    description: 'The full flavor of smooth and creamy matcha served with steamed milk.',
    price: 19.08,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/c403e5292905f6042469f87b31e7ac9d.png?width=300',
    popular: true,
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-7',
    name: 'Iced Matcha Latte',
    description: 'The full flavor of smooth and creamy matcha with milk over ice.',
    price: 19.08,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/345c825741a59beb8fbf0be9f49c8fea.png?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-8',
    name: 'Freshly Brewed Tea',
    description: 'Selected from the earth finest ingredients and botanicals, handcrafted.',
    price: 14.31,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/82e21da638ae7fc9708ca627bc83180d.webp?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-9',
    name: 'Iced Matcha Oolong Tea',
    description: 'A refreshing blend of fragrant oolong tea topped with a smooth and creamy matcha cold foam.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/da8a3d35ace6a057309f743e83c4358f.jpg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-10',
    name: 'Iced Matcha Oolong Tea Latte',
    description: 'A smooth and creamy combination of oolong tea and milk, topped with matcha cold foam.',
    price: 15.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/7262fd363f260183788e63854de480fe.jpg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-11',
    name: 'Caramel Chocolate',
    description: 'A traditional hot chocolate beverage made with rich chocolate sauce, caramel and steamed milk.',
    price: 16.96,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/4d984c5cf908ce71d456a49efaa87081.webp?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-12',
    name: 'Iced Caramel Chocolate',
    description: 'Rich chocolate sauce, caramel and milk over ice.',
    price: 16.96,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/e96f6a626db1d3e83abe0bbc9c1aa6d6.webp?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-13',
    name: 'Iced Pink Drink with Strawberry Açaí Starbucks Refreshers ™',
    description: 'Creamy light coconut milk and real fruit juice of sweet strawberry and acai.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/461de1fd6891e56ba850ab4bd82795d5.jpg?width=300',
    category: 'Tea & Other Beverages'
  },
  {
    id: 'sb-tea-14',
    name: 'Iced Strawberry Acai with Lemonade Starbucks Refreshers ™',
    description: 'Real fruit juice and flavors of sweet strawberry and acai with lemonade.',
    price: 19.61,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/87b456d9871fec59c31e123c60b4b253.jpg?width=300',
    category: 'Tea & Other Beverages'
  },

  // Food & Bakery
  {
    id: 'sb-fd-1',
    name: 'Red Velvet Muffin',
    description: 'Soft red velvet muffin topped with a luscious cream cheese swirl.',
    price: 11.58,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/f5a66aa91905734363bda1b6f78399f9.jpg?width=300',
    popular: true,
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-2',
    name: 'Share Share - Donut',
    description: 'Fluffy Square Sugar Donut, perfectly paired with rich caramel and luscious chocolate sauces.',
    price: 16.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/52e037b36a2dc8ac1c13a5eeddbf0d10.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-3',
    name: 'Share Share - Muffins',
    description: 'Banana Chocolate Chip, Skinny Blueberry, or Chocolate Lava Muffin assortment.',
    price: 30.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/d265c29bb117bd5e1079027161f94cd1.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-4',
    name: 'Braised Beef Sandwich Deli Style',
    description: 'Juicy braised beef brisket with melted cheese, sautéed mushrooms covered in savory brown sauce.',
    price: 18.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/6189c63e210266ce6d3e1f229b972956.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-5',
    name: 'BBQ Chicken Sandwich Deli Style',
    description: 'A hearty sandwich with juicy chicken, charred zucchini, melted cheese, and tangy barbecue sauce.',
    price: 18.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/cc19f5a40a440af8b7991e06dd06ab0d.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-6',
    name: 'Mushroom Melt Sandwich Deli Style',
    description: 'A savory blend of oyster, shiitake, and button mushrooms with caramelized onions and melted cheese.',
    price: 18.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/e5550e3de64bac6b698870fe36b16e6d.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-7',
    name: 'Baked Chicken Teriyaki Sandwich',
    description: 'Soft challah bread slathered with juicy teriyaki chicken strips and shredded cheese.',
    price: 14.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/b1cf182cff95f6b062eb9288292c63d1.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-8',
    name: 'Chicken Patty & Spinach Sandwich',
    description: 'Breakfast roll with creamy spinach & juicy baked chicken patty.',
    price: 12.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/925a506f5a168ea5c983b9e88d61943b.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-9',
    name: 'Croissant Bun with Chicken Loaf, Egg & Cheese',
    description: 'Buttery croissant filled with chicken loaf, egg and sliced cheese.',
    price: 12.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/65f0b314b9f6537a395f45f32ac1a8c7.jpg?width=300',
    popular: true,
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-10',
    name: 'Wholemeal Tuna Finger Sandwich',
    description: 'A hearty, healthy sandwich with tuna and thinly sliced fresh cucumber.',
    price: 8.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/9f3dbcf2dddda31d7640261c250a35b7.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-11',
    name: 'Banana Chocolate Muffin',
    description: 'A perfect combination of chocolate chips and banana in one muffin.',
    price: 10.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/a15b43d9d0b54d7ba69159ed2b99ee51.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-12',
    name: 'Skinny Blueberry Muffin',
    description: 'Full of wholemeal goodness, made with whole blueberries and topped with strudel crumble.',
    price: 10.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/261a74f7f720de69de6d8576d4a0b586.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-13',
    name: 'Jumbo Croissant',
    description: 'Buttery & flaky baked croissant.',
    price: 8.58,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/a0cb2fbb70a55f3fbda6d802af6fca57.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-14',
    name: 'Signature Red Velvet Cake',
    description: 'Irresistibly moist and layered to perfection.',
    price: 18.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/de809dbb2ab8be9a8d60c986a8ad99d3.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-15',
    name: 'Chocolate Lava Muffin',
    description: 'Sinful chocolate chip muffin with a decadent chocolate lava filling.',
    price: 10.98,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/11260d5e9ec9e6e23d3061c49ec12a5b.png?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-16',
    name: 'Duo Donut',
    description: 'Our Signature fluffy sugar donut now in square shape.',
    price: 9.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/55fe5e04cadd5bffa0d97d0ffc97bce7.png?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-17',
    name: 'Kaya Butter Bun',
    description: 'A soft, fluffy bun filled with fragrant coconut kaya and creamy butter.',
    price: 9.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/a20a73d49306c0774dbd9cc4f0525ed7.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-18',
    name: 'Chocolate Croissant',
    description: 'Buttery, flaky croissant filled with milk chocolate cream.',
    price: 12.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/f346c07442eb8689d564417b1ca97216.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-19',
    name: 'Donut²',
    description: 'Our signature fluffy sugar donut is now square.',
    price: 6.58,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/d5a1519a0c16f56d2adc7ffc06732b14.jpg?width=300',
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-20',
    name: 'Curry Puff with Potato & Egg',
    description: 'Flaky pastry filled with fragrant curry potato and egg.',
    price: 7.58,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/ca9d026b8ec206001e6e6c80efe28c76.jpg?width=300',
    popular: true,
    category: 'Food & Bakery'
  },
  {
    id: 'sb-fd-21',
    name: 'Thai Basil Chicken Danish',
    description: 'Stir-fried minced chicken with basil leaves, nestled in a rich buttery danish.',
    price: 9.97,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/starbucks_my/d52150e9737628c5896af3130d68d96a.jpg?width=300',
    category: 'Food & Bakery'
  }
];

export const STARBUCKS_RESTAURANT: Restaurant = {
  id: 'starbucks-my',
  name: 'Starbucks',
  slug: 'starbucks-kuala-lumpur',
  image: 'https://foodpanda.dhmedia.io/image/fd-ph/LH/jnrj-listing.jpg?width=400&height=225',
  logo: 'https://thumb.wikimedia.org/wikipedia/sco/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/3840px-Starbucks_Corporation_Logo_2011.svg.png',
  rating: 4.8,
  reviewCount: '15000+',
  deliveryTime: '15-25 min',
  priceRange: '$$$',
  cuisines: ['Coffee', 'Bakery', 'Beverages', 'Fast Food'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: STARBUCKS_MENU
};
