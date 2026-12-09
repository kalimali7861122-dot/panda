import { Restaurant, MenuItem } from '../types';

export const PAPA_JOHNS_MENU: MenuItem[] = [
  // 1. Popular
  {
    id: 'pj-pop-1',
    name: 'Delicious Deal (Medium Pizza)',
    description: 'Enjoy a medium classic pizza with your choice of topping and Papa John\'s signature fresh dough.',
    price: 1099,
    originalPrice: 1399,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220',
    popular: true,
    options: [
      {
        name: 'Flavor Choice',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Cheese Pizza', price: 0 },
          { name: 'Spicy Chicken Ranch (Premium)', price: 150 },
          { name: 'Malai Boti (Premium)', price: 150 }
        ]
      },
      {
        name: 'Crust Style',
        choices: [
          { name: 'Original Hand-Tossed', price: 0 },
          { name: 'Crispy Thin Crust', price: 0 },
          { name: 'Cheesy Stuffed Crust', price: 250 }
        ]
      }
    ]
  },
  {
    id: 'pj-pop-2',
    name: 'Good 2 Go Deal',
    description: '1 Classic Medium Pizza with two chilled 350ml soft drinks. Ideal for two!',
    price: 1449,
    originalPrice: 1750,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220',
    popular: true,
    options: [
      {
        name: 'Flavor Choice',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 }
        ]
      },
      {
        name: 'Drink Selection',
        choices: [
          { name: '2x Coca-Cola (350ml)', price: 0 },
          { name: '2x Sprite (350ml)', price: 0 },
          { name: '1x Coke & 1x Sprite (350ml)', price: 0 },
          { name: '2x Fanta (350ml)', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-pop-3',
    name: 'Tandoori Chicken Pizza',
    description: 'Spicy chicken, green chilies, green peppers, and red onions layered over rich tandoori sauce on freshly tossed dough.',
    price: 1199,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220',
    popular: true,
    spicy: true,
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 },
          { name: 'Feast (16 Inch XXL)', price: 1300 }
        ]
      },
      {
        name: 'Crust',
        choices: [
          { name: 'Original Hand-Tossed', price: 0 },
          { name: 'Crispy Thin Crust', price: 0 },
          { name: 'Cheesy Stuffed Crust', price: 250 }
        ]
      }
    ]
  },
  {
    id: 'pj-pop-4',
    name: 'Spicy Chicken Ranch Pizza',
    description: 'Spicy chicken, jalapeños, crisp green peppers, sweet golden corn, and red onions with creamy ranch drizzle on a pizza sauce base.',
    price: 1299,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220',
    popular: true,
    spicy: true,
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -450 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },
  {
    id: 'pj-pop-5',
    name: 'Block Buster Deal',
    description: '1 Classic Large Pizza with a 1.5-Litre chilled soft drink. The crowd pleaser!',
    price: 1999,
    originalPrice: 2450,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220',
    popular: true,
    options: [
      {
        name: 'Pizza Flavor',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Fajita Chicken (Premium)', price: 200 },
          { name: 'Chicken Supreme Super Loaded', price: 350 }
        ]
      },
      {
        name: 'Drink 1.5L',
        choices: [
          { name: 'Coca-Cola (1.5L)', price: 0 },
          { name: 'Sprite (1.5L)', price: 0 },
          { name: 'Fanta (1.5L)', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-pop-6',
    name: 'Lit Box Deal',
    description: '1 Small Pizza, 4 Chicken Poppers, 1 Signature Special Garlic Dip, and 1 chilled 350ml Drink.',
    price: 849,
    originalPrice: 1050,
    category: 'Popular',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220',
    popular: true,
    options: [
      {
        name: 'Small Pizza Choice',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Cheese Pizza', price: 0 },
          { name: 'Garden Special', price: 0 }
        ]
      },
      {
        name: 'Drink 350ml',
        choices: [
          { name: 'Coca-Cola (350ml)', price: 0 },
          { name: 'Sprite (350ml)', price: 0 }
        ]
      }
    ]
  },

  // 2. Delicious Deals
  {
    id: 'pj-del-1',
    name: 'Delicious Deal Medium',
    description: 'Enjoy a medium classic pizza with your choice of topping on oven-fresh hand-tossed crust.',
    price: 1099,
    originalPrice: 1399,
    category: 'Delicious Deals',
    popular: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220',
    options: [
      {
        name: 'Flavor Choice',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Cheese Pizza', price: 0 }
        ]
      },
      {
        name: 'Crust',
        choices: [
          { name: 'Hand Tossed', price: 0 },
          { name: 'Thin Crust', price: 0 },
          { name: 'Cheese Stuffed Crust', price: 250 }
        ]
      }
    ]
  },
  {
    id: 'pj-del-2',
    name: 'Delicious Deal Large',
    description: 'Enjoy a large classic pizza with your choice of fresh gourmet toppings and rich mozzarella.',
    price: 1699,
    originalPrice: 2199,
    category: 'Delicious Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/be3fbaab-087a-49d4-a099-54dac2f1fdc6.jpg?width=220&height=220',
    options: [
      {
        name: 'Flavor Choice',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Chipotle Hot', price: 0 },
          { name: 'Cheese Pizza', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-del-3',
    name: 'Bundle Deal Medium',
    description: 'Features 1 Medium Pizza, two 350 ml soft drinks, and 2 pieces of oven-baked Cheesy Garlic Bread.',
    price: 1599,
    originalPrice: 1950,
    category: 'Delicious Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220',
    options: [
      {
        name: 'Medium Pizza Flavor',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-del-4',
    name: 'Bundle Deal Large',
    description: 'Includes 1 Large Pizza, a 1.5L chilled drink, and 4 pieces of golden Cheesy Garlic Bread.',
    price: 2399,
    originalPrice: 2899,
    category: 'Delicious Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220',
    options: [
      {
        name: 'Large Pizza Flavor',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Spicy Buffalo Ranch', price: 0 },
          { name: 'Garden Special', price: 0 }
        ]
      }
    ]
  },

  // 3. Exclusive Deals
  {
    id: 'pj-exc-1',
    name: 'Good 2 Go',
    description: 'A classic medium pizza paired with two 350 ml chilled soft drinks.',
    price: 1449,
    originalPrice: 1750,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220'
  },
  {
    id: 'pj-exc-2',
    name: 'Block Buster',
    description: 'A classic large pizza with a 1.5-liter soft drink.',
    price: 1999,
    originalPrice: 2450,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220'
  },
  {
    id: 'pj-exc-3',
    name: 'Still Single Deal',
    description: 'Includes 1 Small Pizza (8") and 1 chilled 350ml soft drink.',
    price: 699,
    originalPrice: 850,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/94367698/d4631e58-6bee-4a7c-9c86-80a659c497b5.jpg?width=220&height=220',
    options: [
      {
        name: 'Flavor',
        choices: [
          { name: 'Tandoori Chicken', price: 0 },
          { name: 'Smokey Tikka', price: 0 },
          { name: 'Garden Special', price: 0 },
          { name: 'Cheese Pizza', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-exc-4',
    name: 'Papadias Deal',
    description: '1 Oven-fresh crispy Papadias with your choice of drink and signature dipping sauce.',
    price: 799,
    originalPrice: 950,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=220&height=220',
    options: [
      {
        name: 'Papadia Flavor',
        choices: [
          { name: 'Italian Sausage & Pepperoni', price: 0 },
          { name: 'Spicy Chicken Ranch', price: 0 },
          { name: 'BBQ Chicken', price: 0 }
        ]
      },
      {
        name: 'Dip Choice',
        choices: [
          { name: "Papa's Special Garlic Dip", price: 0 },
          { name: 'Ranch Dip', price: 0 },
          { name: 'Spicy Buffalo Dip', price: 0 }
        ]
      }
    ]
  },
  {
    id: 'pj-exc-5',
    name: 'Better 2 Gether',
    description: 'Two classic medium pizzas with a 1.5-liter soft drink.',
    price: 2499,
    originalPrice: 2899,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220'
  },
  {
    id: 'pj-exc-6',
    name: 'Classic Duo',
    description: 'Two large classic pizzas and one 1.5L soft drink for the ultimate pizza party.',
    price: 3499,
    originalPrice: 4200,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220'
  },
  {
    id: 'pj-exc-7',
    name: '16-Inch Feast',
    description: 'A gigantic 16" XXL party pizza with a flavor of your choice and a 1.5-liter soft drink.',
    price: 2899,
    originalPrice: 3400,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/85789897/cb5238e0-b7f7-497b-9c7e-f151156d5d70.jpg?width=220&height=220'
  },
  {
    id: 'pj-exc-8',
    name: 'Double Munch',
    description: 'Two small 8" pizzas of your choice. Perfect for snacking!',
    price: 1199,
    originalPrice: 1400,
    category: 'Exclusive Deals',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220'
  },

  // 4. Kids Meal
  {
    id: 'pj-km-1',
    name: 'Kids 6" Cheese Pizza',
    description: 'A 6-inch cheese pizza with pure mozzarella and mild pizza sauce base, crafted just for kids.',
    price: 449,
    category: 'Kids Meal',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126516.jpg?width=220&height=220'
  },
  {
    id: 'pj-km-2',
    name: 'Chicken Poppers & Potato Wedges',
    description: '4 pieces of Chicken Poppers and golden crispy Potato Wedges, served with fruit juice and choice of dip.',
    price: 499,
    category: 'Kids Meal',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-km-3',
    name: 'Kids Meal 2 (Pizza + Juice + Dip)',
    description: 'Kids 6" Pizza with Nestle Fruit Juice & special sweet tomato dipping sauce.',
    price: 549,
    category: 'Kids Meal',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126516.jpg?width=220&height=220'
  },
  {
    id: 'pj-km-4',
    name: 'Kids Meal 3 (Poppers + Wedges + Drink)',
    description: '4 Chicken Poppers + Golden Wedges + Free Small Soft Drink and dipping sauce.',
    price: 529,
    category: 'Kids Meal',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },

  // 5. Classic Pizza
  {
    id: 'pj-cls-1',
    name: 'Tandoori Chicken',
    description: 'Features spicy chicken, green chilies, green peppers, and onions on a tandoori pizza sauce base.',
    price: 1199,
    category: 'Classic Pizza',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-2',
    name: 'Spicy Buffalo Ranch',
    description: 'Sliced chicken poppers, green peppers, onions, mushrooms, tomatoes, and ranch drizzle on a buffalo sauce base.',
    price: 1199,
    category: 'Classic Pizza',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-3',
    name: 'Garden Special',
    description: 'Green peppers, button mushrooms, onions, ripe tomatoes, black olives, and Italian seasonings on fresh pizza sauce base.',
    price: 1099,
    category: 'Classic Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98456875.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -450 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 600 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-4',
    name: 'Chipotle Hot',
    description: 'Chipotle marinated chicken, onions, green peppers, jalapeños, and chipotle sauce drizzle on a cheese mayo base.',
    price: 1199,
    category: 'Classic Pizza',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126501.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-5',
    name: 'Smokey Tikka',
    description: 'Smokey tikka chicken chunks and sweet diced onions on an authentic smokey tikka sauce base.',
    price: 1199,
    category: 'Classic Pizza',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179154-parent/0de29e97-c943-484f-b9ae-52923e138b90.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-6',
    name: 'Cheese Pizza',
    description: 'A simple yet delicious 100% genuine mozzarella cheese blend on vine-ripened tomato pizza sauce.',
    price: 999,
    category: 'Classic Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126516.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -400 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 550 }
        ]
      }
    ]
  },
  {
    id: 'pj-cls-7',
    name: 'Hot Popper Ranch',
    description: 'Sliced Tandoori Chicken Poppers, Jalapenos, Green Peppers, Onions, Buffalo Sauce Drizzle on a Ranch Sauce Base with Red Chilli Flakes.',
    price: 1249,
    category: 'Classic Pizza',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -500 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 650 }
        ]
      }
    ]
  },

  // 6. Premium Flavours
  {
    id: 'pj-prem-1',
    name: 'Malai Boti Pizza',
    description: 'Tender marinated chicken malai boti, sliced onions, capsicum, and creamy white garlic herb swirl on rich mozzarella.',
    price: 1349,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -550 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 700 }
        ]
      }
    ]
  },
  {
    id: 'pj-prem-2',
    name: 'Sriracha Fusion',
    description: 'Fiery sriracha seasoned chicken, red paprika flakes, crisp green peppers, onions, jalapenos, and sriracha chili drizzle.',
    price: 1349,
    category: 'Premium Flavours',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Small (8 Inch)', price: -550 },
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 700 }
        ]
      }
    ]
  },
  {
    id: 'pj-prem-3',
    name: 'Spicy Chicken Ranch',
    description: 'Spicy chicken, jalapenos, green pepper, corn, onions with ranch drizzle on a pizza sauce base.',
    price: 1299,
    category: 'Premium Flavours',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-4',
    name: 'Creamy Tikka',
    description: 'Extra creamy tikka spiced chicken, onions, capsicum, button mushrooms, and signature garlic butter drizzle.',
    price: 1349,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/179154-parent/0de29e97-c943-484f-b9ae-52923e138b90.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-5',
    name: 'Fajita Chicken',
    description: 'Fajita seasoned chicken strips, roasted onions, sweet corn, green pepper, and cool ranch drizzle.',
    price: 1299,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/fd-pk/products/126501.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-6',
    name: 'Chicken BBQ Ranch',
    description: 'Grilled chicken, mushrooms, onions, and smoky BBQ sauce drizzle on a ranch sauce base.',
    price: 1349,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/be3fbaab-087a-49d4-a099-54dac2f1fdc6.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-7',
    name: 'Chicken Mughlai',
    description: 'Mughlai chicken, onions, green peppers, and creamy white drizzle on a hot Mughlai sauce base.',
    price: 1349,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-8',
    name: 'Chicken Shawarma',
    description: 'Spicy chicken with cheese, onion, green pepper, tomato & gherkins, finished with Shawarma sauce drizzle.',
    price: 1349,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-9',
    name: 'Peri Peri Chicken',
    description: 'Peri Peri Chicken, Onion, Green Pepper, Jalapenos, PERI PERI Sauce Drizzle on a Cheese Mayo Base.',
    price: 1349,
    category: 'Premium Flavours',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220'
  },
  {
    id: 'pj-prem-10',
    name: 'Chicken Club Ranch',
    description: 'Tender chicken popper slices, crisp bacon bits, tomatoes, onions, mozzarella and buttermilk ranch swirl.',
    price: 1399,
    category: 'Premium Flavours',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100705594/25ba883e-a47a-45fa-8a18-480237777302.jpg?width=220&height=220'
  },

  // 7. Overloaded Pizza
  {
    id: 'pj-ovr-1',
    name: 'Overload Supreme Pizza',
    description: 'Includes red sauce, mushrooms, chicken tikka, malai boti, sausages, olives, and a double layer of cheese.',
    price: 1599,
    category: 'Overloaded Pizza',
    popular: true,
    image: 'https://images.deliveryhero.io/image/fd-pk/products/2306585.jpg?width=220&height=220',
    options: [
      {
        name: 'Size',
        choices: [
          { name: 'Medium (10 Inch)', price: 0 },
          { name: 'Large (12 Inch)', price: 750 }
        ]
      }
    ]
  },
  {
    id: 'pj-ovr-2',
    name: 'Chicken Supreme Super Loaded',
    description: 'An overloaded chicken supreme pizza packed with 3 varieties of chicken, roasted veggies, and extra mozzarella.',
    price: 1599,
    category: 'Overloaded Pizza',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=220&height=220'
  },
  {
    id: 'pj-ovr-3',
    name: 'Chicken Shawarma Super Loaded',
    description: 'An overloaded chicken shawarma pizza loaded to the brim with double spiced shawarma chicken, gherkins, onions, and double garlic tahini swirl.',
    price: 1599,
    category: 'Overloaded Pizza',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98453412.jpg?width=220&height=220'
  },

  // 8. Papadias
  {
    id: 'pj-pap-1',
    name: 'Italian Papadia',
    description: 'Folded flatbread pizza sandwich stuffed with Italian salami, pepperoni, mozzarella, and pizza sauce.',
    price: 649,
    category: 'Papadias',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=220&height=220'
  },
  {
    id: 'pj-pap-2',
    name: 'BBQ Chicken Papadia',
    description: 'Folded flatbread with grilled chicken, bacon bits, onions, mozzarella, and smoky BBQ sauce.',
    price: 649,
    category: 'Papadias',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=220&height=220'
  },
  {
    id: 'pj-pap-3',
    name: 'Spicy Chicken Ranch Papadia',
    description: 'Folded flatbread with spicy chicken, jalapenos, onions, cheese, and creamy ranch sauce.',
    price: 649,
    category: 'Papadias',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98455460.jpg?width=220&height=220'
  },

  // 9. Sides & Starters
  {
    id: 'pj-side-1',
    name: 'Cheesy Garlic Bread (4 Pcs)',
    description: 'Freshly baked bread topped with garlic butter and melted mozzarella cheese.',
    price: 399,
    category: 'Sides & Starters',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/101584180/0efba2d7-4d13-48bc-b8bd-45279c3af4bb.jpg?width=220&height=220'
  },
  {
    id: 'pj-side-2',
    name: 'Garlic Parmesan Breadsticks (4 Pcs)',
    description: 'Oven-fresh breadsticks brushed with garlic butter and sprinkled with parmesan cheese.',
    price: 349,
    category: 'Sides & Starters',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-side-3',
    name: 'Tandoori Poppers (10 Pcs)',
    description: '10 crispy coated tandoori seasoned whole chicken breast chunks, served with your choice of dip.',
    price: 650,
    category: 'Sides & Starters',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-side-4',
    name: 'Spicy Buffalo Wings (6 Pcs)',
    description: 'Oven-baked crispy wings tossed in authentic fiery buffalo hot sauce.',
    price: 699,
    category: 'Sides & Starters',
    spicy: true,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-side-5',
    name: 'Potato Wedges',
    description: 'Thick-cut crispy potato wedges seasoned with herbs and sea salt.',
    price: 349,
    category: 'Sides & Starters',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },

  // 10. Special Dips
  {
    id: 'pj-dip-1',
    name: "Papa's Special Garlic Dip",
    description: "The iconic, legendary rich and savory creamy garlic dipping sauce from Papa John's.",
    price: 110,
    category: 'Special Dips',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-dip-2',
    name: 'Special Ranch Dip',
    description: 'Cool and creamy buttermilk ranch with fresh garden herbs.',
    price: 110,
    category: 'Special Dips',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },
  {
    id: 'pj-dip-3',
    name: 'Spicy Buffalo Dip',
    description: 'Tangy and fiery hot buffalo dipping sauce.',
    price: 110,
    category: 'Special Dips',
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/100700330/0fd46d0a-30d1-4ff3-b5ac-0bff14f58dd4.jpg?width=220&height=220'
  },

  // 11. Beverages & Desserts
  {
    id: 'pj-bev-1',
    name: 'Coca-Cola - 1.5 Litre',
    description: 'Carbonated soft drink that refreshes your palate with every slice.',
    price: 260,
    category: 'Beverages & Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/12027446.jpg?width=220&height=220'
  },
  {
    id: 'pj-bev-2',
    name: 'Coca-Cola - 350ml Can',
    description: 'Chilled 350ml can of Coca-Cola.',
    price: 140,
    category: 'Beverages & Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/12027446.jpg?width=220&height=220'
  },
  {
    id: 'pj-bev-3',
    name: 'Sprite - 1.5 Litre',
    description: 'Crisp, lemon-lime sparkling refreshing soda.',
    price: 260,
    category: 'Beverages & Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/LH/12027446.jpg?width=220&height=220'
  },
  {
    id: 'pj-bev-4',
    name: 'Chocolate Lava Cake',
    description: 'Warm, decadent rich chocolate cake with a molten chocolate center.',
    price: 449,
    category: 'Beverages & Desserts',
    image: 'https://images.deliveryhero.io/image/fd-pk/Products/98507007.jpg?width=220&height=220'
  }
];

export const PAPA_JOHNS_RESTAURANT: Restaurant = {
  id: 'papajohns-pk',
  name: "Papa John's Pizza",
  slug: 'papa-johns-pizza',
  image: 'https://images.deliveryhero.io/image/global-menu-service/FP_PK/vendor/s3mm/product/52235850/4b6417d9-3914-4871-9f7e-4431914bd32d.jpg?width=400&height=225',
  logo: 'https://pbs.twimg.com/profile_images/1938574123401146368/94CxeMMl_400x400.jpg',
  rating: 4.7,
  reviewCount: '5000+',
  deliveryTime: '25-35 min',
  priceRange: '$$',
  cuisines: ['Pizza', 'Fast Food', 'Italian'],
  deliveryFee: 0,
  originalDeliveryFee: 149,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'Delicious Deal RM 1099',
  dealVoucher: 'PAPAJOHNS',
  address: 'Bukit Bintang / KLCC, Kuala Lumpur',
  city: 'Kuala Lumpur',
  menu: PAPA_JOHNS_MENU
};
