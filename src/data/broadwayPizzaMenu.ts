import { Restaurant, MenuItem } from '../types';

export const BROADWAY_PIZZA_MENU: MenuItem[] = [
  // Popular Category
  {
    id: 'bway-pop-1',
    name: 'Crazy Doubles (2 Large Pizza)',
    description: '2 Large Pizzas with choice of your favorite crusts and gourmet toppings.',
    price: 2798,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'bway-pop-2',
    name: 'Personal Box',
    description: 'Small Pizza, Crinkle Fries 100GM, 3 Pieces Garlic Breads, 1 dip',
    price: 699,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'bway-pop-3',
    name: 'Crazy Doubles (2 Medium Pizza)',
    description: '2 Medium Pizzas with rich mozzarella and signature Broadway sauces.',
    price: 1998,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'bway-pop-4',
    name: 'Exclusive Deal 2 Small Pizza',
    description: '2 Small Pizza, 6 Pieces Garlic Bread',
    price: 1049,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'bway-pop-5',
    name: 'Exclusive 20 Inch Pizza Slice',
    description: 'Enjoy 20 inch Pizza Slice of Your Choice',
    price: 649,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/85789897/cb5238e0-b7f7-497b-9c7e-f151156d5d70.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },
  {
    id: 'bway-pop-6',
    name: 'Tarzan Tikka',
    description: 'Chicken tikka, onions, marinara and mozzarella',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179154-parent/0de29e97-c943-484f-b9ae-52923e138b90.jpg?width=220&height=220',
    popular: true,
    category: 'Popular'
  },

  // Buy 1 Get 1 Free Category
  {
    id: 'bway-bogo-1',
    name: 'Buy 1 Get 1 Free Medium Pizza',
    description: 'Get 2 Medium Pizzas for the price of 1',
    price: 1349,
    originalPrice: 2698,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/be3fbaab-087a-49d4-a099-54dac2f1fdc6.jpg?width=150&height=150',
    popular: true,
    category: 'Buy 1 Get 1 Free'
  },

  // Azadi Deals & Discounts Category
  {
    id: 'bway-az-1',
    name: 'Azaadi Deal Small Pizza',
    description: 'Enjoy any Small Pizza of Your Choice',
    price: 549,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/94367698/d4631e58-6bee-4a7c-9c86-80a659c497b5.jpg?width=150&height=150',
    category: 'Azadi Deals & Discounts'
  },
  {
    id: 'bway-az-2',
    name: 'Exclusive 20 Inch Pizza Slice',
    description: 'Enjoy 20 inch Pizza Slice of Your Choice',
    price: 649,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/85789897/cb5238e0-b7f7-497b-9c7e-f151156d5d70.jpg?width=150&height=150',
    category: 'Azadi Deals & Discounts'
  },
  {
    id: 'bway-az-3',
    name: 'Exclusive Deal 2 Small Pizza',
    description: '2 Small Pizza, 6 Pieces Garlic Bread',
    price: 1049,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=150&height=150',
    category: 'Azadi Deals & Discounts'
  },

  // Pepsi Strong Deals Category
  {
    id: 'bway-pep-1',
    name: 'Pepsi Strong Deal 1',
    description: 'Medium Pizza, 2 Small Drinks',
    price: 1349,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/10265559/69b66d7f-b6fa-410f-8680-7b9d87d7f798.jpg?width=150&height=150',
    category: 'Pepsi Strong Deals'
  },

  // Crazy Doubles Category
  {
    id: 'bway-cd-1',
    name: 'Crazy Doubles (2 Medium Pizza)',
    description: '2 Medium Pizzas with signature Broadway crusts and premium toppings.',
    price: 1998,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=150&height=150',
    category: 'Crazy Doubles'
  },
  {
    id: 'bway-cd-2',
    name: 'Crazy Doubles (2 Large Pizza)',
    description: '2 Large Pizzas with choice of savory sauce bases and rich cheeses.',
    price: 2798,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=150&height=150',
    category: 'Crazy Doubles'
  },

  // Exclusive Deals Category
  {
    id: 'bway-ed-1',
    name: 'Exclusive Deal 2',
    description: 'Medium Pizza, 3 Pieces Garlic Bread, Lava Cake, 2 Dips',
    price: 1699,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/16447732/e861d5fd-7b93-491d-9fc2-8e4b736ddb14.jpg?width=150&height=150',
    category: 'Exclusive Deals'
  },
  {
    id: 'bway-ed-2',
    name: 'Exclusive Deal 4',
    description: 'Large Pizza, 6 Pieces Garlic Bread, Lava Cake, 2 Dips',
    price: 2099,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/89274874/42b32bb0-c4f3-47ff-b12a-cabfc73a1434.jpg?width=150&height=150',
    category: 'Exclusive Deals'
  },
  {
    id: 'bway-ed-3',
    name: 'Sandwich Deal',
    description: 'Select any sandwich from our square or mighty sandwich range.',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/10265555/ba189aba-7db6-44b0-a1ff-48c573afa644.jpg?width=150&height=150',
    category: 'Exclusive Deals'
  },
  {
    id: 'bway-ed-4',
    name: 'Calzone Deal',
    description: 'Select any calzone of your choice. Chicken or Kebab Zone',
    price: 549,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/10265557/7cfc4c97-778e-42d3-b257-e04ca629626c.jpg?width=150&height=150',
    category: 'Exclusive Deals'
  },
  {
    id: 'bway-ed-5',
    name: 'Pasta Deal',
    description: 'Select any creamy pasta from: Spicy Garlic Ranch Pasta, BBQ Ranch Pasta or Smokey Joes Pasta',
    price: 599,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/8384292.jpg?width=150&height=150',
    category: 'Exclusive Deals'
  },

  // Combo Box Category
  {
    id: 'bway-cb-1',
    name: 'Personal Box',
    description: 'Small Pizza, Crinkle Fries 100GM, 3 Pieces Garlic Breads, 1 dip',
    price: 699,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=150&height=150',
    category: 'Combo Box'
  },
  {
    id: 'bway-cb-2',
    name: 'Slice Box',
    description: '20 Inch Pizza Slice, Crinkle Fries 100GM, 3 Pieces Garlic Breads, 1 dip',
    price: 899,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700331/386f1c8b-045b-4ff0-ac16-9cb5e2b0924b.jpg?width=150&height=150',
    category: 'Combo Box'
  },

  // Starters Category
  {
    id: 'bway-st-1',
    name: 'Value Pasta',
    description: 'Garlic Pasta',
    price: 399,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700322/0ffef0eb-4782-48d8-b1d0-a475e1cb91ff.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-2',
    name: 'Pizza Roll',
    description: 'Chicken Mughlai, Garlic Ranch Sauce, Mozzarella, Onions, Capsicums Tomatoes, Jalapenos',
    price: 399,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700323/55a6bfba-1308-43ae-a662-72e69194b5fd.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-3',
    name: 'Garlic Bread',
    description: '6 Pieces of freshly baked crispy garlic bread.',
    price: 399,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/233710/198edeec-fc7e-4d51-ad56-336ce223e420.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-4',
    name: 'Mozzarella Breads',
    description: '6 Pieces baked bread with golden melted mozzarella cheese on top.',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/477004/2d25ca22-1530-4922-be2b-274b9b41859b.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-5',
    name: 'Chicken Mega Bites',
    description: '6 Pieces of crispy seasoned tender chicken mega bites.',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/18218103/2e9f3a80-81f5-4bbd-83d0-4dfe1e8c4996.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-6',
    name: 'Crinkle Fries (200 grams)',
    description: 'Oven Baked crispy crinkle cut golden fries.',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700315/e96a1940-bc8c-4ae6-abca-5aa087a8f5ab.jpg?width=150&height=150',
    category: 'Starters'
  },
  {
    id: 'bway-st-7',
    name: 'Starter Box',
    description: '3 Pieces Chicken Megabites, Crinkle Fries 100GM, 3 Pcs Wings, 3 Pcs Garlic Breads',
    price: 799,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700321/fea6747e-c69e-4970-9033-a60e28f1ab4b.jpg?width=150&height=150',
    category: 'Starters'
  },

  // Chicken Wings Category
  {
    id: 'bway-cw-1',
    name: 'Choice of Wings',
    description: '6 Piece Chicken Wings of your choice (BBQ, Hot & Spicy, or Honey Mustard)',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/6abbcdd1-0f10-4419-936a-04d2607dc1ce.jpg?width=150&height=150',
    category: 'Chicken Wings'
  },

  // Broadway Calzone Category
  {
    id: 'bway-cal-1',
    name: 'Kebab Zone',
    description: 'Chapli Kebab, Chicken Seekh Kebab, Chicken Mughlai, Tomatoes, Capsicum, Arabic Ranch Sauce.',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/6901543/990a76f7-6159-4504-8f5c-7b4fdd8d7fa9.jpg?width=150&height=150',
    category: 'Broadway Calzone'
  },
  {
    id: 'bway-cal-2',
    name: 'Chicken Zone',
    description: 'Chicken Tikka, Chicken Seekh Kebab, Chicken Sausages, Jalapenos, Garlic Ranch Sauce, Capsicum.',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/6901544/d16f972a-1a30-46c9-8f2a-d2fa2a4faa13.jpg?width=150&height=150',
    category: 'Broadway Calzone'
  },

  // Square Oven Baked Sandwiches Category
  {
    id: 'bway-sw-1',
    name: 'Square Smokey Joes Sandwich',
    description: 'Tender smoked chicken layered with classic sauce fresh mushrooms briny olives crisp cucumber and cool iceberg lettuce on a square oven baked bread',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/30182150/335b4eac-3d6c-45a4-a104-156fb198542b.jpg?width=150&height=150',
    category: 'Square Oven Baked Sandwiches'
  },
  {
    id: 'bway-sw-2',
    name: 'Square South Western Sandwich',
    description: 'Chicken Tikka, garlic ranch sauce, iceberg, cucumber, jalapenos, tomatoes',
    price: 599,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/30182151/ec521a9d-41ee-47c1-849d-051401e422c6.jpg?width=150&height=150',
    category: 'Square Oven Baked Sandwiches'
  },
  {
    id: 'bway-sw-3',
    name: 'Square Zesty Habanero Sandwich',
    description: 'Buffalo chicken, spicy habanero sauce, cucumber, jalapeno, ice berg, tomatoes',
    price: 599,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/30182154/92c8ca2c-9692-475f-a630-48ca1e1be102.jpg?width=150&height=150',
    category: 'Square Oven Baked Sandwiches'
  },

  // Gourmet Flavors Category
  {
    id: 'bway-gm-1',
    name: 'Chicago Bold Fold',
    description: 'Beef pepperoni, marinara and mozzarella',
    price: 528,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179150-parent/bcdf0716-0d44-4d6e-a537-74e9c5e1974b.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-2',
    name: 'Dancing Fajita',
    description: 'Chicken fajita, onions, green peppers, jalapenos, marinara and mozzarella',
    price: 528,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179151-parent/8bb3e296-41fa-441d-991e-014f2f729d6b.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-3',
    name: 'Tarzan Tikka',
    description: 'Chicken tikka, onions, marinara and mozzarella',
    price: 499,
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179154-parent/0de29e97-c943-484f-b9ae-52923e138b90.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-4',
    name: 'All Cheese',
    description: 'All about cheese Experience the goodness of mozzarella and cheddar cheese in every bite',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/359291-parent/fd5a97ab-61ed-40b1-9bb8-04bc2fb130a5.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-5',
    name: 'All Veggie',
    description: 'Green peppers, onions, mushrooms, jalapeno, tomatoes and olives',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/359292-parent/25a6927b-7561-4943-9070-2ec6d279067b.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-6',
    name: 'MegaBite Surprise',
    description: 'MegaBite Chicken Chunks, Capsicum, Onion, Marinara, Mozzarella',
    price: 528,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/16244620-parent/f846e989-cdf7-4e38-b29a-84b772b5786d.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-7',
    name: 'Mughlai Beast',
    description: 'Chicken Mughlai, Onion & Mozzarella jalapeno ranch sauce',
    price: 499,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/86775858-parent/13e863e8-7a82-497e-84be-8ddb48850012.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-8',
    name: 'Phantom',
    description: 'Chicken Tikka, chicken sausage, chicken seekh kabab, green peppers, onions, jalapeno, olives and marinara mozarella',
    price: 528,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/359294-parent/57c8c52f-85d7-4592-bda2-d3324c8f57cb.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },
  {
    id: 'bway-gm-9',
    name: 'Creamy Supreme',
    description: 'Creamy Supreme Pizza with rich secret sauce and premium toppings',
    price: 1699,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/102172208/fa39e735-3019-41c8-8e1e-102f6d8f9a68.jpg?width=150&height=150',
    category: 'Gourmet Flavors'
  },

  // Royale flavor Category
  {
    id: 'bway-rf-1',
    name: 'West Side Garlic',
    description: 'Chicken tikka, garlic ranch sauce, mushrooms, tomatoes and mozzarella',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179152-parent/e82a1968-6ba3-4e61-8b9b-33e1b7bed272.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-2',
    name: 'Wicked Blend',
    description: 'Chicken Tikka , Chicken Fajita, Smoked Chicken, Onions, Mushrooms, Green Peppers, Olives, marinara and mozzarella',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179148-parent/fd120a2c-bb09-4674-a42f-c6a0d25e674f.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-3',
    name: 'Mamma Mia Classic',
    description: 'Smoked Chicken, Beef Pepperoni, Onions, Green Peppers, Mushrooms, Olives, marinara and mozzarella',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179149-parent/02540a15-d902-4aa4-bc93-e60cb3523c68.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-4',
    name: 'Godspell Beef Load',
    description: 'Beef pepperoni, beef sausages, mushrooms, green peppers, onions, black olives, marinara and mozzarella',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179155-parent/68943f34-f2de-4653-a72b-2113a9fd40f4.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-5',
    name: 'Gypsy Euro',
    description: 'Chicken sausage, smoked chicken, olive, green pepper, mushroom and tomatoes',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/1674067-parent/e150dff6-b54a-414e-bc1e-f68af6e87583.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-6',
    name: 'Arabic Ranch',
    description: 'An appetizing Trio of Chicken Mughlai, Chicken Arabic Kebap, Chicken Seekh Kebap along with veggies, mozzarella and topped with mouthwatering Arabic Ranch Sauce',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/1765683-parent/60f6baf7-3b02-4fcb-8c00-bba7e713ae8e.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-7',
    name: 'Habanero Kick',
    description: 'Buffalo Chicken, Capsicum, Onions, Tomatoes, Cilantro, Habanero Sauce, Marinara, Mozzarella and topped with mouthwatering spicy Habanero Sauce',
    price: 538,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/2191150-parent/3c9024bd-0a11-43c9-a29c-f311df5ca731.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-8',
    name: 'Jamaican Bbq',
    description: 'Buffalo Chicken, Green Tikka, Sweet Corns, Green Onions, Jalapenos ,BBQ Ranch Sauce And Mozzarella',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/9278894-parent/edd7092d-e148-433a-8cfd-860ab8e54b1a.jpg?width=150&height=150',
    category: 'Royale flavor'
  },
  {
    id: 'bway-rf-9',
    name: 'Kabab Pro Max',
    description: 'Juicy Kebabs Topped Mozzarella, Fresh Veggies, Drizzled with Arabic Ranch & Stuffed with Saucy Kabab Crust',
    price: 538,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/99132119-parent/79f06a56-27d6-4f70-8e45-ca6709eb4259.jpg?width=150&height=150',
    category: 'Royale flavor'
  },

  // Kids Meal Category
  {
    id: 'bway-km-1',
    name: 'Kiddy Meal',
    description: '8 Inch Star Pizza, Slice Juice, Kids Puzzle',
    price: 549,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/20401421/869f0707-0393-4c4a-8af4-c25d03b3bdb7.jpg?width=150&height=150',
    category: 'Kids Meal'
  },
  {
    id: 'bway-km-2',
    name: 'Kids Chick N Fries',
    description: '3 Pieces Megabites, 100GM Crinkle Fries, Slice Juice, Kids Puzzle',
    price: 549,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100697000/3c627919-d269-4767-b1da-83a34e8a56ea.jpg?width=150&height=150',
    category: 'Kids Meal'
  },

  // Pastas Category
  {
    id: 'bway-pas-1',
    name: 'BBQ Ranch Pasta',
    description: 'Chicken Tikka, Olives, BBQ Ranch Sauce, Mozzarella Cheese',
    price: 649,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/1000751/1803dcee-23ed-4efb-905b-c8e992fe08e5.jpg?width=150&height=150',
    category: 'Pastas'
  },
  {
    id: 'bway-pas-2',
    name: 'Spicy Garlic Ranch Pasta',
    description: 'Chicken Fajita, Jalapenos, Garlic Ranch Sauce, Mozzarella Cheese',
    price: 649,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/1000753/4138ed9f-1fa7-472d-a1a2-8abc440a0549.jpg?width=150&height=150',
    category: 'Pastas'
  },
  {
    id: 'bway-pas-3',
    name: "Smokey Joe's Pasta",
    description: 'Chicken Sausage, Mushrooms, classic sauce and Mozzarella Cheese',
    price: 649,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/2191232.jpg?width=150&height=150',
    category: 'Pastas'
  },

  // Dessert Category
  {
    id: 'bway-des-1',
    name: 'Chocolate Lava Cake',
    description: 'Lava Inside! Rich molten chocolate center baked to perfection.',
    price: 399,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/2090541/0cbe8c38-4a9f-4640-9d79-f4df7c7427b3.jpg?width=150&height=150',
    category: 'Dessert'
  },
  {
    id: 'bway-des-2',
    name: 'Chocolate Bread',
    description: '6 Pieces of oven-baked bread drizzled with rich chocolate glaze.',
    price: 399,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700324/88146a46-4e48-4efa-8d5b-b7f6fe555cc1.jpg?width=150&height=150',
    category: 'Dessert'
  },

  // Dipping Sauce Category
  {
    id: 'bway-dip-1',
    name: 'BBQ Ranch Sauce',
    description: 'Sweet, smoky and tangy!',
    price: 59,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/359296/5b3a52e9-2523-48ec-8154-ddf0593e87ac.jpg?width=150&height=150',
    category: 'Dipping Sauce'
  },
  {
    id: 'bway-dip-2',
    name: 'Garlic Mayo Ranch',
    description: 'Creamy Mayo and Subtle Garlic Flavor!',
    price: 59,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/2101092/c105a620-cace-4158-a40a-4cc0ca482a43.jpg?width=150&height=150',
    category: 'Dipping Sauce'
  },
  {
    id: 'bway-dip-3',
    name: 'Jalapeno Ranch',
    description: 'Spicy, creamy mayo mixed with tangy Jalapeno peppers',
    price: 59,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/2101093/42943bb0-b405-46b1-955b-efaa37b97c13.jpg?width=150&height=150',
    category: 'Dipping Sauce'
  },
  {
    id: 'bway-dip-4',
    name: 'Spicy Habanero Sauce',
    description: 'Spicy!',
    price: 59,
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/2933822/dfcc7a2f-67c9-46c4-b543-4f6d798fdb3b.jpg?width=150&height=150',
    category: 'Dipping Sauce'
  },

  // Beverages Category
  {
    id: 'bway-bev-1',
    name: '7up - 345 ml',
    description: '7up 345 ml',
    price: 149,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972819/e9997fe5-fc83-4385-9eea-9b58a16bbc8f.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-2',
    name: 'Mirinda - 345 ml',
    description: 'Mirinda 345 ml',
    price: 149,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972820/87a1ba75-d555-40fb-a077-88ad7866defc.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-3',
    name: 'Pepsi - 345 ml',
    description: 'Pepsi 345 ml',
    price: 149,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972821/f464937b-ce23-4bf4-bd71-21399e84dbd8.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-4',
    name: 'Pepsi - 1 Litre',
    description: 'Pepsi 1 Litre',
    price: 299,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972822/e7462b72-e22b-4ce1-818e-6703c89bcae3.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-5',
    name: '7up - 1 Litre',
    description: '7up 1 Litre',
    price: 299,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972823/7b9b3d97-1515-49b3-930f-68396ccc728a.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-6',
    name: 'Mirinda - 1 Litre',
    description: 'Mirinda 1 Litre',
    price: 299,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/14972824/93b50d2a-3e5c-46ed-9e45-ec669cc30dda.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-7',
    name: 'Mountain Dew - 1 Litre',
    description: 'Mountain Dew 1 Litre',
    price: 299,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/17110288/1b9cbf0b-b228-4b52-9a9a-a44962157451.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-8',
    name: 'Mineral Water - Small',
    description: 'Mineral Water Small',
    price: 89,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/55867102/679c8d74-a4d7-453b-a3e5-8c2ec1fa1109.jpg?width=150&height=150',
    category: 'Beverages'
  },
  {
    id: 'bway-bev-9',
    name: 'Mineral Water - Large',
    description: 'Mineral Water Large',
    price: 179,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/55867106/f9f70761-d22d-4e08-a775-ced09d3f0a64.jpg?width=150&height=150',
    category: 'Beverages'
  }
];

export const BROADWAY_PIZZA_RESTAURANT: Restaurant = {
  id: 's3mm',
  name: 'Broadway Pizza',
  slug: 'broadway-pizza-islamabad',
  image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=400&height=225',
  logo: '/icon.jpg',
  rating: 4.6,
  reviewCount: '3000+',
  deliveryTime: 'From 25 min',
  priceRange: '$$',
  cuisines: ['Pizza', 'Fast Food', 'Pasta', 'Italian'],
  deliveryFee: 0,
  originalDeliveryFee: 99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'Buy 1 get 1 free',
  dealVoucher: 'BWAYBOGO',
  address: 'F-6 / F-7 Super Market, Islamabad',
  menu: BROADWAY_PIZZA_MENU
};
