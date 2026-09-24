import { Restaurant, MenuItem } from '../types';

export const KFC_MENU: MenuItem[] = [
  // Azaadi Deals
  {
    id: 'kfc-azadi-1',
    name: 'Cheetos Strips',
    description: 'KFCs Strips coated in crispy Cheetos Mix. Flamin Hot Masala sprinkled on top, served with a Cheetos Dip and Regular Fries.',
    price: 1090,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s6to/product/8529653a-7315-4deb-b4bf-0209eaec64ee.jpg?width=150&height=150',
    category: 'Azaadi Deals'
  },
  {
    id: 'kfc-azadi-2',
    name: 'Snack Box',
    description: '4 Strips, 6 Hot Wings with Fries & 2 Dips (Smoke Show & Creamy Ranch)',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/t4jn/product/103054001/8622c8b3-0d73-4931-bf01-9d380fd01d54.jpg?width=150&height=150',
    category: 'Azaadi Deals'
  },

  // Lets Mex It Up
  {
    id: 'kfc-mex-1',
    name: 'Mexinger Burger',
    description: 'Layered with spicy and tangy salsa, melty cheese slice, jalapeños, and smoky chipotle mayo.',
    price: 660,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s6to/product/f8e5d978-0c1e-42e9-89a3-932e98c7775a.jpg?width=150&height=150',
    category: 'Lets Mex It Up'
  },
  {
    id: 'kfc-mex-2',
    name: 'Mexango Wings',
    description: '8 pcs of crispy wings coated with Hot Mango Mexican sauce served with Salsa dip.',
    price: 690,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s6to/product/373de515-d2d9-4471-82a4-d20e7723dc05.jpg?width=150&height=150',
    category: 'Lets Mex It Up'
  },
  {
    id: 'kfc-mex-3',
    name: 'Mexinger Combo',
    description: '1 Mexinger Burger with 1 Regular Fries & 1 Regular Drink',
    price: 950,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s6to/product/102660571/ab188518-e1a1-4c3c-892c-31a11d375e09.jpg?width=150&height=150',
    category: 'Lets Mex It Up'
  },

  // Strong Pepsi Deals
  {
    id: 'kfc-pepsi-1',
    name: 'Pepsi Deal',
    description: 'Krunch burger with hot & crispy chicken piece & soft drink - 345 ml',
    price: 620,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/15417163.jpg?width=150&height=150',
    category: 'Strong Pepsi Deals'
  },

  // Everyday Value
  {
    id: 'kfc-val-1',
    name: 'Krunch Burger',
    description: 'Enjoy the crispy chicken fillet in a soft bun with our signature sauce with fresh lettuce.',
    price: 310,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1165180.jpg?width=150&height=150',
    popular: true,
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-2',
    name: 'Krunch Burger with Drink',
    description: 'Enjoy a crispy crunchy chicken fillet on a bed of lettuce with a soft bun, topped with the signature sauce. Served with a drink',
    price: 410,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1165177.jpg?width=150&height=150',
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-3',
    name: 'Rice & Spice',
    description: 'Tender pieces of chicken combined with spiced rice create a delicious and satisfying meal',
    price: 420,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/2181068/c11d8da0-9101-4919-b974-980912647a7a.jpg?width=150&height=150',
    popular: true,
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-4',
    name: 'Zingeratha',
    description: 'Crispy zinger strips rolled into a golden paratha with a fusion of Imli ki chutney and Mint Mayo with fresh onions',
    price: 390,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866714/aa2ef6b8-5ddf-452b-938c-936f1a6fbfe7.jpg?width=150&height=150',
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-5',
    name: 'Krunch Chicken Combo',
    description: 'Krunch Burger with Hot & Crispy Chicken Piece & 345ml Drink.',
    price: 620,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/15272819.jpg?width=150&height=150',
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-6',
    name: 'Chicken And Chips',
    description: '2 Pieces hot and crispy chicken, dinner roll, fries and dip sauce',
    price: 650,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866452/b1f099ad-4865-4a20-8731-d9554a2c4173.jpg?width=150&height=150',
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-7',
    name: '3 Pieces Chicken',
    description: '3 Pieces of Hot and Crispy fried chicken',
    price: 720,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866483/c84b38f2-2b43-4937-a4ec-b55ef0aa6337.jpg?width=150&height=150',
    category: 'Everyday Value'
  },
  {
    id: 'kfc-val-8',
    name: 'Krunch Combo',
    description: 'Enjoy a crispy crunchy chicken fillet on a bed of lettuce with a soft bun, topped with the signature sauce. Served with fries and drink.',
    price: 590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1165178.jpg?width=150&height=150',
    popular: true,
    category: 'Everyday Value'
  },

  // Make It a Meal
  {
    id: 'kfc-meal-1',
    name: 'Zinger Burger',
    description: 'Scrumptious whole muscle zinger with KFC\'s signature dressing with fresh lettuce bundled together in a sesame seeded bun.',
    price: 600,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1517257.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-2',
    name: 'Zinger Burger Combo',
    description: 'Zinger burger, fries and soft drink',
    price: 910,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/im79/product/63345467/50c344aa-f708-4f96-94d4-0b95e21639e0.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-3',
    name: 'Zinger Stacker Burger',
    description: '2 krunch fillets with Vietnamese sauce, cheese and jalapenos, all bundled together in a corn meal bun.',
    price: 660,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1517265.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-4',
    name: 'Zinger Stacker Burger Combo',
    description: 'Zinger stacker, fries and soft drink.',
    price: 950,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1173244.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-5',
    name: 'Mighty Zinger Burger',
    description: '2 whole muscle zingers with cheese and fresh lettuce, all bundled in a Mighty bun.',
    price: 770,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1517252.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-6',
    name: 'Mighty Zinger Burger Combo',
    description: 'Mighty zinger burger, fries and soft drink',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1173251.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-7',
    name: 'Kentucky Burger',
    description: 'Crispy zinger fillet with a beef pepperoni, cheese, crispy onions and KFC\'s signature BBQ sauce.',
    price: 660,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/3142413.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-8',
    name: 'Kentucky Combo',
    description: 'Kentucky Burger, Regular Fries and drink',
    price: 950,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2154934.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-9',
    name: 'Twister',
    description: '2 zinger strips drizzled with KFC signature pepper mayo, tomatoes and fresh lettuce, all wrapped in a lightly toasted tortilla.',
    price: 440,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866481/4efc890a-8854-4f11-80bc-68a09f097b1d.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },
  {
    id: 'kfc-meal-10',
    name: 'Twister Combo',
    description: 'Twister, Regular Fries and drink',
    price: 710,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1517261.jpg?width=150&height=150',
    category: 'Make It a Meal'
  },

  // Meal Box
  {
    id: 'kfc-box-1',
    name: 'Crispy Box',
    description: '2 Pieces hot and crispy chicken, regular fries, coleslaw and regular drink',
    price: 750,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2853745.jpg?width=150&height=150',
    category: 'Meal Box'
  },
  {
    id: 'kfc-box-2',
    name: 'WOW Box',
    description: 'Zinger burger, hot and crispy piece, regular fries, coleslaw and regular soft drink.',
    price: 1050,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1642046.jpg?width=150&height=150',
    category: 'Meal Box'
  },
  {
    id: 'kfc-box-3',
    name: 'Crispy Duo Box',
    description: '5 Chicken pieces, large fries and 2 regular soft drinks',
    price: 1390,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2068804.jpg?width=150&height=150',
    category: 'Meal Box'
  },
  {
    id: 'kfc-box-4',
    name: 'Xtreme Duo Box',
    description: '2 Zinger burgers, 2 chicken pieces, large fries and 2 regular soft drinks.',
    price: 1560,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2068802.jpg?width=150&height=150',
    popular: true,
    category: 'Meal Box'
  },
  {
    id: 'kfc-box-5',
    name: 'Strips Chips N Dips',
    description: '4 Boneless Strips, Regular Fries, 2 Dips (Smoke show and Ranch) with a drink',
    price: 750,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/t4jn/product/101017033/51820cc4-8517-4e38-a67e-e976b84d63f7.jpg?width=150&height=150',
    popular: true,
    category: 'Meal Box'
  },

  // Family Deals
  {
    id: 'kfc-fam-1',
    name: 'Value Bucket',
    description: '9 Pieces hot and crispy chicken',
    price: 2090,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866650/49c799a0-6380-451f-bd32-7af9f55b1b85.jpg?width=150&height=150',
    category: 'Family Deals'
  },
  {
    id: 'kfc-fam-2',
    name: 'Family Festival 1',
    description: '4 Krunch burger, 4 pieces chicken, 2 dinner roll and 1.5 litre drink.',
    price: 2190,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2068789.jpg?width=150&height=150',
    category: 'Family Deals'
  },
  {
    id: 'kfc-fam-3',
    name: 'Family Festival 2',
    description: '2 Zinger burgers, 2 krunch burgers, 4 pieces chicken, 2 dinner roll and 1.5 litre soft drink.',
    price: 2390,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/588549.jpg?width=150&height=150',
    category: 'Family Deals'
  },
  {
    id: 'kfc-fam-4',
    name: 'Family Festival 3',
    description: '4 Zinger burgers, 4 pieces chicken, 2 dinner roll and 1.5 litre soft drink.',
    price: 2590,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/588550.jpg?width=150&height=150',
    category: 'Family Deals'
  },

  // Chicky Meals
  {
    id: 'kfc-chicky-1',
    name: 'Chicky Meal 1',
    description: 'Krunch burger, chicky fries, and regular soft drink or slice juice.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1165149.jpeg?width=150&height=150',
    category: 'Chicky Meals'
  },
  {
    id: 'kfc-chicky-2',
    name: 'Chicky Meal 2',
    description: '4 Pieces of nuggets, chicky fries and regular soft drink or slice juice.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/1165150.jpeg?width=150&height=150',
    category: 'Chicky Meals'
  },

  // Snacks
  {
    id: 'kfc-snack-1',
    name: 'Chicken Piece',
    description: 'Single piece of crispy golden fried chicken. Mention on Special Request: Chest, Wings, Leg, Thigh, Rib, or Keel',
    price: 320,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866350/32f7b687-15f0-456b-b2c5-aa57ea7a9b6b.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-2',
    name: 'Hot Shots',
    description: '9 pieces of hot shots',
    price: 480,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866249/f4bc768a-5b3b-4fef-9ac6-f00b9501e7ce.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-3',
    name: 'Nuggets',
    description: 'Hot and flavorsome Chicken Nuggets.',
    price: 580,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/131068.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-4',
    name: 'Hot Wings',
    description: '10 Pieces Spicy and Fiery hot wings.',
    price: 670,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866351/c62260e8-b452-4739-a2da-c6446a381c3e.jpg?width=150&height=150',
    popular: true,
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-5',
    name: 'Salsa Sprinkled Wings',
    description: '8 Pieces - The crispiest amigo in town tossed in tangy and spicy salsa sprinkles',
    price: 640,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/9031736.jpg?width=150&height=150',
    spicy: true,
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-6',
    name: 'Regular Masala Fries',
    description: 'Masala Crispy and Golden Fries',
    price: 360,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/50264959.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-7',
    name: 'Large Masala Fries',
    description: 'Masala Crispy and Golden Fries',
    price: 430,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/50256018.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-8',
    name: 'Masala Fries Bucket',
    description: 'Masala Crispy and Golden Fries',
    price: 490,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/50264960.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-9',
    name: 'Bucket of Fries with Mayo',
    description: 'Enjoy our amazing bucket of fries with mayo sauce',
    price: 470,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/258635.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-10',
    name: 'Corn On The Cob',
    description: 'Sweet yellow corn on the cob.',
    price: 290,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/37305139.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-11',
    name: 'Dinner Roll',
    description: 'KFC’s moist dinner roll.',
    price: 50,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/131071.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-12',
    name: 'Coleslaw',
    description: 'Fresh vegetables blended with a delicious and creamy dressing.',
    price: 150,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/3866335/2cdf5090-ccdb-40d0-ae12-46ae1bcc342a.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-13',
    name: 'Cheesy Chicken Loaded Fries',
    description: 'Crispy hot shots, cheese sauce and spicy jalapeños.',
    price: 650,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/78090511.jpg?width=150&height=150',
    category: 'Snacks'
  },
  {
    id: 'kfc-snack-14',
    name: 'Hot Shot Shakers',
    description: '10 crispy Hotshots, paired with chipotle sauce & ranch dip.',
    price: 550,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98530126.jpg?width=150&height=150',
    category: 'Snacks'
  },

  // Condiments
  {
    id: 'kfc-cond-1',
    name: 'Chipotle Sauce',
    description: 'Smoky chipotle with a hint of spice.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/23bee161-ab02-4e47-bd40-2a1ec45e3cda.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-2',
    name: 'Buffalo Sauce',
    description: 'Fiery, tangy kick for your fried chicken.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/2d3f7ade-95b1-438f-9eb6-4ce3d3a606f3.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-3',
    name: 'Thai Sweet Chilli Sauce',
    description: 'A perfect harmony of sweet and spicy.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/bfcf1b12-7abb-48f9-a047-27d633bd83ae.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-4',
    name: 'BBQ Sauce',
    description: 'Smoky flavor with a sweet and tangy kick.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/34207b82-5600-4320-82b9-13b719858b6c.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-5',
    name: 'Black Pepper Mayo',
    description: 'Rich and zesty black pepper mayo.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/17144b16-5b07-4060-8979-d42004981ba1.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-6',
    name: 'Cheese Mayo',
    description: 'Indulgent blend of rich melted cheese and smooth mayonnaise.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s0ir/product/933149e7-8a61-4818-b469-627029cfeb5c.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-7',
    name: 'Real Mayo Dip',
    description: 'Smooth, creamy classic mayo.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/100844570/be5d5d2d-6805-4128-b09d-b6953280e14e.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-8',
    name: 'Vietnamese Dip',
    description: 'A tangy sweet and savory sauce with a Vietnamese twist.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/100844571/4e16da27-ed6a-4c6c-99b1-cc9419be85ae.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-9',
    name: 'Smoke Show Dip',
    description: 'Smoky bold and flavorful dip.',
    price: 75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/n1kh/product/100844572/1293e64a-35eb-4d74-ab14-04107829cfd6.jpg?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'kfc-cond-10',
    name: 'Salsa Dip',
    description: 'Zesty and spicy Mexican dip.',
    price: 100,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s6to/product/80e4be25-2642-44ad-8f2d-623faf63b28a.jpg?width=150&height=150',
    category: 'Condiments'
  },

  // Beverages
  {
    id: 'kfc-bv-1',
    name: 'Pepsi - 345 ml',
    description: 'The Bold, Refreshing & STRONG cola!',
    price: 180,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/131065.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'kfc-bv-2',
    name: '7up - 345 ml',
    description: 'A Light & Refreshing Lemon-lime soda.',
    price: 180,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2147966.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'kfc-bv-3',
    name: 'Pepsi - 1.5 Litre',
    description: 'Refreshing Pepsi for the whole family.',
    price: 250,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/3143486.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'kfc-bv-4',
    name: '7up - 1.5 Litre',
    description: 'A sizzling cold beverage to quench your thirst.',
    price: 250,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/75030398.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const KFC_RESTAURANT: Restaurant = {
  id: 's6to',
  name: 'KFC',
  slug: 'kfc-islamabad',
  image: 'https://images.deliveryhero.io/image/fd-pk/LH/s6to-listing.jpg?width=400&height=225',
  logo: 'https://brandlogos.net/wp-content/uploads/2021/12/kfc-2018-2026-logo.png',
  rating: 4.6,
  reviewCount: '5000+',
  deliveryTime: '15-25 min',
  priceRange: '$$',
  cuisines: ['Fast Food', 'Burgers', 'Fried Chicken'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Islamabad',
  menu: KFC_MENU
};
