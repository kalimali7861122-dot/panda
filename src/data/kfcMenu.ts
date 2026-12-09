import { Restaurant, MenuItem } from '../types';

const KFC_MY_IMG_BASE = 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/qsr_kfc_my';

export const KFC_MENU: MenuItem[] = [
  // Limited Time Only
  {
    id: 'kfc-lto-1',
    name: '6-pc Holiday Bucket',
    description: '6-pc Chicken (OR/HS), 1 Colourful Cheezy Cheese, 1 Whipped Potato (14oz), choice of 2 drinks',
    price: 52.99,
    image: `${KFC_MY_IMG_BASE}/b99be559e8db78125be9bc9e5231b821.png?width=300`,
    popular: true,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-2',
    name: '10-pc Holiday Bucket',
    description: '10-pc Chicken (OR/HS), 2 Colourful Cheezy Cheese, 1 Whipped Potato (14oz), 1 Bottle Drink 1.5L',
    price: 83.99,
    image: `${KFC_MY_IMG_BASE}/8a15379062fe77903f9f919c61bcd47b.png?width=300`,
    popular: true,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-3',
    name: 'The One Box Combo A',
    description: '1-pc Chicken (OR/HS), 1 Zinger Classic, 1 Cheezy Popcorn Bowl (12oz), 1 Coleslaw (4oz), Choice of 1 Drink',
    price: 27.49,
    image: `${KFC_MY_IMG_BASE}/a5f932bb169b1f792deb9e33b4249640.jpg?width=300`,
    popular: true,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-4',
    name: 'The One Box Combo B',
    description: '1-pc Chicken (OR/HS), 1 Zinger Classic, 1 Cheezy Wedges (M), 1 Coleslaw (4oz), Choice of 1 Drink',
    price: 22.99,
    image: `${KFC_MY_IMG_BASE}/f77c57dddcacfab488a65a2ae1639b33.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-5',
    name: 'Berry Fizz (12oz)',
    description: '1 Berry Fizz (12oz)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/f40400485defbf0cce7a6210a0aa61e5.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-6',
    name: 'Colourful Cheezy Cheese',
    description: '1 Colourful Cheezy Cheese',
    price: 8.99,
    image: `${KFC_MY_IMG_BASE}/c558ec83d61800a8c67d3abf6cba8345.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-7',
    name: '6-pc Alpha Fries',
    description: '6-pc Alpha Fries',
    price: 4.99,
    image: `${KFC_MY_IMG_BASE}/69c5efea70188dd854f360c5e2a123a0.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-8',
    name: '2-pc Chocolate Pie',
    description: '2-pc Chocolate Pie',
    price: 8.99,
    image: `${KFC_MY_IMG_BASE}/69440ab27d71d134c3bebd4354f5678b.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-9',
    name: 'Cheezy Wedges Combo',
    description: '1 Cheezy Wedges (L), 1 Mister Potato Cheezy Wedges Chips',
    price: 12.49,
    image: `${KFC_MY_IMG_BASE}/64f616d40768ff37b1a4968de690d0d9.jpeg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-10',
    name: 'Loaded Crunch Fries',
    description: '1 Loaded Crunch Fries',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/16a7e5ca5083419baea2ed189e3c70c2.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-11',
    name: 'Mister Potato Ayam Pedas Berapi Chips',
    description: '1 Mister Potato Ayam Pedas Berapi Chips',
    price: 6.49,
    image: `${KFC_MY_IMG_BASE}/5508da353780bfac12aa5aa923d8e254.jpg?width=300`,
    spicy: true,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-12',
    name: 'Mister Potato Cheezy Wedges Chips',
    description: '1 Mister Potato Cheezy Wedges Chips',
    price: 6.49,
    image: `${KFC_MY_IMG_BASE}/1da7a6531751f6bd6897c37f1892fe7e.jpeg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-13',
    name: 'KFC x Coca Cola Bamboo Cup',
    description: '1 KFC x Coca Cola Bamboo Cup',
    price: 17.90,
    image: `${KFC_MY_IMG_BASE}/2fe7ce10c17876519e5ad839bc31e54c.jpg?width=300`,
    category: 'Limited Time Only'
  },
  {
    id: 'kfc-lto-14',
    name: 'Seoul Spicy Sauce',
    description: '1 Seoul Spicy Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/154a1e9adc3a83fa3e707b2961552fec.jpg?width=300`,
    spicy: true,
    category: 'Sauces'
  },

  // KFC x Mofusand
  {
    id: 'kfc-mofu-1',
    name: 'KFC x Mofusand 8 Inch Plush',
    description: '1 KFC x Mofusand 8 Inch Plush',
    price: 89.90,
    image: `${KFC_MY_IMG_BASE}/b88437a3aaa6645ab0616c2a32e017dd.gif?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-2',
    name: 'KFC x Mofusand Drumstick Plush Charm',
    description: '1 KFC x Mofusand Drumstick Plush Charm',
    price: 59.90,
    image: `${KFC_MY_IMG_BASE}/95f6099441df72384cd36631ecc5506f.gif?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-3',
    name: 'KFC x Mofusand Bucket Plush Charm',
    description: '1 KFC x Mofusand Bucket Plush Charm',
    price: 59.90,
    image: `${KFC_MY_IMG_BASE}/953e94bbeeb31ae2bf798c9b36219da1.gif?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-4',
    name: 'KFC x Mofusand Egg Tart Plush Charm',
    description: '1 KFC x Mofusand Egg Tart Plush Charm',
    price: 59.90,
    image: `${KFC_MY_IMG_BASE}/0ebe48193b9b454026bd0a213e26f167.gif?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-5',
    name: 'KFC x Mofusand Bucket Tote Bag',
    description: '1 KFC x Mofusand Bucket Tote Bag',
    price: 29.90,
    image: `${KFC_MY_IMG_BASE}/90abb7855cd7031da05e9e7cad706d65.jpeg?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-6',
    name: 'KFC x Mofusand Drumstick Tote Bag',
    description: '1 KFC x Mofusand Drumstick Tote Bag',
    price: 29.90,
    image: `${KFC_MY_IMG_BASE}/ffe21ad99c31083f1ba58fdd33bb8e55.jpeg?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-7',
    name: 'KFC x Mofusand Zinger Tote Bag',
    description: '1 KFC x Mofusand Zinger Tote Bag',
    price: 29.90,
    image: `${KFC_MY_IMG_BASE}/832c3ac651501ef6b14fa852baaa13ef.jpeg?width=300`,
    category: 'KFC x Mofusand'
  },
  {
    id: 'kfc-mofu-8',
    name: 'KFC x Mofusand Cheezy Wedges Tote Bag',
    description: '1 KFC x Mofusand Cheezy Wedges Tote Bag',
    price: 29.90,
    image: `${KFC_MY_IMG_BASE}/ea0ba7f7b1b5b1b6b183bb18d80839de.jpeg?width=300`,
    category: 'KFC x Mofusand'
  },

  // Jimat Padu
  {
    id: 'kfc-jp-1',
    name: 'Nasi Acar Sambal Padu',
    description: '1 Nasi Acar Sambal Padu',
    price: 9.99,
    image: `${KFC_MY_IMG_BASE}/0e6b3cb15bc7d6d6d3432c100b345cec.jpeg?width=300`,
    spicy: true,
    category: 'Jimat Padu'
  },
  {
    id: 'kfc-jp-2',
    name: 'Nasi Acar Sambal Padu Combo',
    description: '1 Nasi Acar Sambal Padu, Choice of 1 Drink',
    price: 10.99,
    image: `${KFC_MY_IMG_BASE}/1f7b2d639c177f82e520863e20e29c41.jpeg?width=300`,
    spicy: true,
    category: 'Jimat Padu'
  },
  {
    id: 'kfc-jp-3',
    name: 'Nasi Original Recipe Padu',
    description: '1 Nasi Original Recipe Padu',
    price: 8.99,
    image: `${KFC_MY_IMG_BASE}/202efeb7160f2e77d2943dd6d4b63b57.jpg?width=300`,
    popular: true,
    category: 'Jimat Padu'
  },
  {
    id: 'kfc-jp-4',
    name: 'Nasi Original Recipe Padu Combo',
    description: '1 Nasi Original Recipe Padu, Choice of 1 Drink',
    price: 9.99,
    image: `${KFC_MY_IMG_BASE}/7dfbf318e0e0622c2851de23133ce1a9.jpg?width=300`,
    category: 'Jimat Padu'
  },
  {
    id: 'kfc-jp-5',
    name: 'Crispy Fillet Burger',
    description: '1 Crispy Fillet Burger',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/9d7e6b32e06e448dad760a4ec9ce0180.jpeg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-jp-6',
    name: 'Crispy Fillet Burger Combo',
    description: '1 Crispy Fillet Burger, 1 Choice of Drinks (M)',
    price: 13.99,
    image: `${KFC_MY_IMG_BASE}/c98886e9044b06f1dcce276500f02d36.jpeg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-jp-7',
    name: 'Crispy Fillet Burger Blackpepper Mushroom',
    description: '1 Crispy Fillet Burger Blackpepper Mushroom',
    price: 11.49,
    image: `${KFC_MY_IMG_BASE}/fa084ed66686db0dfcc381be25064ebe.jpg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-jp-8',
    name: 'Crispy Fillet Burger Blackpepper Mushroom Combo',
    description: '1 Crispy Fillet Burger Blackpepper Mushroom, Choice of 1 Drink',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/da21bed80d3f6f5f8f40ac2fb6ccabb3.jpg?width=300`,
    category: 'Burgers & Twister'
  },

  // Egg Tarts & Pies
  {
    id: 'kfc-et-1',
    name: '6-pc Portuguese Egg Tart',
    description: '6-pc Portuguese Egg Tart',
    price: 19.99,
    image: `${KFC_MY_IMG_BASE}/4423ae2c02804cdc14daaf040f58f839.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-2',
    name: '3-pc Portuguese Egg Tart',
    description: '3-pc Portuguese Egg Tart',
    price: 10.99,
    image: `${KFC_MY_IMG_BASE}/3a6d878a9aaafbb7355b7b78e0910b6b.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-3',
    name: '2-pc Portuguese Egg Tart',
    description: '2-pc Portuguese Egg Tart',
    price: 7.99,
    image: `${KFC_MY_IMG_BASE}/5cc9dc77c7931339fcabaac13a748846.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-4',
    name: '2-pc Portuguese Egg Tart Combo',
    description: '2-pc Portuguese Egg Tart, choice of 1 drink',
    price: 8.99,
    image: `${KFC_MY_IMG_BASE}/c95532123c242621da6f468998e39f2d.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-5',
    name: '5-pc Cempedak Pie Gift Box',
    description: '5-pc Cempedak Pie',
    price: 36.45,
    image: `${KFC_MY_IMG_BASE}/bd7da98dc69a825f35640f0f238e49e7.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-6',
    name: '2-pc Choco Mochi',
    description: '2-pc Choco Mochi',
    price: 7.99,
    image: `${KFC_MY_IMG_BASE}/9a9ae2fed10b06fc75f7c1b310b986dd.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },
  {
    id: 'kfc-et-7',
    name: 'Cempedak Pie',
    description: '1 Cempedak Pie',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/5140362f993636dae8710c5d9f334fd1.jpeg?width=300`,
    category: 'Desserts & Egg Tarts'
  },

  // Family Buckets
  {
    id: 'kfc-fb-3',
    name: '5-pc Combo',
    description: '5-pc Chicken (OR/HS), 1 Whipped Potato (14oz), 1 Coleslaw (14oz), choice of 2 drinks',
    price: 45.99,
    image: `${KFC_MY_IMG_BASE}/7e5cafc1254625813498eefd3b587281.jpeg?width=300`,
    category: 'Family Buckets'
  },
  {
    id: 'kfc-fb-4',
    name: '9-pc Combo',
    description: '9-pc Chicken (OR/HS), 1 Whipped Potato (14oz), 1 Coleslaw (14oz), 1 Bottle Drink 1.5L',
    price: 70.49,
    image: `${KFC_MY_IMG_BASE}/adf2f6dee269bcda8d6e8d635b7d10c6.jpeg?width=300`,
    category: 'Family Buckets'
  },
  {
    id: 'kfc-fb-5',
    name: '15-pc Combo',
    description: '15-pc Chicken (OR/HS), 1 Whipped Potato (14oz), 1 Coleslaw (14oz), 1 Bottle Drink 1.5L',
    price: 105.99,
    image: `${KFC_MY_IMG_BASE}/68aec804032e236d49277cff806ac44f.jpeg?width=300`,
    category: 'Family Buckets'
  },
  {
    id: 'kfc-fb-6',
    name: 'Variety Box A',
    description: '6-pc Chicken (OR/HS), 9-pc Nuggets, 2 Whipped Potato (4oz), 1 Wedges (L), 1 Jalapeño Cheese Sauce, 1 Mayonnaise, choice of 2 drinks',
    price: 62.99,
    image: `${KFC_MY_IMG_BASE}/73df25dfbc43463cccef9e5f27c46261.png?width=300`,
    category: 'Family Buckets'
  },
  {
    id: 'kfc-fb-7',
    name: 'Variety Box B',
    description: '6-pc Chicken (OR/HS), 2 Zinger Classic, 12-pc Nuggets, 1 Whipped Potato (14oz), 1 Bottle Drink 1.5L',
    price: 89.99,
    image: `${KFC_MY_IMG_BASE}/aa48b0d3f5fb5fce891d4d2d621f7301.png?width=300`,
    category: 'Family Buckets'
  },
  {
    id: 'kfc-fb-8',
    name: 'Variety Box C',
    description: '6-pc Chicken (OR/HS), 2 Zinger Classic, 2 Colonel Classic, 15-pc Nuggets, 1 Whipped Potato (14oz), 1 Bottle Drink 1.5L',
    price: 100.99,
    image: `${KFC_MY_IMG_BASE}/8203ee1769ce967e00af98d06ffa4f42.png?width=300`,
    category: 'Family Buckets'
  },

  // Box Meals
  {
    id: 'kfc-box-2',
    name: 'Zinger Double Down Box Meal',
    description: '1 Zinger Double Down, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 28.49,
    image: `${KFC_MY_IMG_BASE}/1fd1fcd0dc8a12c9a9128f66f069dba1.jpeg?width=300`,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-3',
    name: 'Signature Box - Classic',
    description: '1 Zinger Classic, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 23.99,
    image: `${KFC_MY_IMG_BASE}/2c5d3b21cd9a365aa852c0f3d6e143fb.jpeg?width=300`,
    popular: true,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-4',
    name: 'Cheezilla Box',
    description: '1 Zinger Cheezilla, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 30.99,
    image: `${KFC_MY_IMG_BASE}/3b519c14c0bd7d4bce7472ce35492b61.jpeg?width=300`,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-5',
    name: 'Colonel Box',
    description: '1 Colonel Classic, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 21.99,
    image: `${KFC_MY_IMG_BASE}/06f9e46255fee1494d4b9e39b79b505b.jpeg?width=300`,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-6',
    name: 'Zinger Cheezy Box',
    description: '1 Zinger Cheezy, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 26.49,
    image: `${KFC_MY_IMG_BASE}/70d4083007c94def7e8615781a49c03a.jpeg?width=300`,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-7',
    name: 'Twister Box',
    description: '1 Cheezy Twister, 1-pc Chicken (OR/HS), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 25.99,
    image: `${KFC_MY_IMG_BASE}/312b1636b220f78d94ffd546e057d1bf.jpeg?width=300`,
    category: 'Box Meals'
  },
  {
    id: 'kfc-box-8',
    name: 'Snacker Box',
    description: '1-pc Chicken (OR/HS), 1 Cheezy Wedges (M), 1 Whipped Potato (4oz), choice of 1 drink',
    price: 19.49,
    image: `${KFC_MY_IMG_BASE}/d5c793bd97f8fd11e6ca944c30970d97.jpeg?width=300`,
    category: 'Box Meals'
  },

  // Chicken Meals
  {
    id: 'kfc-cm-0',
    name: 'Dinner Plate Combo',
    description: '3-pc Chicken (OR/HS), 1 Coleslaw (4oz), 1 Whipped Potato (4oz), 1 Butterscotch Bun, choice of 1 drink',
    price: 26.49,
    image: `${KFC_MY_IMG_BASE}/6ea191071d068a0ff4ac3c4d874a78de.png?width=300`,
    popular: true,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-1',
    name: 'Snack Plate Combo',
    description: '2-pc Chicken (OR/HS), 1 Coleslaw (4oz), 1 Whipped Potato (4oz), 1 Butterscotch Bun, choice of 1 drink',
    price: 21.99,
    image: `${KFC_MY_IMG_BASE}/fc9494923169d83cd7660dacb85cc022.png?width=300`,
    popular: true,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-2',
    name: 'Dinner Plate (no drink)',
    description: '3-pc Chicken (OR/HS), 1 Coleslaw (4oz), 1 Whipped Potato (4oz), 1 Butterscotch Bun',
    price: 24.49,
    image: `${KFC_MY_IMG_BASE}/51c2177bf1039e75e4ce65fca96cc88b.jpeg?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-3',
    name: 'Snack Plate (no drink)',
    description: '2-pc Chicken (OR/HS), 1 Coleslaw (4oz), 1 Whipped Potato (4oz), 1 Butterscotch Bun',
    price: 21.49,
    image: `${KFC_MY_IMG_BASE}/5902354bfd791a62ceec84f94f4f1227.jpeg?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-4',
    name: '2-pc Chicken',
    description: '2-pc Chicken (OR/HS)',
    price: 18.99,
    image: `${KFC_MY_IMG_BASE}/c865760026e509877f7118cd1fecd67f.jpeg?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-5',
    name: '3-pc Chicken',
    description: '3-pc Chicken (OR/HS)',
    price: 25.49,
    image: `${KFC_MY_IMG_BASE}/74b8f2d7604673d6df8b6765649a3b3c.jpeg?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-6',
    name: '5-pc Chicken',
    description: '5-pc Chicken (OR/HS)',
    price: 36.49,
    image: `${KFC_MY_IMG_BASE}/f01e423c8dea681996c75b437abb851b.jpeg?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-7',
    name: '9-pc Chicken',
    description: '9-pc Chicken (OR/HS)',
    price: 60.49,
    image: `${KFC_MY_IMG_BASE}/160de66ff8d4025c8437563b14a2d634.png?width=300`,
    category: 'Chicken Meals'
  },
  {
    id: 'kfc-cm-8',
    name: '15-pc Chicken',
    description: '15-pc Chicken (OR/HS)',
    price: 95.99,
    image: `${KFC_MY_IMG_BASE}/0c15c7894ff910e9488f82d2c8c24cc0.png?width=300`,
    category: 'Chicken Meals'
  },

  // Rice & Nasi Lemak
  {
    id: 'kfc-rice-1',
    name: '2-pc Rice Combo',
    description: '2-pc Chicken (OR/HS), 1 Colonel Rice, 1 Coleslaw (4oz), choice of 1 drink',
    price: 21.99,
    image: `${KFC_MY_IMG_BASE}/b30ba5e20495e77aeb2857a826248e44.png?width=300`,
    category: 'Rice & Nasi Lemak'
  },
  {
    id: 'kfc-rice-2',
    name: '1-pc Rice Combo',
    description: '1-pc Chicken (OR/HS), 1 Colonel Rice, 1 Coleslaw (4oz), choice of 1 drink',
    price: 17.99,
    image: `${KFC_MY_IMG_BASE}/1469c15c84bda614782d37ac0473f51b.jpeg?width=300`,
    category: 'Rice & Nasi Lemak'
  },
  {
    id: 'kfc-rice-3',
    name: '2-pc Nasi Lemak KFC Combo',
    description: '2-pc Chicken (OR/HS), 1 Nasi Lemak, 1 Hard Boiled Egg, 1 Sambal Anchovies, Peanuts, Cucumber, choice of 1 drink',
    price: 24.49,
    image: `${KFC_MY_IMG_BASE}/e15e740112495754362e4ce034ebd494.jpeg?width=300`,
    popular: true,
    category: 'Rice & Nasi Lemak'
  },
  {
    id: 'kfc-rice-4',
    name: '1-pc Nasi Lemak KFC Combo',
    description: '1-pc Chicken (OR/HS), 1 Nasi Lemak, 1 Hard Boiled Egg, 1 Sambal Anchovies, Peanuts, Cucumber, choice of 1 drink',
    price: 19.99,
    image: `${KFC_MY_IMG_BASE}/6c316399a89a6f2a2973d6f54316aaa5.jpeg?width=300`,
    category: 'Rice & Nasi Lemak'
  },

  // Nuggets & Tenders
  {
    id: 'kfc-nt-1',
    name: '9-pc Nuggets Combo',
    description: '9-pc Nuggets, 1 Fries (M), Choice of 2 Tub Sauce, choice of 1 drink.',
    price: 22.49,
    image: `${KFC_MY_IMG_BASE}/fedd8405b26c3f70bc93dc844666d237.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-2',
    name: '6-pc Nuggets Combo',
    description: '6-pc Nuggets, 1 Fries (M), Choice of 1 Tub Sauce, choice of 1 drink.',
    price: 19.99,
    image: `${KFC_MY_IMG_BASE}/12c26ee020c9bf93c67e1cf9574fc731.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-3',
    name: '9-pc Nuggets',
    description: '9-pc Nuggets, Choice of 2 Tub Sauce.',
    price: 19.49,
    image: `${KFC_MY_IMG_BASE}/330a2ef243865350d9f7e560feb6af65.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-4',
    name: '6-pc Nuggets',
    description: '6-pc Nuggets, Choice of 1 Tub Sauce.',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/82f8dab537191904a0742ce4c0cc5356.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-5',
    name: '6-pc Crispy Tenders Combo',
    description: '6-pc Crispy Tenders, 1 Whipped Potato (4oz), 1 Coleslaw (4oz), Choice of 2 Tub Sauce, choice of 1 drink.',
    price: 31.49,
    image: `${KFC_MY_IMG_BASE}/6ca06217354453c788f6c9dd67c1e308.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-6',
    name: '3-pc Crispy Tenders Combo',
    description: '1 Chicken (OR/HS), 3-pc Crispy Tenders, 1 Whipped Potato (4oz), 1 Coleslaw (4oz), Choice of 1 Tub Sauce, choice of 1 drink.',
    price: 26.99,
    image: `${KFC_MY_IMG_BASE}/2231872cbd17855e9ebf0e5d3e4f8b6a.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },
  {
    id: 'kfc-nt-7',
    name: '3-pc Crispy Tenders',
    description: '3-pc Crispy Tenders, Choice of 1 Tub Sauce.',
    price: 16.49,
    image: `${KFC_MY_IMG_BASE}/eab08d98b1a7a3b548860d8416c78078.jpg?width=300`,
    category: 'Nuggets & Tenders'
  },

  // Burgers & Twister
  {
    id: 'kfc-bt-1',
    name: 'Zinger Double Down Combo',
    description: '1 Zinger Double Down, 1 Fries (M), choice of 1 drink',
    price: 23.49,
    image: `${KFC_MY_IMG_BASE}/d8782ffa62eb82d14ff1478f1f6518a8.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-2',
    name: 'Zinger Classic Combo',
    description: '1 Zinger Classic, 1 Fries (M), choice of 1 drink',
    price: 22.49,
    image: `${KFC_MY_IMG_BASE}/073f5b1d9d4f9a3d9b78bd0d63b76f2b.jpeg?width=300`,
    popular: true,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-3',
    name: 'Colonel Classic Combo',
    description: '1 Colonel Classic, 1 Fries (M), choice of 1 drink',
    price: 16.99,
    image: `${KFC_MY_IMG_BASE}/fd4fcfdb7a2d317cc65280f264aacc3f.jpeg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-4',
    name: 'Zinger Cheezilla Combo',
    description: '1 Zinger Cheezilla, 1 Fries (M), choice of 1 drink',
    price: 28.99,
    image: `${KFC_MY_IMG_BASE}/82e461cb7aa8b5580f5ee68ac15277f0.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-5',
    name: 'Zinger Cheezy Combo',
    description: '1 Zinger Cheezy, 1 Fries (M), choice of 1 drink',
    price: 23.99,
    image: `${KFC_MY_IMG_BASE}/b288acbb4e7d9d82c386cc31300f9b8a.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-6',
    name: 'Cheezy Twister Combo',
    description: '1 Cheezy Twister, 1 Fries (M), choice of 1 drink',
    price: 22.99,
    image: `${KFC_MY_IMG_BASE}/be747372ed1dab9d49bff3430518a85e.jpeg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-7',
    name: 'Zinger Double Down',
    description: '1 Zinger Double Down',
    price: 19.49,
    image: `${KFC_MY_IMG_BASE}/0e71a26bf1f955443c14cbbf11089000.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-8',
    name: 'Zinger Cheezilla',
    description: 'Zinger Cheezilla',
    price: 24.49,
    image: `${KFC_MY_IMG_BASE}/456bb4d9652ac52fbba08088bc5fcdf3.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-9',
    name: 'Colonel Classic',
    description: 'Colonel Classic',
    price: 11.49,
    image: `${KFC_MY_IMG_BASE}/6a9c833ec3f73aa43ffa41d8cfff0d6e.jpeg?width=300`,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-10',
    name: 'Zinger Classic',
    description: 'Zinger Classic',
    price: 17.99,
    image: `${KFC_MY_IMG_BASE}/b44895dbe76c2e551096a42336fa0acd.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-11',
    name: 'Zinger Cheezy',
    description: 'Zinger Cheezy',
    price: 18.99,
    image: `${KFC_MY_IMG_BASE}/947a9df9a3673453988ec4e85dc823ea.jpeg?width=300`,
    spicy: true,
    category: 'Burgers & Twister'
  },
  {
    id: 'kfc-bt-12',
    name: 'Cheezy Twister',
    description: 'Cheezy Twister',
    price: 19.49,
    image: `${KFC_MY_IMG_BASE}/fa362b69c66f6f9c80dd5fcb7824dbe4.jpeg?width=300`,
    category: 'Burgers & Twister'
  },

  // Chicky Meals
  {
    id: 'kfc-chicky-1',
    name: 'Chicky Meal Combo A',
    description: '1-pc Chicken (OR/HS), 6-pc Alpha Fries, 1 Iced Milo (S), 1 Surprise Treat',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/8631674b0c9170f0d97a945178184968.jpg?width=300`,
    category: 'Chicky Meals'
  },
  {
    id: 'kfc-chicky-2',
    name: 'Chicky Meal Combo B',
    description: '1 Colonel Classic, 6-pc Alpha Fries, 1 Iced Milo (S), 1 Surprise Treat',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/3d3c6afe0f5c617a351ec658dffcb8d0.jpg?width=300`,
    category: 'Chicky Meals'
  },
  {
    id: 'kfc-chicky-3',
    name: 'Chicky Meal Combo C',
    description: '1 Crispy Fillet Burger, 6-pc Alpha Fries, 1 Iced Milo (S), 1 Surprise Treat',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/354f3e55f68ceb5b31018263e12770d6.jpg?width=300`,
    category: 'Chicky Meals'
  },
  {
    id: 'kfc-chicky-4',
    name: 'Chicky Meal Combo D',
    description: '4-pc Nuggets, 6-pc Alpha Fries, 1 Iced Milo (S), 1 Surprise Treat',
    price: 14.99,
    image: `${KFC_MY_IMG_BASE}/77eddc29c4dbabe862c2fff8679ae247.jpg?width=300`,
    category: 'Chicky Meals'
  },

  // Sides & Add-ons
  {
    id: 'kfc-side-1',
    name: 'Kentang Goncang BBQ (XL)',
    description: 'Kentang Goncang BBQ (XL)',
    price: 13.99,
    image: `${KFC_MY_IMG_BASE}/a62b400b7657f4aa6292f13392c20a3a.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-2',
    name: 'Kentang Goncang BBQ (M)',
    description: 'Kentang Goncang BBQ (M)',
    price: 6.99,
    image: `${KFC_MY_IMG_BASE}/cc1f073e432477526c0e010692b5b5b4.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-3',
    name: 'Loaded Potato Bowl',
    description: 'Loaded Potato Bowl',
    price: 9.49,
    image: `${KFC_MY_IMG_BASE}/1410c994ed51254ea313503366f12d62.jpeg?width=300`,
    popular: true,
    category: 'Sides'
  },
  {
    id: 'kfc-side-4',
    name: 'Cheezy Popcorn Bowl',
    description: 'Cheezy Popcorn Bowl',
    price: 9.49,
    image: `${KFC_MY_IMG_BASE}/bd6aaac1704ae626f1d316ad7d61a713.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-5',
    name: 'Popcorn Chicken',
    description: 'Popcorn Chicken',
    price: 15.49,
    image: `${KFC_MY_IMG_BASE}/379c7d1ef33590c42952bd0142f11837.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-6',
    name: 'Cheezy Wedges (L)',
    description: 'Cheezy Wedges (L)',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/94167dd5d7f090530f3eacbc303df87b.jpeg?width=300`,
    popular: true,
    category: 'Sides'
  },
  {
    id: 'kfc-side-7',
    name: 'Loaded Cheezy Fries',
    description: 'Loaded Cheezy Fries',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/be955277305eef66f672bbd0d2850274.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-8',
    name: 'Fries (L)',
    description: 'Fries (L)',
    price: 8.99,
    image: `${KFC_MY_IMG_BASE}/4e96ed1eb5a73d22bc24567b96b348d2.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-9',
    name: 'Fries (M)',
    description: 'Fries (M)',
    price: 6.99,
    image: `${KFC_MY_IMG_BASE}/4dd951e73c4f2abd1dc2e1bd57b27612.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-10',
    name: 'Wedges (L)',
    description: 'Wedges (L)',
    price: 9.49,
    image: `${KFC_MY_IMG_BASE}/c2354b61470fcd3cb37346f7fb2595a7.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-11',
    name: 'Wedges (M)',
    description: 'Wedges (M)',
    price: 6.99,
    image: `${KFC_MY_IMG_BASE}/eb7a8db2516dbdc24758715661208a68.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-12',
    name: 'Whipped Potato (14oz)',
    description: 'Whipped Potato (14oz)',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/7ded2a2a68596659017809ac435c82b8.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-13',
    name: 'Whipped Potato (4oz)',
    description: 'Whipped Potato (4oz)',
    price: 6.49,
    image: `${KFC_MY_IMG_BASE}/44a5d8659505044e4b6782a5dd3d0ec8.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-14',
    name: 'Coleslaw (14oz)',
    description: 'Coleslaw (14oz)',
    price: 9.99,
    image: `${KFC_MY_IMG_BASE}/4b7db445baa016ec5d1006511196cc26.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-15',
    name: 'Coleslaw (4oz)',
    description: 'Coleslaw (4oz)',
    price: 6.49,
    image: `${KFC_MY_IMG_BASE}/285bf1b0075e92b3ca312d3867eeba25.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-16',
    name: 'Nasi Lemak',
    description: 'Nasi Lemak',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/9c0ec38666d6532ccb1e21211af6f1c0.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-17',
    name: 'Colonel Rice',
    description: 'Colonel Rice',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/bebedce38b1afb29f682f9a9bd96865a.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-18',
    name: 'Hard Boiled Egg',
    description: 'Hard Boiled Egg',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/a29210b2e56b0385a3112fb7714a7ad9.jpeg?width=300`,
    category: 'Sides'
  },
  {
    id: 'kfc-side-19',
    name: 'Butterscotch Bun',
    description: 'Butterscotch Bun',
    price: 1.20,
    image: `${KFC_MY_IMG_BASE}/fbc11d1f7dfcc317b94066c83ab67597.jpeg?width=300`,
    category: 'Sides'
  },

  // Sauces
  {
    id: 'kfc-sauce-1',
    name: 'Shhh Secret Grill Sauce',
    description: '1 Shhh Secret Grill Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/3f7265b4679a3b940cf91dd27db45ec9.jpeg?width=300`,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-2',
    name: 'Cheezy Onion Sauce',
    description: '1 Cheezy Onion Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/90cc02e19b364dfc9cd946ba13106d10.jpeg?width=300`,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-3',
    name: 'Mala Mania Sauce',
    description: '1 Mala Mania Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/94de8f6abd2b4b6906bc0c2d017e9ae4.jpeg?width=300`,
    spicy: true,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-4',
    name: 'Sour Cream & Onion Sauce',
    description: '1 Tub Sour Cream & Onion Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/4228684041604b98b2a26e3e76db1073.jpeg?width=300`,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-5',
    name: 'Jalapeño Cheese Sauce',
    description: 'Jalapeño Cheese Sauce',
    price: 2.60,
    image: `${KFC_MY_IMG_BASE}/85086f4608b5167c2068de288f794852.jpeg?width=300`,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-6',
    name: 'O.R Gravy',
    description: 'O.R Gravy',
    price: 2.49,
    image: `${KFC_MY_IMG_BASE}/b2b96e177b27b7a0fddd1af286841412.jpeg?width=300`,
    category: 'Sauces'
  },
  {
    id: 'kfc-sauce-7',
    name: 'Sambal Sauce',
    description: 'Sambal Sauce',
    price: 2.99,
    image: `${KFC_MY_IMG_BASE}/d27940dcd4d6235ab3c183f407b2e14c.jpeg?width=300`,
    spicy: true,
    category: 'Sauces'
  },

  // Beverages
  {
    id: 'kfc-bev-1',
    name: 'Iced Latte (12oz)',
    description: '1 Iced Latte (12oz)',
    price: 10.49,
    image: `${KFC_MY_IMG_BASE}/cd4632add1a06a8a73d8b1136d72dfa5.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-2',
    name: 'Hot Latte (8oz)',
    description: '1 Hot Latte (8oz)',
    price: 9.49,
    image: `${KFC_MY_IMG_BASE}/bd3cfe55db4707c72c4b1314909e6de7.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-3',
    name: 'Iced Americano (12oz)',
    description: '1 Iced Americano (12oz)',
    price: 7.99,
    image: `${KFC_MY_IMG_BASE}/5c94fea48d0b850786f2314da48e3bdc.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-4',
    name: 'Hot Americano (8oz)',
    description: '1 Hot Americano (8oz)',
    price: 6.99,
    image: `${KFC_MY_IMG_BASE}/7027fc401a123a4fa32852cc38d13bd8.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-5',
    name: 'Hot Cappuccino (8oz)',
    description: '1 Hot Cappuccino (8oz)',
    price: 9.49,
    image: `${KFC_MY_IMG_BASE}/4999dfda6b2cb6107a179759e304956e.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-6',
    name: 'Hot Espresso (8oz)',
    description: '1 Hot Espresso (8oz)',
    price: 6.99,
    image: `${KFC_MY_IMG_BASE}/bdd3344abfd20df17747a72494824ceb.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-7',
    name: 'Iced Milo (M)',
    description: 'Iced Milo (M)',
    price: 8.49,
    image: `${KFC_MY_IMG_BASE}/42b33b33ad9e3d68dc0131af8dbd14d3.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-8',
    name: 'Iced Milo (S)',
    description: 'Iced Milo (S)',
    price: 7.99,
    image: `${KFC_MY_IMG_BASE}/179b86be67471f5676afd8de992100c9.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-9',
    name: 'Hot Milo',
    description: 'Hot Milo',
    price: 7.99,
    image: `${KFC_MY_IMG_BASE}/de79fd3e45f87d89258df1f9fc5ad0d6.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-10',
    name: 'Hot Teh Tarik',
    description: 'Hot Teh Tarik',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/bd8e772ade4e3f9e6908d6d0a015f08d.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-11',
    name: 'Hot Tea',
    description: 'Hot Tea',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/a54e250ce019e108e8955b1a06ed438d.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-12',
    name: 'Sjora Mango Peach (M)',
    description: 'Sjora Mango Peach (M)',
    price: 8.49,
    image: `${KFC_MY_IMG_BASE}/6940040b36b7c3200d776f4914848b25.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-13',
    name: 'Sjora Mango Peach (S)',
    description: 'Sjora Mango Peach (S)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/6f7151f718cc1889cf3e855ff6bed54b.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-14',
    name: 'Coca-Cola (L)',
    description: 'Coca-Cola (L)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/3e045cc54988678d2155cb6738ca1c13.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-15',
    name: 'Coca-Cola Zero Sugar (L)',
    description: 'Coca-Cola Zero Sugar (L)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/68f8812f49c92efb9e25372b7702cebe.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-16',
    name: 'Sprite (L)',
    description: 'Sprite (L)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/1f51f840b70836ea4d01744f3bce9d4f.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-17',
    name: 'Fanta Strawberry (L)',
    description: 'Fanta Strawberry (L)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/f1636770c876257c3a9d3c8493a1fd53.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-18',
    name: 'Coca-Cola (M)',
    description: 'Coca-Cola (M)',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/43d3148fd06986aa6839a171754b84a2.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-19',
    name: 'Coca-Cola Zero Sugar (M)',
    description: 'Coca-Cola Zero Sugar (M)',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/ff8539e946ed85ba455e1af68aa3b151.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-20',
    name: 'Sprite (M)',
    description: 'Sprite (M)',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/626613845991da92601b174df8849fe3.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-21',
    name: 'Fanta Strawberry (M)',
    description: 'Fanta Strawberry (M)',
    price: 5.99,
    image: `${KFC_MY_IMG_BASE}/2e0d1e077e737bf37cd0cf6d432488fa.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-22',
    name: 'Ice Lemon Tea (M)',
    description: 'Ice Lemon Tea (M)',
    price: 8.49,
    image: `${KFC_MY_IMG_BASE}/1edb0070230842dc708e25225edc1d72.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-23',
    name: 'Minute Maid Refresh Orange (M)',
    description: 'Minute Maid Refresh Orange (M)',
    price: 8.49,
    image: `${KFC_MY_IMG_BASE}/fa41f6de4bd6a1a2753366848687eb2d.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-24',
    name: 'Ice Lemon Tea (S)',
    description: 'Ice Lemon Tea (S)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/ed25647847f4ac0d46f8639773534f0e.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-25',
    name: 'Minute Maid Refresh Orange (S)',
    description: 'Minute Maid Refresh Orange (S)',
    price: 7.49,
    image: `${KFC_MY_IMG_BASE}/939f1faba9e09c56dc32de7c980f553c.jpeg?width=300`,
    category: 'Beverages'
  },
  {
    id: 'kfc-bev-26',
    name: 'Red Bull Energy Drink (250ml)',
    description: 'Red Bull Energy Drink (250ml)',
    price: 8.49,
    image: `${KFC_MY_IMG_BASE}/af15e8fe353dd9e50e4b14006cc0fa7a.jpeg?width=300`,
    category: 'Beverages'
  }
];

export const KFC_RESTAURANT: Restaurant = {
  id: 's6to',
  name: 'KFC',
  slug: 'kfc-kuala-lumpur',
  image: 'https://d2liqplnt17rh6.cloudfront.net/coverImages/Cover1_ee6bc456-e308-4cce-843e-505c52ee151f-508.jpeg',
  logo: 'https://propakistani.pk/foodnama/wp-content/uploads/2021/10/43153045_10156776409131098_7731343343602368512_n.jpg',
  rating: 4.6,
  reviewCount: '5000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Fried Chicken'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: KFC_MENU
};
