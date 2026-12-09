import { Restaurant, MenuItem } from '../types';

export const DOMINOS_MENU: MenuItem[] = [
  // Buy 1 Free 1
  {
    id: 'dom-bogo-1',
    name: 'B1F1 - Regular Pizza',
    description: 'Buy 1 Regular Pizza get 1 Free Regular Pizza!',
    price: 75.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1581325674.jpg?width=300',
    popular: true,
    category: 'Buy 1 Free 1'
  },

  // Mac & Cheesy
  {
    id: 'dom-mc-1',
    name: 'Mac & Cheesy The OG',
    description: 'Your favourite Mac & Cheesy is back! Loaded with creamy mac & cheese, stretchy mozzarella and savoury seaweed flakes.',
    price: 18.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502427-parent/8affbd6a-1554-4e65-a7de-a5587a65d493.jpg?width=300',
    popular: true,
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-2',
    name: 'Mac & Cheesy Roasted Chicken Craft',
    description: 'Loaded build of creamy mac & cheese, stretchy mozzarella, crafted with herb-roasted shredded chicken, and savoury seaweed flakes.',
    price: 21.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502506-parent/d024345a-f8e8-43d2-afc7-49f0a8314895.jpg?width=300',
    popular: true,
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-3',
    name: 'Mac & Cheesy Truffle Chicken Stack',
    description: 'Loaded stack of creamy mac and cheese with stretchy mozzarella chicken sausages and mushrooms topped with creamy truffle sauce and savoury seaweed flakes',
    price: 22.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502514-parent/525ee2b3-ff55-48b7-a242-c91a397f591c.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-4',
    name: 'Mac & Cheesy The OG with Ultimate Sausage Crust',
    description: 'Your favourite Mac & Cheesy is back! Loaded with creamy mac & cheese, stretchy mozzarella and savoury seaweed flakes. Available for upgrade with Ultimate Sausage Crust.',
    price: 41.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502529-parent/abbe18db-e0c1-4d55-bb69-13ce45e3ed48.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-5',
    name: 'Mac & Cheesy Roasted Chicken Craft with Ultimate Sausage Crust',
    description: 'Loaded build of creamy mac and cheese with stretchy mozzarella crafted with herb-roasted shredded chicken and savoury seaweed flakes. Available for upgrade with Ultimate Sausage Crust.',
    price: 45.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502534-parent/b7e3e011-b547-4f94-88b6-8823da2bd1e8.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-6',
    name: 'Mac & Cheesy Truffle Chicken Stack with Ultimate Sausage Crust',
    description: 'Loaded stack of creamy mac and cheese, stretchy mozzarella, chicken sausages, mushrooms topped with creamy truffle sauce and savoury seaweed flakes. Available for upgrade with Ultimate Sausage Crust.',
    price: 47.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/2061502535-parent/4c360507-e7ad-4f8f-8ac7-77095fda17d7.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-7',
    name: 'Personal Mac & Cheesy Pizza with Drink (Can)',
    description: 'Personal Mac & Cheesy Pizza with Pepsi (Can)',
    price: 26.40,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/1997165006/6794a5c6-bde8-49e9-b3e3-03e5fa4ebc3c.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-8',
    name: 'Personal Mac & Cheesy Pizza with Mushroom Soup',
    description: 'Personal Mac & Cheesy Pizza with Soup',
    price: 26.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/1997165005/4bb20843-a342-40bc-a221-5e315cafa165.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-9',
    name: 'Regular Mac & Cheesy Pizza with Drink (1 Bottle)',
    description: 'Regular Mac & Cheesy Pizza with 1 Pepsi (Bottle)',
    price: 51.80,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/1997165010/0d8b7412-46fe-469d-8414-e1b7389da98c.jpg?width=300',
    category: 'Mac & Cheesy'
  },
  {
    id: 'dom-mc-10',
    name: 'Regular Mac & Cheesy Pizza with Drinks (2 Cans)',
    description: 'Regular Mac & Cheesy Pizza with 2 Pepsi (2 Cans)',
    price: 56.90,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/vendor/o6to/product/1997165011/b56ecf73-3632-441c-a6c8-e2c252fb99e1.jpg?width=300',
    category: 'Mac & Cheesy'
  },

  // BoxKu Offers
  {
    id: 'dom-bx-1',
    name: 'BoxKu Aloha Chicken',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1534923537/c2ce2b39-ae01-4aa0-b0c5-0e380705a785.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-2',
    name: 'BoxKu BBQ Chicken',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1534923541/d9d011da-8bbc-4f97-8df1-2aa07b843bd3.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-3',
    name: 'BoxKu Beef Pepperoni',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1534923546/38e50195-6e5c-4945-99ee-53537063dab9.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-4',
    name: 'BoxKu Chicken Pepperoni',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1534923547/ccc7e428-cfe5-4941-83f3-75ac5fd9599d.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-5',
    name: 'BoxKu Cheesebowl-cano',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 18.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1536859380/03d63450-1d37-4331-919a-ac1a0f3493c6.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-6',
    name: 'Boxku Simply Cheese',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1555556056/8dc30917-c3a0-411e-8f54-f4fd996d6c94.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-7',
    name: 'Boxku Tuna Temptation',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1555556069/2decd301-b489-4fa5-91a4-5ca15e18502c.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-8',
    name: 'Boxku Vegie Fiesta',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1555556075/d3ec80fa-c629-4740-b972-095f2996830c.jpg?width=300',
    category: 'BoxKu'
  },
  {
    id: 'dom-bx-9',
    name: 'Boxku Seafood Delight',
    description: '1 Personal Pizza (6") + 1 Mini sides',
    price: 16.35,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1555556090/8258040e-d8c5-44c3-b482-089d96191a18.jpg?width=300',
    category: 'BoxKu'
  },

  // Deals & Combos
  {
    id: 'dom-dl-1',
    name: '2 Pizza Deal - (Favourite)',
    description: '2 Pizza Deal',
    price: 68.17,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955370/0d98fffe-9ce9-4166-8878-8910b636c4fd.jpg?width=300',
    popular: true,
    category: 'Deals & Combos'
  },
  {
    id: 'dom-dl-2',
    name: '2 Pizza Deal - (Classic)',
    description: '2 Pizza Deal',
    price: 81.17,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955416/11019b30-e72c-409a-b77f-151dfb5f0872.jpg?width=300',
    category: 'Deals & Combos'
  },
  {
    id: 'dom-dl-3',
    name: '2 Pizza Deal (1st Class)',
    description: '2 Pizza Deal',
    price: 87.83,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955438/88020dd3-530b-42c0-9645-067c78bd0b1e.jpg?width=300',
    category: 'Deals & Combos'
  },
  {
    id: 'dom-dl-4',
    name: '3 Pizza Deal - Favourite',
    description: '3 Pizza Deal',
    price: 101.50,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955464/ea51a492-5cc7-4356-a408-6c5ea4a25f81.jpg?width=300',
    popular: true,
    category: 'Deals & Combos'
  },
  {
    id: 'dom-dl-5',
    name: '3 Pizza Deal - Classic',
    description: '3 Pizza Deal',
    price: 121.00,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955466/60753a5f-ee4c-44fb-8e89-a8d1eeb62f39.jpg?width=300',
    category: 'Deals & Combos'
  },
  {
    id: 'dom-dl-6',
    name: '3 Pizza Deal - 1st Class',
    description: '3 Pizza Deal',
    price: 131.00,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908955468/e8e08cc1-bd8f-4938-ae50-ebbbe6c60fcc.jpg?width=300',
    category: 'Deals & Combos'
  },

  // Pasta & Sides
  {
    id: 'dom-ps-1',
    name: 'Mushroom Soup with Garlic French Loaf',
    description: 'Creamy mushroom soup with aromatic Garlic French Loaf which makes a perfect pair for your meal.',
    price: 19.30,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1762747764/00729ff2-7b10-4354-ae64-18790395a77c.jpg?width=300',
    popular: true,
    category: 'Pasta & Sides'
  },
  {
    id: 'dom-ps-2',
    name: 'Pasta Chicken Combo at RM14.90',
    description: 'Spaghetti Chicken Bolognese with Drink',
    price: 22.24,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908314586/4f039110-22fa-4825-857e-186fc89ae0fe.jpg?width=300',
    category: 'Pasta & Sides'
  },
  {
    id: 'dom-ps-3',
    name: 'Pasta Beef Combo at RM15.90',
    description: 'Spaghetti Beef Bolognese with Drink',
    price: 23.73,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908314590/89d4567d-c573-41dc-a86a-07fedf5a7925.jpg?width=300',
    category: 'Pasta & Sides'
  },
  {
    id: 'dom-ps-4',
    name: 'Spaghetti Chicken Bolognese',
    description: 'Spaghetti bolognese chicken',
    price: 16.75,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/3019426/65b563d1-80bd-4f67-ace4-2967b0842cb8.jpg?width=300',
    category: 'Pasta & Sides'
  },
  {
    id: 'dom-ps-5',
    name: 'Spaghetti Beef Bolognese',
    description: 'Savory Beef Bolognese on al dente spaghetti.',
    price: 18.05,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1908314610/bdfb4eed-51e5-402e-86ad-95a975f065d8.jpg?width=300',
    category: 'Pasta & Sides'
  },

  // Pizza Puffs
  {
    id: 'dom-pp-1',
    name: 'Pizza Puff Loaded With Drink',
    description: 'Pizza Puff Loaded With Drink (Pepsi Can)',
    price: 18.40,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1942863800/9de846ca-77f9-4beb-8ab2-b19a6dd4fac8.jpg?width=300',
    category: 'Pizza Puffs'
  },
  {
    id: 'dom-pp-2',
    name: 'Double Combo Pizza Puff Loaded With 2 Drinks',
    description: '2 Pizza Puff Loaded With 2 Drinks (Pepsi Can)',
    price: 28.40,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1942863804/ccd4f717-662f-4ad7-a317-ab03f2368df6.jpg?width=300',
    category: 'Pizza Puffs'
  },
  {
    id: 'dom-pp-3',
    name: 'Pizza Puff Loaded Cheese',
    description: 'Level-up Cheese Lovers! Bite into a loaded puff with a rich molten flowing center, layered with melty mozzarella and tomato pizza sauce.',
    price: 15.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1944153557/2ce80107-79b1-4d00-bb8e-ccda7cb6410d.jpg?width=300',
    category: 'Pizza Puffs'
  },
  {
    id: 'dom-pp-4',
    name: 'Pizza Puff Loaded Chicken',
    description: 'Indulge into a loaded mix of chicken sausages and chicken pepperoni wrapped with melty mozzarella and tomato pizza sauce in a puff',
    price: 15.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1944153559/1252f4ce-ad64-47cf-9dfb-38e47efaa451.jpg?width=300',
    category: 'Pizza Puffs'
  },
  {
    id: 'dom-pp-5',
    name: 'Pizza Puff Loaded Beef',
    description: 'Bite into a loaded filling of ground beef and beef pepperoni smothered in smoky BBQ sauce wrapped in melted mozzarella in a puff.',
    price: 15.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1944153563/cea0c6ed-5248-446a-a7c3-26363f584a3f.jpg?width=300',
    category: 'Pizza Puffs'
  },

  // Pizzas
  {
    id: 'dom-pz-1',
    name: 'Aloha Chicken',
    description: '100% Mozzarella cheese with succulent shredded chicken & generous amounts of juicy pineapples. Surfs up',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068654.jpg?width=300',
    popular: true,
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-2',
    name: 'BBQ Chicken',
    description: 'BBQ lovers go-to with tender shredded chicken & fresh green peppers topped with smoky BBQ sauce',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921279.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-3',
    name: 'Chicken Pepperoni',
    description: 'The all time favorite with generous portions of chicken pepperoni & 100% mozzarella cheese',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068663.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-4',
    name: 'Beef Pepperoni',
    description: 'The all time favorite with generous portions of beef pepperoni & 100% mozzarella cheese',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068668.jpg?width=300',
    popular: true,
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-5',
    name: 'Simply Cheese',
    description: '100% Mozzarella cheese, parmesan cheese & oregano on our signature sauce',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068787.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-6',
    name: 'Tuna Temptation',
    description: 'More cheesy goodness with extra cheese sauce on juicy tuna & crab meat with creamy garlic butter flavor',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/1433866523.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-7',
    name: 'Flaming Tuna',
    description: 'Chunky tuna on spicy sambal sauce with fiery chilies. You are in for a spicy treat',
    price: 37.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/2418724-parent/35a915a1-ef00-4851-b0a4-fef61769abac.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-8',
    name: 'Seafood Delight',
    description: 'Our seafood specialty is overflowing with succulent crab meat, delicious tuna chunks, fresh onions & green pepper',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921275.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-9',
    name: 'Smoky Beef & Chick',
    description: 'Flavorful ground beef & chicken potpourri sausages on smoky BBQ sauce. Second slice? Of course',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921280.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-10',
    name: 'Vegie Galore',
    description: 'Party with a medley of fresh onions, green peppers, cherry tomatoes & mushrooms',
    price: 37.90,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/2418729-parent/be6c9ff0-7a47-4e97-b2be-57759b37a6be.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-11',
    name: 'Vegie Fiesta',
    description: 'Veggie-licious fiesta with juicy pineapples, mushrooms, fresh onions & green peppers!',
    price: 37.90,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921277.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-12',
    name: 'Super Cheese',
    description: 'Ultimate cheese goodness with 30% extra mozzarella cheese on creamy garlic butter top secret sauce',
    price: 41.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1471788755.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-13',
    name: 'Classified Chicken',
    description: 'Loaded with succulent shredded, fresh onions, green pepper & ripe olives. Truly delicious',
    price: 41.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068777.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-14',
    name: 'Chicken Feast Pepperoni',
    description: 'An extra chicken pepperoni, topped with more cheese sauce & sausages to satisfy your cravings',
    price: 41.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1471788959.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-15',
    name: 'Beef Feast Pepperoni',
    description: 'A beef lover must-have with extra cheesy beef pepperoni topped with more cheese sauce & ground beef',
    price: 41.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1469263581.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-16',
    name: 'Ultimate Hawaiian',
    description: 'Loads of delicious roasted chicken, shredded chicken juicy pineapples & fresh mushrooms on our brand new pizza',
    price: 45.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1486068790.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-17',
    name: 'Prawn Sensation',
    description: 'Loaded with 20% more prawns. Shrimply sensational!',
    price: 45.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/2418714.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-18',
    name: 'Extravaganza',
    description: 'Loaded with 50% more ground beef & 100% more sausages & fresh greens. Extraordinary flavors guaranteed',
    price: 43.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921284.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-19',
    name: 'Signature Quattro Beef',
    description: '4-in-1 goodness with loaded beef pepperoni, aloha chicken, prawn sensation & simply cheese with mushrooms',
    price: 43.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/743564956.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-20',
    name: 'Signature Quattro Chicken',
    description: '4-in-1 goodness loaded with chicken pepperoni, aloha chicken, prawn sensation & simply cheese with mushrooms',
    price: 43.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/products/743564970.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-21',
    name: 'Smoky Pepperoni Mushroom',
    description: 'Loaded with 50% more beef pepperoni & 100% more mushrooms on smoky BBQ sauce. Go on, get a slice',
    price: 43.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921286.jpg?width=300',
    category: 'Pizzas'
  },
  {
    id: 'dom-pz-22',
    name: 'Chicken Confidential',
    description: 'Cheese lover favorite with more cheese sauce on creamy garlic butter flavor with roasted & shredded chicken',
    price: 43.80,
    image: 'https://foodpanda.dhmedia.io/image/fd-my/Products/1447921291.jpg?width=300',
    category: 'Pizzas'
  },

  // Specials & Thick Crunch
  {
    id: 'dom-sp-1',
    name: 'Personal Pizza with Drink Combo',
    description: 'Personal Pizza with Drink Can',
    price: 22.38,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1907814424/153584d8-af32-4d8f-beda-1f5c2d372249.jpg?width=300',
    category: 'Specials & Thick Crunch'
  },
  {
    id: 'dom-sp-2',
    name: 'Personal Pizza with Mushroom Soup Combo',
    description: 'Personal Pizza with Mushroom Soup',
    price: 24.88,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1907814436/7e4e0653-3ee1-4498-a196-e9bd5b8aa247.jpg?width=300',
    category: 'Specials & Thick Crunch'
  },
  {
    id: 'dom-sp-3',
    name: 'Thick Crunch Cheesy Pepperoni (Beef)',
    description: 'The NEW Thick Crunch Cheesy Pepperoni, a new Pizza indulgent experience with airy and fluffy dough, topped with delicious and indulgent cheesy pepperoni with a Thick & Crunchy red cheddar crust.',
    price: 50.00,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1922294375/2988ff17-5738-403d-ae07-6c66fe94b0ba.jpg?width=300',
    category: 'Specials & Thick Crunch'
  },
  {
    id: 'dom-sp-4',
    name: 'Thick Crunch Aloha Salsa',
    description: 'NEW Dominos Thick Crunch Aloha Salsa, a new Pizza indulgent experience with airy and fluffy dough, topped with delicious and indulgent Aloha chicken drizzled with salsa sauce with a Thick & Crunchy red cheddar crust.',
    price: 50.00,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1922294377/a73b8eaa-1f9c-4d03-a631-a97fce2333e2.jpg?width=300',
    category: 'Specials & Thick Crunch'
  },
  {
    id: 'dom-sp-5',
    name: 'Thick Crunch Mac & Cheese',
    description: 'NEW Dominos Thick Crunch Mac & Cheese, a new Pizza indulgent experience with airy and fluffy dough, topped with delicious and indulgent Mac & Cheese with a Thick & Crunchy red cheddar crust.',
    price: 50.00,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1922294384/4a955e15-cbd9-49bf-932e-7b2e77804a4f.jpg?width=300',
    category: 'Specials & Thick Crunch'
  },

  // Cheese Volcano
  {
    id: 'dom-cv-1',
    name: 'Cheese Volcano Classified Chicken (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 64.94,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491068/127cc043-3646-4b81-b876-4185d7376f5a.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-2',
    name: 'Cheese Volcano Super Cheese (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 64.94,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491069/90ad1518-afef-4c3c-8639-636e733bfa9b.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-3',
    name: 'Cheese Volcano Tuna Temptation (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 58.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491067/a797a598-e155-4a74-aa9b-0c2b149b4c47.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-4',
    name: 'Cheese Volcano Beef Pepperoni (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 58.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491066/a6e6c0de-ff35-493a-8f0a-5fcde38e6ea9.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-5',
    name: 'Cheese Volcano Chicken Pepperoni (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 58.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491065/2b26bed7-c394-4d06-9c84-72bc40964404.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-6',
    name: 'Cheese Volcano Aloha Chicken (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 58.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491064/011e0ece-ee2e-4eae-93f0-74d4e78019e1.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-7',
    name: 'Cheese Volcano Extravaganzza (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 68.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491070/0dc39e38-d9dc-4446-8b3d-2cfdef7a82c3.jpg?width=300',
    category: 'Cheese Volcano'
  },
  {
    id: 'dom-cv-8',
    name: 'Cheese Volcano Chicken Confidential (Large)',
    description: 'THE ULTIMATE hot liquid cheese center that is perfect for dipping is now available in ALL DOMINO S Pizza Flavours.',
    price: 68.69,
    image: 'https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/o6to/product/1904491071/475a17e7-c5d4-41bd-9e4e-467847d4e50a.jpg?width=300',
    category: 'Cheese Volcano'
  }
];

export const DOMINOS_RESTAURANT: Restaurant = {
  id: 'cb0hc',
  name: "Domino's Pizza",
  slug: 'dominos-pizza-kuala-lumpur',
  image: 'https://foodpanda.dhmedia.io/image/fd-my/LH/cb0hc-listing.jpg?width=400&height=225',
  logo: 'https://images.deliveryhero.io/image/fd-my/my-logos/cb0hc-logo.jpg',
  rating: 4.8,
  reviewCount: '12000+',
  deliveryTime: '20-30 min',
  priceRange: '$$',
  cuisines: ['Pizza', 'Italian', 'Fast Food'],
  deliveryFee: 0,
  originalDeliveryFee: 159,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  address: 'Kuala Lumpur',
  menu: DOMINOS_MENU
};
