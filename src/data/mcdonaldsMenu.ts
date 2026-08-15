import { Restaurant, MenuItem } from '../types';

export const MCDONALDS_MENU: MenuItem[] = [
  // Popular Category
  {
    id: 'mcd-pop-1',
    name: 'Large Fries',
    description: 'These epic fries are crispy and golden on the outside and fluffy on the inside.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/465345bbf0eb2c93922a55995702e5df.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'mcd-pop-2',
    name: 'Regular Meal Spicy Crispy Deluxe',
    description: 'A spicy crispy chicken fillet layered with crisp leaf lettuce and mayonnaise, sandwiched between a sesame seed bun.',
    price: 904.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/086ac899e628eba2abed97c55d336333.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'mcd-pop-3',
    name: 'Happy Meal Chicken Burger with Toy',
    description: 'A tasty chicken burger with kid-sized World Famous Fries® and juice of your choice.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/477fd65732085c29966c4d2964e735b3.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'mcd-pop-4',
    name: 'Happy Meal 4pc Nuggets with Toy',
    description: 'Four tender Chicken McNuggets made with white meat with kid-sized World Famous Fries® and juice of your choice.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/50dc37e8e65b0e579a835dfcee5c936f.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'mcd-pop-5',
    name: '6 pc McNuggets',
    description: 'Get 6 pcs. of our tender, juicy Chicken McNuggets, made with 100% white meat chicken and no artificial colors, flavors and no artificial preservatives.',
    price: 608.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/74eb18883cdcf52b8af2f21eff26c0de.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'mcd-pop-6',
    name: 'Spicy Chicken Burger with Fries and Drink',
    description: 'Experience a burst of flavor with 100% pure chicken, spicy sauce, and crispy lettuce in a soft burger bun, served with a drink and fries.',
    price: 591.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a39c61761082092b63b6e58c68ea7c4a.png?width=220&height=220',
    popular: true,
    category: 'Popular'
  },

  // Azaadi Deals Category
  {
    id: 'mcd-az-1',
    name: 'McChicken w/o Cheese with Regular Drink',
    description: 'Enjoy the classic McChicken made with 100% tender chicken, crisp lettuce, and creamy mayo, perfectly paired with your choice of a refreshing regular drink.',
    price: 422.74,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/c853d23d-25ee-4e6b-ace4-776af7c1fec8.jpg?width=150&height=150',
    category: 'Azaadi Deals'
  },

  // What's New Category
  {
    id: 'mcd-wn-1',
    name: 'Potato Bites 7Pc',
    description: 'Deliciously tasty Potato Bites. Fluffy on the inside, crispy and toasty on the outside.',
    price: 217.39,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/u5ya/product/40d43536-132c-43be-97b6-394a896ba6c5.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-2',
    name: 'Hot Milo',
    description: 'Rich, warming and energizing hot malt chocolate drink.',
    price: 391.30,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/u5ya/product/0b6c03e4-07e4-4cbd-b175-bff51a579974.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-3',
    name: 'Strawberry Custard Pie',
    description: 'This new Strawberry Custard Pie features a burst of sweet strawberry flavor perfectly balanced with creamy custard, all wrapped in our signature crispy pie crust.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4a92033501d76d57ea4bd5fca53920b7.png?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-4',
    name: 'Grand Chicken Special',
    description: 'Introducing the Grand Chicken Special Burger: A thick, crispy chicken patty topped with a chicken roll, handful of crispy lettuce, juicy tomato, double Emmental cheese, and gourmet Dijon mustard sauce—all held together by a corn-dusted bun.',
    price: 1043.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/841782a7d5c6cb751f0e274f744ed36c.png?width=150&height=150',
    popular: true,
    category: "What's New"
  },
  {
    id: 'mcd-wn-5',
    name: 'Large Grand Chicken Special',
    description: 'Enjoy Grand Chicken Special with Large Fries & Large Drink',
    price: 1478.26,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/eb5490e53a799501b4ad087e765fbb15.png?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-6',
    name: 'Medium Meal Grand Chicken Special',
    description: 'Enjoy Grand Chicken Special with Medium Fries & Medium Drink',
    price: 1391.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8417084a18f247da6302f8f4bdf69cc6.png?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-7',
    name: 'Regular Meal Grand Chicken Special',
    description: 'Enjoy Grand Chicken Special with Regular Fries & Regular Drink',
    price: 1260.87,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d56c7f6a8c21300ba93f16b57dfd9e84.png?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-8',
    name: 'McFlurry KitKat',
    description: 'Enjoy the new McFlurry made with KITKAT® — a delicious blend of creamy soft serve and crunchy chocolatey KITKAT® crumbles.',
    price: 630.43,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/u5ya/product/c982fd2b-303f-4ae2-863e-8cdd3cb295b4.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-9',
    name: 'Mini McFlurry KitKat',
    description: 'Enjoy the new McFlurry made with KITKAT® in a snack size.',
    price: 373.91,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/u5ya/product/5f5e5a68-a56e-4e59-8480-840835d99cc3.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-10',
    name: 'Menta Cubana Blast',
    description: 'A refreshing Sprite® drink crafted with lime juice and a minty citrus taste, served over ice for a crisp, zesty and cooling blast.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/cc9b877c-f3ab-4a5a-b81a-4d691ffe0514.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-11',
    name: 'Passion Fruit Splash',
    description: 'A tropical Sprite® drink mixed with the sweet and tangy twist of passion fruit flavor, served over ice for a refreshing splash of flavor.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/6aa15419-4b46-44a3-a3b1-841ee419c035.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-12',
    name: 'Creamy Mango Twist',
    description: 'A refreshing mango Sprite® drink served over ice and topped with smooth cream, bringing together tropical sweetness, fizz and a creamy finish.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/3d80eddc-c3cd-4086-a5bd-9d5aec631f61.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-13',
    name: 'Creamy Strawberry Bliss',
    description: 'A refreshing strawberry Sprite® drink served over ice and topped with smooth cream, bringing together fruity sweetness, fizz and a creamy finish.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/82bf36ab-9a39-4215-8545-55288ec2d86a.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-14',
    name: 'Spicy Grilled Chicken Chapli',
    description: 'A perfectly spiced grilled chicken chapli patty with chapli-inspired sauce, crisp lettuce, and fresh tomatoes, served in a soft toasted bun.',
    price: 391.30,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/c5945d07-ac85-4c4f-9b7d-decd90bd29ca.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-15',
    name: 'Spicy Grilled Chicken Chapli Value Meal',
    description: 'A perfectly spiced grilled chicken chapli patty burger served with fries and drink.',
    price: 608.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/e6ad302c-3d82-4fd9-acca-8ab0bbe00f72.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-16',
    name: 'Large Pistachio Shake',
    description: 'A rich and creamy shake made with fresh milk and pistachio syrup.',
    price: 608.70,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/vflw/product/e9c50808-a61d-4aec-941b-9b563d0e0e26.jpg?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-17',
    name: 'Mini McFlurry Oreo',
    description: 'Creamy soft serve mixed with crushed Oreo biscuits in a mini cup.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/565308aab5229701f97892426bf8ffaa.png?width=150&height=150',
    category: "What's New"
  },
  {
    id: 'mcd-wn-18',
    name: 'Mini McFlurry Lotus Biscoff',
    description: 'Creamy soft serve blended with genuine Lotus Biscoff crumble.',
    price: 391.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/fac262e806b217d80ddcb2749ca37d5b.png?width=150&height=150',
    category: "What's New"
  },

  // Crispy Chicken Category
  {
    id: 'mcd-cc-1',
    name: 'Crispy Chicken 1 pc',
    description: 'Enjoy 1 piece Crispy Chicken with delicate breading that gives you delightful crispiness but lets you taste the succulence of the tender chicken in every bite.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a99f4bbde11ec384df6f1ce9789f8e7e.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-2',
    name: 'Crispy Chicken 1 pc with Regular Fries & Drink',
    description: 'Crispy Chicken 1 pc with Regular Fries and Drink',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2d7ede98f28799a25154c9ac334255f9.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-3',
    name: 'Crispy Chicken Spicy 1 pc',
    description: 'Crispy Chicken Spicy 1 pc with delicate hot seasoning and crunch.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/88d51a1f09558022712e274e6bb7d5da.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-4',
    name: 'Crispy Chicken Spicy 1 pc with Regular Fries & Drink',
    description: 'Crispy Chicken Spicy 1 pc with Regular Fries and Drink',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f885998799cf178ad47fde336bd0111a.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-5',
    name: 'Crispy Chicken 2 pc',
    description: '2 pcs of juicy and tender white meat covered with crispy coating and fried to golden perfection.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/45af3cc403dfd645bc949783ecffd5c5.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-6',
    name: 'Large Meal Crispy Chicken 2 pc',
    description: 'Enjoy 2 pcs Crispy Chicken with Large Fries & Large Drink.',
    price: 1217.39,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/ad69f7000931729811b94a385dcfc155.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-7',
    name: 'Medium Meal Crispy Chicken 2 pc',
    description: 'Enjoy 2 pcs Crispy Chicken with Medium Fries & Medium Drink.',
    price: 1130.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/690ce603bdeeeda466135854207c418b.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-8',
    name: 'Regular Meal Crispy Chicken 2 pc',
    description: 'Enjoy 2 pcs Crispy Chicken with Regular Fries & Regular Drink.',
    price: 1000.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/bb38c1557985d5c3b439e8513ad5bbf5.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-9',
    name: 'Crispy Chicken Spicy 2 pc',
    description: '2 pcs of spicy fried crispy chicken.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d0751992156398218edcdcf95276364c.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-10',
    name: 'Large Meal Crispy Chicken Spicy 2 pc',
    description: '2pcs of juicy and tender spicy chicken with Large Fries and chilled drink.',
    price: 1217.39,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/82d189d7a89b320ee2394034d373aa20.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-11',
    name: 'Medium Meal Crispy Chicken Spicy 2 pc',
    description: '2pcs of spicy crispy chicken with Medium Fries and chilled drink.',
    price: 1130.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2fdb96f72ba5e03f3cf384867a256073.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-12',
    name: 'Regular Meal Crispy Chicken Spicy 2 pc',
    description: '2pcs of juicy and tender white meat covered with a crispy spicy coating, fries & drink.',
    price: 1000.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8b57688f1485df75176276e449e461e3.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-13',
    name: 'Crispy Chicken 3 Pc',
    description: '3 pcs of golden crispy fried chicken.',
    price: 1130.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/e6cdaf86692967f68c483e1a5ccd8f16.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-14',
    name: 'Large Meal Crispy Chicken 3 pc',
    description: 'Enjoy 3 pcs Crispy Chicken with Large Fries & Large Drink.',
    price: 1565.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0efdc469597a1aef990f62df104b79af.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-15',
    name: 'Medium Meal Crispy Chicken 3 pc',
    description: 'Enjoy 3 pcs Crispy Chicken with Medium Fries & Medium Drink.',
    price: 1478.26,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6353884d73dc0af63055ee58117675df.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-16',
    name: 'Regular Meal Crispy Chicken 3 pc',
    description: 'Enjoy 3 pcs Crispy Chicken with Regular Fries & Regular Drink.',
    price: 1347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/50bc249343770b7807b1f20b4618cdfe.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-17',
    name: 'Crispy Chicken Spicy 3 Pc',
    description: '3 pcs of spicy crispy fried chicken.',
    price: 1130.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0b565480462cbb98e2043e3f81d8f8bb.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-18',
    name: 'Large Meal Crispy Chicken Spicy 3 pc',
    description: '3pcs of juicy and tender white meat covered with a crispy spicy coating, Large Fries & Large Drink.',
    price: 1565.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/aadbe6112a7c0e6273e888dfe5e40e53.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-19',
    name: 'Medium Meal Crispy Chicken Spicy 3 pc',
    description: '3pcs of juicy and tender spicy chicken with Medium Fries & Medium Drink.',
    price: 1478.26,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2f0576371e31377fbe3ce18dadaae62e.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-20',
    name: 'Regular Meal Crispy Chicken Spicy 3 pc',
    description: '3pcs of spicy crispy chicken with Regular Fries and drink.',
    price: 1347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/564d1d72439f6415ca2a2a87202ce0b6.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-21',
    name: 'Crispy Chicken 9 pc',
    description: '9 pieces of succulent crispy fried chicken for the family.',
    price: 3173.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8d339341d83571e12ad7c7264085596e.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-22',
    name: 'Crispy Chicken 9 pc Bucket',
    description: '9 pcs bucket of delicious crispy chicken.',
    price: 3347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4b9414a2ed80068adc1ed39163bf9f95.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-23',
    name: 'Crispy Chicken Spicy 9 pc',
    description: '9 pcs of spicy crispy fried chicken.',
    price: 3173.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a697b6c55a0412d054b2171f09f91fae.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-24',
    name: 'Crispy & Spicy Chicken Mix 9 pc',
    description: 'A mix of 9 pcs normal and spicy crispy chicken.',
    price: 3173.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4f0987f528908584bb480d4d733880ae.png?width=150&height=150',
    category: 'Crispy Chicken'
  },
  {
    id: 'mcd-cc-25',
    name: 'Crispy Chicken Mix 9 pc',
    description: 'Mixed selection of 9 pcs crispy chicken.',
    price: 3347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/7d4b7ecfa981c953a84d62b6a06fa096.png?width=150&height=150',
    category: 'Crispy Chicken'
  },

  // Chicken & Fish Category
  {
    id: 'mcd-cf-1',
    name: 'Spicy Crispy Deluxe',
    description: 'Corn-dusted bun with tender, juicy, boneless chicken thigh meat, encased in a spicy crust, topped with fresh lettuce and creamy mayonnaise.',
    price: 695.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/b5c4ef7e31064a028b64596d0c133be5.png?width=150&height=150',
    popular: true,
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-2',
    name: 'Large Meal Spicy Crispy Deluxe',
    description: 'A spicy crispy chicken fillet layered with crisp leaf lettuce and mayonnaise, with Large Fries & Large Drink.',
    price: 1121.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0a4897359022e103bc44d8c9d92375f8.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-3',
    name: 'Medium Meal Spicy Crispy Deluxe',
    description: 'A spicy crispy chicken fillet with Medium Fries & Medium Drink.',
    price: 1034.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/84fd1e948cb60f1081e24ceb928fe69a.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-4',
    name: 'Chicken Mac',
    description: 'Our classic burger made with 2 breaded chicken patties, cheese, lettuce, creamy mayo, and a bun in the middle!',
    price: 695.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6877272898d059657fce0cc7711a9e65.png?width=150&height=150',
    popular: true,
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-5',
    name: 'Large Meal Chicken Mac',
    description: '2 breaded chicken patties with cheese and special sauce served with Large Fries & Large Drink.',
    price: 1130.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/7626a58fb2c51bcf0db6eb45e670b621.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-6',
    name: 'Medium Meal Chicken Mac',
    description: '2 breaded chicken patties with cheese served with Medium Fries & Medium Drink.',
    price: 1043.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/123d7c1424beefe9958f27e695749174.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-7',
    name: 'Regular Meal Chicken Mac',
    description: 'Our classic burger served with Regular Fries & chilled soft drink.',
    price: 913.04,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6aa3ed98b19c4985de0b1f3c4012713a.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-8',
    name: 'McChicken',
    description: 'Deliciously crispy chicken topped with mayonnaise, shredded lettuce, and served on a perfectly toasty bun.',
    price: 565.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/5774c27365758fbadd92d70367a9d96d.png?width=150&height=150',
    popular: true,
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-9',
    name: 'Regular Meal McChicken',
    description: 'Our quality chicken breast in tempura coating with Regular Fries and chilled drink.',
    price: 739.13,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/434e295946ece2e418a3bbeef5254fff.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-10',
    name: 'McArabia',
    description: 'Two grilled chicken patties (de-boned breast meat), Arabic bread, lettuce, tomatoes, onions, garlic sauce give you a unique and unforgettable taste.',
    price: 695.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4054fa9e5585b29f74c958e953127953.png?width=150&height=150',
    popular: true,
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-11',
    name: 'Large Meal McArabia',
    description: 'McArabia with Large World Famous Fries® and chilled soft drink.',
    price: 1121.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2156f1d3c624118d71fd4642880857b5.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-12',
    name: 'Medium Meal McArabia',
    description: 'McArabia with Medium World Famous Fries® and chilled soft drink.',
    price: 1034.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/745a4c27a6ce50f55bac9d1acba2ad1d.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-13',
    name: 'Regular Meal McArabia',
    description: 'McArabia with Regular World Famous Fries® and chilled soft drink.',
    price: 904.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8072fce28d85b3c0e583831adcff5760.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-14',
    name: 'Filet O Fish',
    description: 'Dive right into the light and flaky white fish filet, topped with tangy tartar sauce all on a lightly steamed bun.',
    price: 739.13,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/7a7208a35b73d453805cda83f77c536f.png?width=150&height=150',
    popular: true,
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-15',
    name: 'Large Meal Filet-o-Fish',
    description: 'Filet-o-Fish served with Large World Famous Fries® and chilled soft drink.',
    price: 1173.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d3e8ec6b14a210f6577ce0ebf2c39c5a.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-16',
    name: 'Medium Meal Filet-o-Fish',
    description: 'Filet-o-Fish served with Medium World Famous Fries® and chilled soft drink.',
    price: 1086.96,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/571582737d6a9714471b416bc6916487.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-17',
    name: 'Regular Meal Filet-o-Fish',
    description: 'Filet-o-Fish served with Regular World Famous Fries® and chilled soft drink.',
    price: 956.52,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/172f5416df5372a666bf63527af6f4b5.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-18',
    name: 'Large Meal 6Pc McNuggets',
    description: 'Get 6 pcs. Chicken McNuggets with Large Fries & drink.',
    price: 1017.39,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/cc118f59a502f2fc0228fd32cc2923c8.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-19',
    name: 'Medium Meal 6 pc McNuggets',
    description: '6 pcs Chicken McNuggets with Medium Fries & drink.',
    price: 930.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/28e0cd4986eae481760144528b81c85a.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-20',
    name: 'Regular Meal 6 pc McNuggets',
    description: '6 pcs Chicken McNuggets with Regular Fries & drink.',
    price: 800.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a13d9e665dbec9fa35020ca1a14d8db1.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-21',
    name: '9 pc McNuggets',
    description: 'Get 9 pcs. of tender white meat chicken nuggets.',
    price: 852.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/9f7b43832ad5ac838d1bf33a6af76b82.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-22',
    name: 'Large Meal 9Pc McNuggets',
    description: '9 pcs Chicken McNuggets with Large Fries & drink.',
    price: 1260.87,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d9abb241148db0419e61b0daaa79dcd8.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-23',
    name: 'Medium Meal 9 pc McNuggets',
    description: '9 pcs Chicken McNuggets with Medium Fries & drink.',
    price: 1173.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/83238cbb420b5ab94c2c9a4e3eb125d4.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-24',
    name: 'Regular Meal 9 pc McNuggets',
    description: '9 pcs Chicken McNuggets with Regular Fries & drink.',
    price: 1043.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0df0c0880869cbba7606cf73a14d0aae.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-25',
    name: '20 pc McNuggets',
    description: '20 pcs of tender, juicy Chicken McNuggets made with 100% white meat.',
    price: 1565.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/b619c76aef32fb8b1e7334e72de811ca.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-26',
    name: 'Spicy Chicken Burger',
    description: 'Looking for something simple? Try our breaded chicken patty topped with lettuce and mayo.',
    price: 373.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/ec2e009cd0e1c52e5325d917c707b91e.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-27',
    name: 'Mini McArabia',
    description: 'One grilled chicken patty (de-boned breast meat), Arabic bread, lettuce, tomatoes, onions, and garlic sauce.',
    price: 391.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/9b22b6faed327cbce1514594f6ecadb4.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-28',
    name: 'Mini McArabia with Fries and Drink',
    description: 'Mini McArabia served with fries and drink.',
    price: 608.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2b073ff455ef9f9017366f16d3a8083f.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-29',
    name: 'Chicken Tenders 3Pc',
    description: 'Strips of tender chicken breast in a seasoned, crispy coating.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a7072171699fe1281098e2d3b184983b.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-30',
    name: 'Chicken Tenders 3Pc with Fries and Drink',
    description: '3 pieces of tender chicken breast tenders served with drink and fries.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/c7a3d7865c067f3da5421aeec3e552c6.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-31',
    name: 'Chicken Tenders 5Pc',
    description: '5 pieces of crunchy chicken breast tenders.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/53150e097ceccc4d26ac205ee676d467.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-32',
    name: 'Chicken Tenders 5Pc with Fries and Drink',
    description: '5 pieces of tender chicken breast tenders served with drink and fries.',
    price: 869.57,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/ae9ffb18f374db0042bb813b855d2782.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-33',
    name: 'Hot N Crispy Burger',
    description: 'Spicy chicken patty topped with fresh lettuce and Hot N’ Crispy sauce in a soft bun.',
    price: 391.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/08e76cc0433179315bcc5e264c71f430.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-34',
    name: 'Hot N Crispy Burger with Fries and Drink',
    description: 'Spicy chicken burger with fries and chilled drink.',
    price: 608.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/c3b75c3115bdf55826d322e0dbb20186.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-35',
    name: 'Tender Wrap Chipotle',
    description: 'Our Chipotle Wrap made with crispy chicken strips, tomatoes, green lettuce, and chipotle sauce in a soft flour tortilla.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/56923a62c85629baa59115f53ea19425.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-36',
    name: 'Tender Wrap Chipotle with Fries and Drink',
    description: 'Crispy chicken chipotle wrap served with fries and drink.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6d485a6674ff81741d8501925ffd6a8e.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-37',
    name: 'Tender Wrap BBQ',
    description: 'Topped with delicious BBQ sauce, crispy chicken, tomatoes and green lettuce in a soft flour tortilla.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/76e386ec7f9617f582630177f5902380.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-38',
    name: 'Tender Wrap BBQ with Fries and Drink',
    description: 'Crispy chicken BBQ wrap served with fries and drink.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/30c816e6b536c69d3acabcdac28ce070.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-39',
    name: 'Tender Wrap Garlic Mayo',
    description: 'Delight in our classic cheesy Garlic Mayo wrap with savory chicken, tomatoes, and lettuce in a warm tortilla.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0b108e2eb1223f93c8c9b73b44fa13dd.png?width=150&height=150',
    category: 'Chicken & Fish'
  },
  {
    id: 'mcd-cf-40',
    name: 'Tender Wrap Garlic Mayo with Fries and Drink',
    description: 'Garlic mayo chicken wrap with fries and drink.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/5076c843b975970865917dfa2d4e5314.png?width=150&height=150',
    category: 'Chicken & Fish'
  },

  // Beef Category
  {
    id: 'mcd-bf-1',
    name: 'Big Mac',
    description: 'Made with a double layer of sear-sizzled 100% pure beef that mingles with sauce and melted cheese, onion, lettuce and pickles.',
    price: 1000.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6600e7ad8704bd618d6cccb2ad54fa47.png?width=150&height=150',
    popular: true,
    category: 'Beef'
  },
  {
    id: 'mcd-bf-2',
    name: 'Large Meal Big Mac',
    description: 'Big Mac served with Large World Famous Fries® and chilled cold drink of your choice.',
    price: 1408.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/eac0afda85bcbfc7c64337b80427c46c.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-3',
    name: 'Medium Meal Big Mac',
    description: 'Big Mac served with Medium World Famous Fries® and chilled soft drink.',
    price: 1321.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/ac158a8f85dc1420e284a3a70992cfc4.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-4',
    name: 'Regular Meal Big Mac',
    description: 'Big Mac served with Regular World Famous Fries® and chilled drink.',
    price: 1191.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/1b6898f0088f44f3bf921f555e56e51c.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-5',
    name: 'Quarter Pounder',
    description: 'Seared 100% pure beef patty layered with two slices of melty cheese, slivered onions and tangy pickles on a sesame seed bun.',
    price: 1000.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d4fda61ffd25eb293374f45a80b4717f.png?width=150&height=150',
    popular: true,
    category: 'Beef'
  },
  {
    id: 'mcd-bf-6',
    name: 'Large Meal Quarter Pounder',
    description: 'Quarter Pounder served with Large World Famous Fries® and chilled drink.',
    price: 1408.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/917fa184ddacf83d06d407e9cf69afef.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-7',
    name: 'Medium Meal Quarter Pounder',
    description: 'Quarter Pounder served with Medium World Famous Fries® and chilled drink.',
    price: 1321.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/b91280f9d6aff18ef642402b3df88b0c.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-8',
    name: 'Regular Meal Quarter Pounder',
    description: 'Quarter Pounder served with Regular World Famous Fries® and chilled drink.',
    price: 1191.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d7226c5b94e42e522cc38dbfbea44d1c.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-9',
    name: 'McRoyale',
    description: 'Made with 100% pure beef patty, cheese slice, lettuce, tomato, mayonnaise, ketchup, mustard, onions, and pickles on a sesame seed bun.',
    price: 1000.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/715ca8daa08015867d8f10dc12c89bb9.png?width=150&height=150',
    popular: true,
    category: 'Beef'
  },
  {
    id: 'mcd-bf-10',
    name: 'Large Meal McRoyale',
    description: 'McRoyale served with Large World Famous Fries® and chilled drink.',
    price: 1408.70,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/9c6b768dabbcf24d57f81ebb095ac7a8.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-11',
    name: 'Medium Meal McRoyale',
    description: 'McRoyale served with Medium World Famous Fries® and chilled drink.',
    price: 1321.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/23072f7112afd9de31f94c883d2786c5.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-12',
    name: 'Regular Meal McRoyale',
    description: 'McRoyale served with Regular World Famous Fries® and chilled drink.',
    price: 1191.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f630f7d215565d988fabb755ae0feb8b.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-13',
    name: 'Double Cheese Burger',
    description: 'Double 100% pure beef patties and double melted American cheese slices with pickles, onions, ketchup, and mustard.',
    price: 895.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f045672edc291af537284937e0903201.png?width=150&height=150',
    popular: true,
    category: 'Beef'
  },
  {
    id: 'mcd-bf-14',
    name: 'Large Meal Double Cheese Burger',
    description: 'Double Cheese Burger served with Large Fries and drink.',
    price: 1330.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/106376252c9d9ac98dc10f276790861a.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-15',
    name: 'Medium Meal Double Cheese',
    description: 'Double Cheese Burger served with Medium Fries and drink.',
    price: 1243.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/57e3997b48d75854cd88de2a37872d97.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-16',
    name: 'Regular Meal Double Cheese',
    description: 'Double Cheese Burger served with Regular Fries and drink.',
    price: 1113.04,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f0356c2428fcf8c3d26a08aa06b947b9.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-17',
    name: 'Beef Burger',
    description: '100% pure beef, topped with onion, pickles, ketchup and mustard on a soft, fluffy bun.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/1b1049b00b0caa317b1e6a2c92c19b4a.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-18',
    name: 'Beef Burger with Fries and Drink',
    description: 'Classic beef burger served with fries and drink.',
    price: 652.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/e05a970374a2a9fe2835c3c1d0a796cc.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-19',
    name: 'Cheese Burger',
    description: 'A legendary combo of 100% pure beef, onions, pickles, ketchup, mustard and cheese.',
    price: 495.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/300f93e0ea7b8133fc3bf182cdd76f39.png?width=150&height=150',
    category: 'Beef'
  },
  {
    id: 'mcd-bf-20',
    name: 'Cheese Burger with Fries and Drink',
    description: 'Cheeseburger served with fries and drink.',
    price: 713.04,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f2f6ec549dfbc9d5eedca26a53d63a30.png?width=150&height=150',
    category: 'Beef'
  },

  // Double Patty Burgers Category
  {
    id: 'mcd-dp-1',
    name: 'Double McChicken',
    description: 'Two quality chicken breasts in seasoned tempura coating with crisp lettuce and McChicken sauce.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f65ba7e17c6443cd28f9cbac54fef36b.png?width=150&height=150',
    popular: true,
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-2',
    name: 'Large Meal Double McChicken',
    description: 'Double McChicken served with Large Fries & Large Drink.',
    price: 1200.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/589f594a195938a410431702edd54b4f.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-3',
    name: 'Medium Meal Double McChicken',
    description: 'Double McChicken served with Medium Fries & Medium Drink.',
    price: 1113.04,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/71bf9f98d5fe6a8ef675feba191daecb.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-4',
    name: 'Regular Meal Double McChicken',
    description: 'Double McChicken served with Regular Fries & Regular Drink.',
    price: 982.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a7bb1828428aec169c9f4ec7da72a37b.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-5',
    name: 'Double Quarter Pounder',
    description: 'Two thick 100% beef patties with double cheese, pickles and onions on sesame bun.',
    price: 1521.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2b758e8f4a0fb061bf7a784d81ee063f.png?width=150&height=150',
    popular: true,
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-6',
    name: 'Large Meal Double Quarter Pounder',
    description: 'Double Quarter Pounder with Large Fries & drink.',
    price: 1956.52,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4223f043caa67999c68805348a757abb.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-7',
    name: 'Medium Meal Double Quarter Pounder',
    description: 'Double Quarter Pounder with Medium Fries & drink.',
    price: 1869.57,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/7b8a190c6453f26714fe07bd5809829c.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-8',
    name: 'Regular Meal Double Quarter Pounder',
    description: 'Double Quarter Pounder with Regular Fries & drink.',
    price: 1739.13,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d5471d1174ba923446086bbfb647ec1d.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-9',
    name: 'Double Spicy McCrispy',
    description: 'Two spicy crispy chicken fillets layered with crisp leaf lettuce and mayonnaise on a sesame seed bun.',
    price: 1017.39,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/eb4a2e55b0f3036e04070d64a2273279.png?width=150&height=150',
    popular: true,
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-10',
    name: 'Large Meal Double Spicy McCrispy',
    description: 'Double Spicy McCrispy with Large Fries & Large Drink.',
    price: 1452.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/56efa1ef43c6961b4413f041629723b2.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-11',
    name: 'Medium Meal Double Spicy McCrispy',
    description: 'Double Spicy McCrispy with Medium Fries & Medium Drink.',
    price: 1365.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a6719918ef6e55612ee890a15470362e.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-12',
    name: 'Regular Meal Double Spicy McCrispy',
    description: 'Double Spicy McCrispy with Regular Fries & Regular Drink.',
    price: 1234.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/18352e815a4688ebb8cbb122656a47ca.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-13',
    name: 'Double Filet-o-Fish',
    description: 'Two tender white fish fillets with tartar sauce and melted cheese in a steamed bun.',
    price: 1086.96,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f5c7694acb1abdb174deba0baef2a69b.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-14',
    name: 'Large Meal Double Filet-o-Fish',
    description: 'Double Filet-o-Fish served with Large Fries & Large Drink.',
    price: 1521.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d40f9d78e63b8272c346f322eed3fdd4.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-15',
    name: 'Medium Meal Double Filet-o-Fish',
    description: 'Double Filet-o-Fish served with Medium Fries & Medium Drink.',
    price: 1434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4559cc9eafcff2402a97564880baa5d0.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },
  {
    id: 'mcd-dp-16',
    name: 'Regular Meal Double Filet-o-Fish',
    description: 'Double Filet-o-Fish served with Regular Fries & Regular Drink.',
    price: 1304.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/0fe07ff451808ddaaaa94b76067b6974.png?width=150&height=150',
    category: 'Double Patty Burgers'
  },

  // Share Bags Category
  {
    id: 'mcd-sb-1',
    name: 'Crispy Chicken Spicy 9 pc Bucket',
    description: '9pcs of juicy and tender white meat covered with a crispy spicy coating and fried to perfection!',
    price: 3347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/34c23c7ecc251d922ad4d5197927b4fb.png?width=150&height=150',
    category: 'Share Bags'
  },
  {
    id: 'mcd-sb-2',
    name: 'Budget Share Bag',
    description: 'Enjoy with 2 Hot N Crispy Burgers, 2 Spicy Chicken Burgers, 2 Medium Fries and 4 Regular Drinks.',
    price: 2121.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d30b01617ed6c728a057e04a8dd22822.png?width=150&height=150',
    popular: true,
    category: 'Share Bags'
  },
  {
    id: 'mcd-sb-3',
    name: 'Jumbo Share Bag',
    description: 'Get 2 Chicken Mac, 1 Spicy McCrispy, 1 McChicken, 2 of our World Famous Medium Fries and 4 Regular drinks.',
    price: 2991.30,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/586d76e3142d7d8e045ea0e9bb519753.png?width=150&height=150',
    popular: true,
    category: 'Share Bags'
  },

  // Happy Meals Category
  {
    id: 'mcd-hm-1',
    name: 'Happy Meal Chicken Burger with Toy',
    description: 'A tasty chicken burger with kid-sized World Famous Fries® and juice of your choice.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/477fd65732085c29966c4d2964e735b3.png?width=150&height=150',
    popular: true,
    category: 'Happy Meals'
  },
  {
    id: 'mcd-hm-2',
    name: 'Happy Meal 4pc Nuggets with Toy',
    description: 'Four tender Chicken McNuggets made with white meat with kid-sized World Famous Fries® and juice of your choice.',
    price: 782.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/50dc37e8e65b0e579a835dfcee5c936f.png?width=150&height=150',
    popular: true,
    category: 'Happy Meals'
  },
  {
    id: 'mcd-hm-3',
    name: 'Happy Meal Beef Burger with Toy',
    description: 'A juicy beef burger with kid-sized World Famous Fries® and a juice of your choice.',
    price: 765.22,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/5f622910f1792d4199622a5926a318e0.png?width=150&height=150',
    category: 'Happy Meals'
  },
  {
    id: 'mcd-hm-4',
    name: 'Happy Meal Cheese Burger with Toy',
    description: 'A combo of 100% pure beef with melted cheese in a soft bun, kid-sized Fries® and juice.',
    price: 826.09,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f7b490f99e6c07f925d7d31d5a145023.png?width=150&height=150',
    category: 'Happy Meals'
  },

  // Desserts Category
  {
    id: 'mcd-ds-1',
    name: 'Strawberry Custard Pie',
    description: 'Crispy golden crust filled with rich custard and sweet strawberry purée.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4a92033501d76d57ea4bd5fca53920b7.png?width=150&height=150',
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-2',
    name: 'Apple Pie',
    description: 'Crispy on the outside, deliciously hot and sweet on the inside, our Apple Pie is a McDonald’s classic.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/4f871e052bc5551c081fe1ff43ce97a9.png?width=150&height=150',
    popular: true,
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-3',
    name: 'McFlurry Oreo',
    description: 'Vanilla soft serve with OREO Cookies mixed in.',
    price: 582.61,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a47afbb0ca43ebc400c34574b466ccfe.png?width=150&height=150',
    popular: true,
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-4',
    name: 'McFlurry Lotus Biscoff',
    description: 'Creamy dessert of vanilla soft serve topped with Caramelized Lotus Biscuits Crumble!',
    price: 686.96,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/620611f8c0be09c2c22477a2bf47718d.png?width=150&height=150',
    popular: true,
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-5',
    name: 'McFlurry Oreo Fudge',
    description: 'Decadent combination of vanilla soft serve, hot fudge sauce and crunchy Oreo crumbles.',
    price: 600.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/474ca06b50b5605e112694a586cd2b44.png?width=150&height=150',
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-6',
    name: 'Sundae Hot Fudge',
    description: 'Vanilla soft serve smothered in rich chocolatey hot fudge sauce.',
    price: 495.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/c6f001c2ac0f37fe1509a570ec3b914a.png?width=150&height=150',
    popular: true,
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-7',
    name: 'Sundae Strawberry',
    description: 'Creamy vanilla soft serve topped with sliced strawberries in a sweet and tart strawberry sauce.',
    price: 495.65,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/31ecfec71b99fc756087e7728cd890d9.png?width=150&height=150',
    category: 'Desserts'
  },
  {
    id: 'mcd-ds-8',
    name: 'Sundae Plain',
    description: 'Classic creamy vanilla soft serve ice cream in a cup.',
    price: 373.91,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a8a183ef46392bd6e457a1d9e6b4ee33.png?width=150&height=150',
    category: 'Desserts'
  },

  // Beverages Category
  {
    id: 'mcd-bv-1',
    name: 'Large Vanilla Shake',
    description: 'A creamy, fresh milk and vanilla syrup shake so thick it hardly makes it up the straw.',
    price: 669.57,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d0ceee901129eb40aab182f914a39992.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-2',
    name: 'Large Chocolate Shake',
    description: 'A creamy, fresh milk and chocolate shake so thick it hardly makes it up the straw.',
    price: 669.57,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/6818d9cb87261a709d42867612833edd.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-3',
    name: 'Large Strawberry Shake',
    description: 'A creamy, fresh milk and strawberry syrup shake so thick it hardly makes it up the straw.',
    price: 669.57,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/023860021327583bbfbad10359db66b2.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-4',
    name: 'Large Coke 630 ml',
    description: 'There’s nothing like the world famous, thirst-quenching taste of Coca-Cola.',
    price: 304.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8822ec70840a001fe40bb339e4c356d0.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-5',
    name: 'Large Fanta 630 ml',
    description: 'Dazzling and cheerful, with that eye-opening orange taste.',
    price: 304.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/fadbc6bbefde778d21da299fd80ee247.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-6',
    name: 'Large Sprite 630 ml',
    description: 'It’s refreshing, with a delightful lemonade taste.',
    price: 304.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d104579c84f8ef0b473f8158de39067a.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-7',
    name: 'Large Coke Zero 630 ml',
    description: 'Great Coca-Cola taste with zero sugar and zero calories.',
    price: 304.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/9926fa7e877ba76582c333a0c3cd790c.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-8',
    name: 'McFloat Coke',
    description: 'Cool Down, Float Up! Dive into McFloat—a fizzy burst of Coke topped with rich, creamy soft serve.',
    price: 300.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/3ce77af62ebb5a79d94cbea247b4ff21.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-9',
    name: 'McFloat Fanta',
    description: 'Cool Down, Float Up! Dive into McFloat—a fizzy burst of Fanta topped with rich, creamy soft serve.',
    price: 300.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/ec8281c04c3c81aebf11e4cdc739e4f2.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-10',
    name: 'McFloat Sprite',
    description: 'Cool Down, Float Up! Dive into McFloat—a fizzy burst of Sprite topped with rich, creamy soft serve.',
    price: 300.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/f27d8229a576ca73d81ba92972b666c6.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-11',
    name: 'Orange Juice Tall',
    description: 'Enjoy fresh and 100% pure fruit juice in orange flavour.',
    price: 852.17,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/7f9c09087b48e92c51def917a5a1f1d9.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-12',
    name: 'Apple Juice Tall',
    description: 'Enjoy fresh and 100% pure fruit juice in apple flavour.',
    price: 721.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/32d4fe7adc1de438d81dc2df1cdeab3d.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-13',
    name: 'McFizz Strawberry',
    description: 'Refresh your day with McFizz Strawberry sparkler.',
    price: 300.00,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/a1f9d67c6fe35b34a0248e3a8f5415f5.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-14',
    name: 'Water (500ml)',
    description: 'Pure bottled mineral water.',
    price: 104.35,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/5bf12678656a3734fdf82a35efedd640.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-15',
    name: 'Tea',
    description: 'Enjoy a cup of our premium black boiled tea set to the perfect temperature.',
    price: 321.74,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/073b36e7edb8659dae146f2c90ae6263.png?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'mcd-bv-16',
    name: 'Nestea Cardamom',
    description: 'Cardamom flavored fragrant milk tea.',
    price: 347.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/e0c7201896adadc16d87497ef47b1d0e.png?width=150&height=150',
    category: 'Beverages'
  },

  // Fries & Sides Category
  {
    id: 'mcd-fs-1',
    name: 'Large Fries',
    description: 'These epic fries are crispy and golden on the outside and fluffy on the inside.',
    price: 434.78,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/465345bbf0eb2c93922a55995702e5df.png?width=150&height=150',
    popular: true,
    category: 'Fries & Sides'
  },

  // McCafe Treats Category
  {
    id: 'mcd-mc-1',
    name: 'Chocolate Chip Muffin',
    description: 'Rich chocolaty goodness filled with chunks of chocolate is just the thing you need with your tea or coffee.',
    price: 547.83,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/5fd9873b83c604be9b6ded0ab445fd90.png?width=150&height=150',
    category: 'McCafe Treats'
  },

  // Condiments Category
  {
    id: 'mcd-cd-1',
    name: 'Chili Mayonnaise Sauce',
    description: 'Chili Mayonnaise dip for your delight.',
    price: 43.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/06a6134d501ced0e7bd5595e40989934.png?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'mcd-cd-2',
    name: 'BBQ Mayo Sauce',
    description: 'BBQ Mayo dip to add a tangy touch.',
    price: 43.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/8f618e306166975b775153fa7dded1ee.png?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'mcd-cd-3',
    name: 'Garlic Mayonnaise Sauce',
    description: 'An all time classic garlic mayo dip!',
    price: 43.48,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/2d7c279070f92401250e02b29671dfc4.png?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'mcd-cd-4',
    name: 'Tartar Sauce',
    description: 'Tartar Sauce for a delicious bite.',
    price: 86.96,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/9d71a578919705c62cf1309185c0d623.png?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'mcd-cd-5',
    name: 'Mini Pita Bread',
    description: 'Toasted Pita Bread for sides.',
    price: 30.43,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/d85809e99793e7e9ea048bcfc361e0fc.png?width=150&height=150',
    category: 'Condiments'
  },
  {
    id: 'mcd-cd-6',
    name: 'Dijon Sauce',
    description: 'Gourmet Dijon mustard sauce to add flavour to your meal.',
    price: 86.96,
    image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/604631a852217f3b931966df5fa63e72.png?width=150&height=150',
    category: 'Condiments'
  },

  // McSavers Mix & Match Category
  {
    id: 'mcd-ms-1',
    name: 'McSavers Mix & Match',
    description: 'Customize and select your favorite value combinations.',
    price: 478.26,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/u5ya/product/6e74da23-ab77-49bb-82c1-c6c3452955fe.jpg?width=150&height=150',
    category: 'McSavers Mix & Match'
  }
];

export const MCDONALDS_RESTAURANT: Restaurant = {
  id: 'vflw',
  name: "McDonald's - F-9 Park",
  slug: 'mcdonalds-f9-park',
  image: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/841782a7d5c6cb751f0e274f744ed36c.png?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/menu-import-gateway-prd/regions/AS/chains/mcd_pakistan/086ac899e628eba2abed97c55d336333.png',
  rating: 4.8,
  reviewCount: '10000+',
  deliveryTime: 'From 20 min',
  priceRange: '$$$',
  cuisines: ['Burgers', 'Fast Food', 'Beverages', 'Desserts'],
  deliveryFee: 0,
  originalDeliveryFee: 149,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'Azaadi Deals available',
  dealVoucher: 'MCDONALDS',
  address: 'F-9 Park, Jinnah Avenue, Islamabad',
  menu: MCDONALDS_MENU
};
