import { Restaurant, MenuItem } from '../types';

export const MARRYBROWN_MENU: MenuItem[] = [
  {
    id: 'mb-1',
    name: '3-pc Chicken Tenders with Dipping Sauce',
    description: '3-pc Chicken Tenders (Original/Hotouch), Dipping Sauce',
    price: 17.60,
    category: 'Chicken & Tenders',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9f78a1276cf3b7f1984ef8c2b9e86a94.jpg?width=128&height=128'
  },
  {
    id: 'mb-2',
    name: '5-pc Chicken Tenders with Dipping Sauce',
    description: '5-pc Chicken Tenders (2-pc Original, 3-pc Spicy), 2 Dipping Sauce',
    price: 27.60,
    category: 'Chicken & Tenders',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9bf018fa1b34b50bad2054d5b41049c6.jpg?width=128&height=128'
  },
  {
    id: 'mb-3',
    name: '5-pc Chicken Mid-Wings',
    description: 'Single, 5-pc Chicken Mid-Wings',
    price: 18.50,
    category: 'Chicken & Tenders',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/84b64a4089ca6b0cfb4215e4cc43a69f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-4',
    name: 'Marrybrown Dip Sauce',
    description: 'Single, Marrybrown Dip Sauce',
    price: 2.50,
    category: 'Sauces & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/96ab253f4e7658275a7a9ab998f1a8ba.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-5',
    name: 'Creamy Garlic Sauce',
    description: 'Single, Creamy Garlic Sauce',
    price: 2.50,
    category: 'Sauces & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8e27943ee25a63784472fe8001ce02e9.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-6',
    name: 'Sour Cream & Onion Sauce',
    description: 'Single, Sour Cream & Onion Sauce',
    price: 2.50,
    category: 'Sauces & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d6c9af8cd1460646393642f77a37ccb7.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-7',
    name: 'Spicy Barbeque Sauce',
    description: 'Single, Spicy Barbeque Sauce',
    price: 2.50,
    category: 'Sauces & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d57e88df3ce4d8e6bea085953f356db1.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-8',
    name: '6-pc Holiday Bucket',
    description: '6-pc Ayam Goreng MB, Cheesy Wedges, 6-pc Soccer Hashbrown, 2 FUZE Tea Passion Fruit (R)',
    price: 56.99,
    category: 'Buckets & Sharing',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/eaf07655890ca237d75b6314cd5ef536.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-9',
    name: '10-pc Holiday Bucket',
    description: '10-pc Ayam Goreng MB, Cheesy Wedges, 6-pc Soccer Hashbrown, 4 FUZE Tea Passion Fruit (R)',
    price: 88.40,
    category: 'Buckets & Sharing',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/37dff3009ac99af7cd7bb0aa2a29f5fc.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-10',
    name: 'Nasi Ayam Gepuk Combo',
    description: 'Nasi Ayam Gepuk, FUZE Tea Passion Fruit (R)',
    price: 21.80,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9c475d7139c4591445a17aaf5812df12.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-11',
    name: 'Nasi Ayam Gepuk',
    description: 'Nasi Ayam Gepuk',
    price: 17.90,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9ad9087ef619c23ccee0ce9f5efa9a24.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-12',
    name: 'Burger Ayam Gepuk',
    description: 'Single, Burger Ayam Gepuk',
    price: 18.00,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/cf8ff4c63d6772214242d23cf01a5300.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-13',
    name: '3-pc Telur Gepuk',
    description: 'Single, 3-pc Telur Gepuk',
    price: 9.40,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/0d4b6330a184ebda489ff4321949d721.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-14',
    name: 'Fried Cabbage',
    description: 'Single, Fried Cabbage',
    price: 5.40,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c5215afe2490818abcdbee88857633d8.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-15',
    name: 'Sambal Gepuk',
    description: 'Single, Sambal Gepuk',
    price: 3.20,
    category: 'Sauces & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3991d1dd477b2fb4e4bfc575a3ff972b.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-16',
    name: 'Spicy Popcorn Chicken Combo',
    description: '15-pc Spicy Popcorn Chicken, French Fries (R), Coca-Cola (R)',
    price: 22.80,
    category: 'Snacks & Combos',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8a67948ebeb1cdbd8e01a5fdbe3ad90e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-17',
    name: '15-pc Spicy Popcorn Chicken',
    description: 'Single, 15-pc Spicy Popcorn Chicken',
    price: 16.10,
    category: 'Snacks & Combos',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c8556b20c582de9d73742154484990a4.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-18',
    name: 'Cheesy Chicken Mashed Bowl',
    description: 'Single, Cheesy Chicken Mashed Bowl',
    price: 7.20,
    category: 'Bowls',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/afce3268bd4b6b2880a5d662f2c95193.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-19',
    name: 'Loaded Potato Bowl',
    description: 'Single, Loaded Potato Bowl',
    price: 7.20,
    category: 'Bowls',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/06440f49a20ef19b5560f9b80df72543.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-20',
    name: 'Chicken Mushroom Soup Bowl',
    description: 'Single, Chicken Mushroom Soup Bowl',
    price: 7.20,
    category: 'Bowls',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c9af5b2bef4ed63b738ffe81090b20b8.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-21',
    name: 'Minang Chicken Rice Bowl',
    description: 'Single, Minang Chicken Rice Bowl',
    price: 7.20,
    category: 'Bowls',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/a30ea04eef3d82ce8f5793e511acf28e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-22',
    name: 'Smoky Cheese Spicy Chicken Burger Combo',
    description: 'Smokey Cheese Spicy Chicken Burger, French Fries (R), 1 Coca-Cola Zero (R)',
    price: 22.70,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/da2d70bfac99e3692e224f210e3719bf.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-23',
    name: '2-pc Smoky Cheese Chicken Combo',
    description: '2-pc Smoky Cheese Chicken, French Fries (R), 1 Coca-Cola Zero (R)',
    price: 25.70,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fc6a4c875487eb01d1f1f977debd2508.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-24',
    name: 'Smoky Cheese Box Meal',
    description: 'Smokey Cheese Spicy Chicken Burger, 1-pc Smoky Cheese Chicken, French Fries (R), 1 Coca-Cola Zero (R)',
    price: 27.70,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/cecb973ed65696ba45fd008e0686f19d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-25',
    name: 'Smoky Cheese Spicy Chicken Burger',
    description: 'Single, Smoky Cheese Spicy Chicken Burger',
    price: 18.60,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d51e558fc7b67ca2b872da79f0877d5f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-26',
    name: '2-pc Smoky Cheese Chicken',
    description: 'Single, 2-pc Smoky Cheese Chicken',
    price: 20.60,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fc03134ccd820825cd0ef8ae77c811a8.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-27',
    name: 'Smoky Cheese Double Potato Platter',
    description: 'Single, Smoky Cheese Double Potato Platter',
    price: 14.20,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ce9bac3f2a1546279babda690b30839f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'mb-28',
    name: 'Lucky Plate - Combo',
    description: '2 Pcs Ayam Goreng MB, 1 Mashed Potato (R), 1 Vegetable Salad (R), 1 pc Soft Bun, 1 selection of drink',
    price: 21.95,
    category: 'Combos & Plates',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/78f89bdb0e387247162386207cebe43c.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-29',
    name: 'Happiness Plate - Combo',
    description: '3 Pcs Ayam Goreng MB, 1 Mashed Potato (R), 1 Vegetable Salad (R), 1 pc Soft Bun, 1 selection of drink',
    price: 26.50,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f93288e4369ab36fcb318761f3308f1a.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-30',
    name: 'Cheesy Chicken - Combo',
    description: '2-pc Ayam Goreng MB (Original) with Cheese Sauce, 1 French Fries, 1 Selection of drinks.',
    price: 26.80,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9b2966731a2825d1e854f9941f0edf84.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-31',
    name: 'Lucky Plate - Single',
    description: 'Single, 2-pc Ayam Goreng MB, 1 Mashed Potato (R), 1 Vegetable Salad (R), 1-pc Soft Bun',
    price: 19.95,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/cc0f3c2cc130791ed41e84e11d6a714c.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-32',
    name: 'Happiness Plate - Single',
    description: 'Single, 3-pc Ayam Goreng MB, 1 Mashed Potato (R), 1 Vegetable Salad (R), 1-pc Soft Bun',
    price: 24.50,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/2cd2786fa20d5654a3bbe3c7ac9ddd98.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-33',
    name: 'Cheesy Chicken - Single',
    description: 'Single, 2-pc Ayam Goreng MB (Original) with Cheese Sauce',
    price: 17.20,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c9ff6937869018a39efecf9bbf0e7513.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-34',
    name: 'Jumbo Meal',
    description: '1 Chicken Burger, 1 pc Ayam Goreng MB, 1 French Fries (R), 1 Vegetable Salad (R), 4 pcs Onion Ring, 1 selection of drink',
    price: 31.55,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c49ca21980507b8e28922c886decf295.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-35',
    name: 'Chicken n Chips - Combo',
    description: '2-pc Ayam Goreng MB, 1 French Fries, 1 Selection of drinks',
    price: 23.95,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4a326c08234710e7fffe57ac0dfa9453.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-36',
    name: 'Double Chicken Delight',
    description: '1 Chicken Burger, 1-pc Ayam Goreng MB, 1 French Fries, 1 Selection of drinks',
    price: 24.50,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/de94d855b2cdbae5401ddd3b229c65fc.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-37',
    name: 'Chick-A-Mix',
    description: '1-pc Ayam Goreng MB, 4-pc Chicken Nugget, 1 French Fries, 1 Selection of drinks',
    price: 22.55,
    category: 'Combos & Plates',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/6c65018638e0502424ec4244f340d20d.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-38',
    name: 'Cheesy Burger - Combo',
    description: '1 Cheesy Burger, 1 French Fries, 1 Selection of Drinks',
    price: 20.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/df9d9cdb3f7aa3b06d1b9de9a1f8bc81.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-39',
    name: 'Chicken Burger - Combo',
    description: '1 Chicken Burger, 1 French Fries, 1 Selection of drinks.',
    price: 19.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/15bab36287b208b41277e5109a2da9c7.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-40',
    name: 'Hotouch Burger - Combo',
    description: '1 Hotouch Burger, 1 French Fries, 1 Selection of drinks',
    price: 24.90,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7b4758852a22430e1112df09b4acccaa.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-41',
    name: 'Tower Burger - Combo',
    description: '1 Tower Burger, 1 French Fries, 1 Selection of drinks',
    price: 28.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/50651ec62603c2e97857d086b74eed30.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-42',
    name: 'Cheesy Burger - Single',
    description: 'Single, 1 Cheesy Burger',
    price: 11.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/b3a090f799645e5317f5ac47c5276179.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-43',
    name: 'Chicken Burger - Single',
    description: 'Single, 1 Chicken Burger',
    price: 10.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fe18a1ded10122ebfcdef8b8aea1f0ab.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-44',
    name: 'Hotouch Burger - Single',
    description: 'Single, 1 Hotouch Burger',
    price: 16.30,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/bed2844b51db77801cdc09fcce852e28.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-45',
    name: 'Tower Burger - Single',
    description: 'Single, 1 Tower Burger',
    price: 20.50,
    category: 'Burgers & Meals',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e5ccba0261555a7109fceee5e0db69d7.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-46',
    name: 'Nasi Lemak MB - Combo',
    description: '1 MB Rice, 1 Ayam Goreng MB (Spicy), Sliced Cucumber, Pappadam Chips, Peanuts, Anchovies, MB Sambal, 1 Selection of drinks',
    price: 18.50,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fb46ec01374cbe7cb4bc3cfbb4ac2a1f.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-47',
    name: 'Nasi Kandar - Combo',
    description: 'Nasi Kandar served with 1-pc Ayam Goreng MB (Spicy), Egg, Pappadam Chips, Sliced Cucumber, Curry Gravy, 1 Selection of drinks',
    price: 19.50,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c0fe3c0496c6951fa9cbb4dfccc81574.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-48',
    name: 'Nasi Lemak MB - Single',
    description: 'Single, 1 MB Rice, 1-pc Ayam Goreng MB, Sliced Cucumber, Pappadam Chips, Peanuts, Anchovies, MB Sambal',
    price: 15.20,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4e0e44179fccc261815ac035a55ae410.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-49',
    name: 'Nasi Kandar - Single',
    description: 'Single, Nasi Kandar served with 1 Ayam Goreng MB (Spicy), Egg, Pappadam Chips, Sliced Cucumber, Curry Gravy',
    price: 16.20,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3f9fbd502f3d1843e4c9c1061d8d84ae.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-50',
    name: 'Chick-O-Rice - Combo',
    description: 'Chicken rice served with breaded chicken strip, spring onions and mushroom sauce, 1 selection of drinks',
    price: 10.90,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/a27c963faa140a32cac760b85bc6ec21.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-51',
    name: 'Nasi Kari - Combo',
    description: 'Nasi Marrybrown served with potatoes, chicken strip and curry gravy, 1 Selection of drinks',
    price: 10.90,
    category: 'Local Favorites',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/2bebf254719fbddb5bd9a0e0169930c3.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-52',
    name: 'Happy Combo',
    description: '8 Pcs Ayam Goreng MB, 1 Vegetable Salad (L), 1 Mashed Potato (L), 4 Selection of drinks',
    price: 68.90,
    category: 'Buckets & Sharing',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8dce115358ef9af3e966311caf4612b6.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-53',
    name: 'Family Meals',
    description: '12 Pcs Ayam Goreng MB, 1 Vegetable Salad (L), 1 Mashed Potato (L), 4 Selection of drinks',
    price: 90.50,
    category: 'Buckets & Sharing',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/644ff3f87d58cee65410eda714873005.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-54',
    name: '2-pc Of Ayam Goreng MB',
    description: 'MB Signature Ayam Goreng MB',
    price: 15.95,
    category: 'Chicken & Tenders',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4a400d32433dafd0dde46c5fb1604916.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-55',
    name: '5-pc Of Ayam Goreng MB',
    description: 'MB Signature Ayam Goreng MB',
    price: 35.90,
    category: 'Chicken & Tenders',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/34bf7db0c2102fc295ad78f72c2e4d69.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-56',
    name: '9-pc Of Ayam Goreng MB',
    description: 'MB Signature Ayam Goreng MB',
    price: 59.90,
    category: 'Chicken & Tenders',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d73d5aada64ef9a9e49f7aac8dc6071a.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-57',
    name: 'Kiddy Gift [MB Food Block]',
    description: '1 MB Food Block',
    price: 5.00,
    category: 'Kids & Extras',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d8a441e2f85b6f273e9fa9df9a0afd79.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-58',
    name: 'French Fries',
    description: 'Slightly salted, crispy golden French Fries',
    price: 6.90,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f230152a67fcd6764137424a4d147ca1.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-59',
    name: 'Potato Wedges',
    description: '6pcs. Perfectly crisp and golden brown potato wedges',
    price: 6.90,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/b69992dc296ac8cc37cde6f9d5186fb4.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-60',
    name: 'Cheesy Wedges',
    description: '10 Pcs. Crispy wedges served with premium cheese',
    price: 9.50,
    category: 'Sides',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/de7cea1c3e076d9fd6539577ccac3802.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-61',
    name: 'Cheesy Fries',
    description: 'French Fries with Cheese Sauce',
    price: 9.50,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/75161dc503c78bae191ab1d16df63eff.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-62',
    name: 'Chicken Nugget (6 pcs)',
    description: '6 pcs Bite-sized pieces of tender all breast meat chicken, seasoned to perfection',
    price: 11.50,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/edbd2710ef84395529bc28a68b021ef5.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-63',
    name: 'Chicken Strip (3-pcs)',
    description: 'Tasty and crispy chicken strip with tender chicken meat inside',
    price: 9.90,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5ff10fc8d944d33a94579eda577b1578.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-64',
    name: 'Onion Ring (6-pcs)',
    description: 'Perfectly battered, crispy & golden 100% onion rings',
    price: 6.90,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f03676e793814d6dfcb78cba92e33580.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-65',
    name: 'Mashed Potato',
    description: 'Smooth tasty mashed potato with gravy',
    price: 4.50,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ff00f4e92642e5de81cf9b4c11a8201f.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-66',
    name: 'Vegetable Salad',
    description: 'Fresh red carrots, sweet corn, turnips, green peas & cucumber with mayonnaise',
    price: 4.50,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/221bbf5a3a135063cbf86287d9cf70ba.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-67',
    name: 'Mushroom Soup',
    description: 'Hearty creamy mushroom soup',
    price: 6.90,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/547564c54768ba38b1e7c78bdea28616.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-68',
    name: 'MB Rice',
    description: '1 Marrybrown Signature Rice',
    price: 4.00,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/627d93623d63bfd5ad9be6469732acef.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-69',
    name: '2-pc Soft Bun',
    description: '2-pc Soft Bun',
    price: 2.50,
    category: 'Sides',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3ca5bc3714c7662fef90c77dc4e8e00b.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-70',
    name: 'Chocolate Banana Pie',
    description: 'Single, Chocolate Banana Pie',
    price: 5.80,
    category: 'Desserts',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/00cb09eed30573531cc2ae9aaea7c071.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-71',
    name: 'Coca-Cola',
    description: 'Coca-Cola',
    price: 5.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4026af7b7b1b036dee6947a7cf05339e.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-72',
    name: 'Sprite',
    description: 'Sprite',
    price: 5.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/572951e27e3e133c300e4f55c965d49c.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-73',
    name: 'Fanta Strawberry',
    description: 'Fanta Strawberry',
    price: 5.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/edb86fc6d323ea2e96f8f360c29bbe6f.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-74',
    name: 'Fanta Grape',
    description: 'Fanta Grape',
    price: 5.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/762871da24933fa7630147c070209d12.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-75',
    name: 'Minute Maid Orange',
    description: 'Minute Maid Orange',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/af7ae28ebd71f359ae34faec43d54148.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-76',
    name: 'Fuze Tea Passion Fruit',
    description: '1 Fuze Tea Passion Fruit',
    price: 7.30,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/41e37aaf95c3694672f44f287b38dfdd.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-77',
    name: 'Fuze Iced Lemon Tea',
    description: 'Heaven & Earth Iced Lemon Tea',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c7e931d64533e0864615a588cdc0b74e.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-78',
    name: 'Iced Milo',
    description: 'Iced Milo',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/a3756bdda8947ef33d5fccf40592c42e.png?width=187.5&height=187.5'
  },
  {
    id: 'mb-79',
    name: 'MB Mineral Water',
    description: 'MB Mineral Water',
    price: 3.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/41e37aaf95c3694672f44f287b38dfdd.png?width=187.5&height=187.5'
  }
];

export const MARRYBROWN_RESTAURANT: Restaurant = {
  id: 'marrybrown',
  name: 'Marrybrown',
  slug: 'marrybrown',
  image: 'https://i0.wp.com/marrybrownuae.com/wp-content/uploads/2025/08/Website-Header-2.jpg',
  logo: 'https://images.deliveryhero.io/image/fd-mm/mm-logos/cm2pr-logo.jpg',
  rating: 4.6,
  reviewCount: '1.2k+',
  deliveryTime: 'From 20 min',
  priceRange: '$$' as const,
  cuisines: ['Fast Food', 'Fried Chicken', 'Burger'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'RM 5 off',
  address: 'Kuala Lumpur',
  menu: MARRYBROWN_MENU
};
