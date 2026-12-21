import { Restaurant, MenuItem } from '../types';

export const JOLLIBEE_MENU: MenuItem[] = [
  // Dip-Dip & Dunk
  {
    id: 'jb-1',
    name: '2pc Dip-Dip & Dunk Chickenjoy® Meal',
    description: 'Tom Yum sauce for the tang, Popping Candy for the pop. One dip, one dunk, zero sharing. Get 2pc Chickenjoy®, XL Fries and a reg drink with Dip-Dip & Dunk!',
    price: 28.90,
    category: 'Dip-Dip & Dunk',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/71a256460f6e52bed526fd2513b41aa5.jpg?width=128&height=128'
  },
  {
    id: 'jb-2',
    name: 'Dip-Dip & Dunk Duo Meal',
    description: '1pc Chickenjoy®, 3pc Tenders, Dip-Dip & Dunk with Tom Yum sauce and Popping Candy, XL Fries and a reg drink. No picking sides, just dips and dunks!',
    price: 30.90,
    category: 'Dip-Dip & Dunk',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/670714f5aa7817905cdfa988275a3753.jpg?width=128&height=128'
  },
  {
    id: 'jb-3',
    name: '5pc Tenders Dip-Dip & Dunk Meal',
    description: '5pc Tenders, XL Fries, a reg drink and Dip-Dip & Dunk. Tom Yum sauce meets Popping Candy, and suddenly, everything looks dunkable.',
    price: 28.90,
    category: 'Dip-Dip & Dunk',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e7071df54de0de55a42a943a1ff161c6.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-4',
    name: '3pc Dip-Dip & Dunk Chickenjoy® Meal',
    description: '3pc Chickenjoy®, XL Fries, a reg drink, tangy Tom Yum sauce and a burst of fun Popping Candy. Dip into one, dunk into the other. Questions later!',
    price: 33.90,
    category: 'Dip-Dip & Dunk',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/99dee1e9652ac256dd56a081c761aa07.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-5',
    name: '5pc Dip-Dip & Dunk Chickenjoy® Bucket',
    description: '5pc Chickenjoy®, 2 Dip-Dip & Dunk, 2 XL Fries and 2 reg drinks. Get your Tom Yum sauce fix and a little Popping Candy surprise. A feast this good, who gets the last piece?',
    price: 55.90,
    category: 'Dip-Dip & Dunk',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/06c3925c048f1cacfd5b018526e9b8eb.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-6',
    name: '9pc Dip-Dip & Dunk Chickenjoy® Bucket',
    description: '9pc Chickenjoy®, 3 Dip-Dip & Dunk, 3 XL Fries and 4 reg drinks. Tom Yum sauce meets Popping Candy. Group feast, questionable table manners, zero regrets.',
    price: 92.90,
    category: 'Dip-Dip & Dunk',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/35c978e97b53ea59ea5bdf8164a7887d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-7',
    name: 'Dip-Dip & Dunk (Tom Yum Sauce & Popping Candy)',
    description: 'Dip into Tom Yum sauce, dunk into Popping Candy. Talk about a tasty plot twist.',
    price: 11.00,
    category: 'Dip-Dip & Dunk',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5297eb09923cb4e017af66dac1775073.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-8',
    name: 'XL Fries',
    description: 'Fries this good deserve a proper dip and dunk. Grab a generous serving of crispy golden fries and get ready for the ultimate experience.',
    price: 8.90,
    category: 'Dip-Dip & Dunk',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9678860f9169c2233eb1d9d0c0f42be9.jpg?width=187.5&height=187.5'
  },

  // Chicken Spaghetti
  {
    id: 'jb-9',
    name: 'Chicken Spaghetti',
    description: 'Spaghetti now comes with chicken. Sweet, saucy, squiggly and ready to be twirled, slurped and enjoyed your way.',
    price: 12.50,
    category: 'Chicken Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/0429bacb941bec52d0df0d8388d5f2d9.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-10',
    name: 'Spicy Chicken Spaghetti',
    description: 'Chicken in your spaghetti, spice in the mix. Get twirling with sweet-style sauce, savoury chicken and a kick of heat.',
    price: 12.50,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/0cc67b74a4ba09d153f997ddf5605ab3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-11',
    name: 'Chicken Spaghetti Meal',
    description: 'The squiggly favourite now comes with chicken! Dig into sweet-style Chicken Spaghetti with savoury chicken, served with a drink.',
    price: 15.50,
    category: 'Chicken Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fd1d1f3ab2664b2eb2c97c730d63cc24.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-12',
    name: 'Spicy Chicken Spaghetti Meal',
    description: 'The classic gets a chicken-y, spicy twist. Dig into Spicy Chicken Spaghetti with savoury chicken, served with a drink.',
    price: 15.50,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/cd3933ec70c56d41c6747f6d0474018f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-13',
    name: '1pc Chickenjoy® with Chicken Spaghetti Meal',
    description: 'Chicken meets chicken in the best way. Get 1pc Chickenjoy® with gravy, Chicken Spaghetti and a drink.',
    price: 21.90,
    category: 'Chicken Spaghetti',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/98529f0b02d01adeb33ca9b8cc465586.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-14',
    name: '1pc Chickenjoy® with Spicy Chicken Spaghetti Meal',
    description: 'Double the chicken, with a little heat. Enjoy 1pc Chickenjoy® with gravy, Spicy Chicken Spaghetti and a drink.',
    price: 21.90,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3a4e532df4fed3b0ba254e32e12c90da.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-15',
    name: '2pc Chickenjoy® with Chicken Spaghetti Meal',
    description: 'Spaghetti now comes with chicken. So go all in! Enjoy 2pc Chickenjoy® with gravy, Chicken Spaghetti and a drink.',
    price: 27.90,
    category: 'Chicken Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/1650642037cdfebfe52b06fb8cfb4346.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-16',
    name: '2pc Chickenjoy® with Spicy Chicken Spaghetti Meal',
    description: 'More chicken. More spice. More fun. Get 2pc Chickenjoy® with gravy, Spicy Chicken Spaghetti and a drink.',
    price: 27.90,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fa3c2b8b9df672763dae6483e6cbe204.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-17',
    name: '3pc Chickenjoy® with Chicken Spaghetti Meal',
    description: 'You came for the chicken. Might as well commit. 3pc Chickenjoy® with gravy, Chicken Spaghetti and a drink.',
    price: 33.50,
    category: 'Chicken Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/a00fe3a604ce1213298b7d68e1c876da.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-18',
    name: '3pc Chickenjoy® with Spicy Chicken Spaghetti Meal',
    description: 'You like chicken. You like spice. We did the math. 3pc Chickenjoy® with gravy, Spicy Chicken Spaghetti and a drink.',
    price: 33.50,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/66819485f82037b19e48f6a5ad15c08e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-19',
    name: 'Chicken Spaghetti with Cheesy Yumburger Meal',
    description: 'Get Chicken Spaghetti and a Cheesy Yumburger. Both favourites together, plus a drink.',
    price: 23.90,
    category: 'Chicken Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fd723d37c1c28f6a298b2c7de8a45962.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-20',
    name: 'Spicy Chicken Spaghetti with Cheesy Yumburger Meal',
    description: 'The classic has a spicy chicken counterpart. Enjoy Spicy Chicken Spaghetti with a Cheesy Yumburger and a drink.',
    price: 23.90,
    category: 'Chicken Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/1895745784527ed41c1cf16d5628235a.jpg?width=187.5&height=187.5'
  },

  // Jolly Spaghetti (Beef)
  {
    id: 'jb-21',
    name: 'Jolly Spaghetti (Beef)',
    description: 'Sweet-style, beefy and gloriously squiggly. Grab a fork and get twirling with classic Jolly Spaghetti.',
    price: 12.50,
    category: 'Jolly Spaghetti',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5b1cbaf508d5be8ecec4b55a845a7c29.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-22',
    name: 'Jolly Spicy Spaghetti (Beef)',
    description: 'For those who like their squiggles with some spice. Dig into Jolly Spicy Spaghetti!',
    price: 12.50,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c05c80fd04702dce8267a1c31375d6cf.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-23',
    name: 'Jolly Spaghetti Meal',
    description: 'Twirl into the classic! Sweet-style Jolly Spaghetti with savoury beef, served with a drink for a plateful of squiggly fun.',
    price: 15.50,
    category: 'Jolly Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5417021fab750e50b29452191f0ee3c8.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-24',
    name: 'Jolly Spicy Spaghetti Meal',
    description: 'Sweet meets spicy in every squiggly bite. Dig into Jolly Spicy Spaghetti with savoury beef, plus a drink.',
    price: 15.50,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e69b9d9cac5d269b5bdf42e449288c44.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-25',
    name: '1pc Chickenjoy® with Jolly Spaghetti Meal',
    description: 'A Jollibee perfect pair that needs no introduction: 1pc Chickenjoy® with gravy, Jolly Spaghetti with savoury beef and a drink.',
    price: 21.90,
    category: 'Jolly Spaghetti',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c9947746058993964ee2a38c7e68aa7e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-26',
    name: '1pc Chickenjoy® with Jolly Spicy Spaghetti Meal',
    description: 'Give your Chickenjoy® a spicy sidekick! 1pc Chickenjoy® with gravy, Jolly Spicy Spaghetti with savoury beef and a drink.',
    price: 21.90,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ce7a933f77711abffc926da293c713f7.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-27',
    name: '2pc Chickenjoy® with Jolly Spaghetti Meal',
    description: 'Two crispy Chickenjoy® with gravy. Add one plate of Jolly Spaghetti with savoury beef and a drink, and you’re officially going all in.',
    price: 27.90,
    category: 'Jolly Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4574febd7e1c825c92f21f3d22367e93.jpeg?width=187.5&height=187.5'
  },
  {
    id: 'jb-28',
    name: '2pc Chickenjoy® with Jolly Spicy Spaghetti Meal',
    description: 'Double up on the crispy, turn up the heat on the spaghetti. Get 2pc Chickenjoy® with gravy, Jolly Spicy Spaghetti with savoury beef and a drink.',
    price: 27.90,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/26cc6576be9652c389a6f44e74148a19.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-29',
    name: '3pc Chickenjoy® with Jolly Spaghetti Meal',
    description: 'When you’re hungry, don’t hold back. Go for 3pc Chickenjoy® with gravy, sweet-style Jolly Spaghetti with savoury beef and a drink.',
    price: 33.50,
    category: 'Jolly Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3ee395c240a2be4dcb2d650255639678.jpeg?width=187.5&height=187.5'
  },
  {
    id: 'jb-30',
    name: '3pc Chickenjoy® with Jolly Spicy Spaghetti Meal',
    description: 'Crispy, spicy and seriously stacked. Get 3pc Chickenjoy® with gravy, Jolly Spicy Spaghetti with savoury beef and a drink.',
    price: 33.50,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/53035aaba0428b0583a537c5680e4dc2.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-31',
    name: 'Jolly Spaghetti with Cheesy Yumburger Meal',
    description: 'One meal, two Jollibee favourites. Enjoy classic Jolly Spaghetti with savoury beef alongside a Cheesy Yumburger and a drink.',
    price: 23.90,
    category: 'Jolly Spaghetti',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9ada82b810fe47b507addbe30ac79ee5.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-32',
    name: 'Jolly Spicy Spaghetti with Cheesy Yumburger Meal',
    description: 'When you want your spaghetti with a kick and your burger with cheese. Jolly Spicy Spaghetti, a Cheesy Yumburger and a drink, sorted.',
    price: 23.90,
    category: 'Jolly Spaghetti',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/95ec9b8aa4f8048144da146d331a5a4b.jpg?width=187.5&height=187.5'
  },

  // Chickenjoy®
  {
    id: 'jb-33',
    name: '1pc ChickenJoy Meal w/Rice',
    description: '1pc Chickenjoy® served with steamed rice, gravy and a drink.',
    price: 17.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/b14c54711ea285f549a671cb44fd7296.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-34',
    name: '2pc ChickenJoy Meal w/Rice',
    description: '2pc Chickenjoy® served with steamed rice, gravy and a drink.',
    price: 22.90,
    category: 'Chickenjoy®',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e0f29ed6661e0390111fb2df2b7e1b44.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-35',
    name: '2pc ChickenJoy Meal w/2 side',
    description: '2pc Chickenjoy® served with 2 sides, gravy and a drink.',
    price: 22.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ec8453a881d0c0ecad63e52dd6a4d200.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-36',
    name: '3pc ChickenJoy Meal w/2 side',
    description: '3pc Chickenjoy® served with 2 sides, gravy and a drink.',
    price: 27.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/25885756109e82cadfc2f33374d53d3a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-37',
    name: 'Bucket Meal 5pc',
    description: '5pc Chickenjoy® Bucket Meal for sharing.',
    price: 46.90,
    category: 'Chickenjoy®',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/df5afe44fbe229d2e2dc0376d08f7953.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-38',
    name: 'Bucket Meal 9pc',
    description: '9pc Chickenjoy® Bucket Meal for family and friends.',
    price: 71.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8be61c3112e3a33796bf102b6407d154.jpeg?width=187.5&height=187.5'
  },
  {
    id: 'jb-39',
    name: 'Bucket Meal 12pc',
    description: '12pc Chickenjoy® Bucket Meal feast.',
    price: 89.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fca27dec2442d991469257a2b7c445a3.jpeg?width=187.5&height=187.5'
  },
  {
    id: 'jb-40',
    name: '2pc ChickenJoy',
    description: '2pc crispylicious, juicylicious Chickenjoy® with gravy.',
    price: 19.50,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/559080380f9fb894eb04b494643635d5.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-41',
    name: '3pc ChickenJoy',
    description: '3pc crispylicious, juicylicious Chickenjoy® with gravy.',
    price: 25.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/911cb1f558eddf3adfd3c16e1b0b5880.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-42',
    name: 'Chickenjoy 5pc',
    description: '5pc Chickenjoy® bucket.',
    price: 37.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e0a60befbf3a08f21d5bb1eeaf82dba0.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-43',
    name: 'Chickenjoy 9pc*',
    description: '9pc Chickenjoy® bucket.',
    price: 61.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d82057a9a9f507647a0abbacb1d0fc60.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-44',
    name: 'Chickenjoy 12pc',
    description: '12pc Chickenjoy® bucket.',
    price: 79.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5334b956cd2ac7d950c401011fe0d404.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-45',
    name: '2pc ChickenJoy Meal w/Burger Steak',
    description: '2pc Chickenjoy® paired with Burger Steak, rice and a drink.',
    price: 29.50,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/74df0feb9c6d5ced7257a95b8af14c6e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-46',
    name: '1pc ChickenJoy Meal w/Burger Steak',
    description: '1pc Chickenjoy® paired with Burger Steak, rice and a drink.',
    price: 22.90,
    category: 'Chickenjoy®',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c1186668e7723c8d237bae1db49ccc5b.jpg?width=187.5&height=187.5'
  },

  // Tenders, Nuggets & Sausage
  {
    id: 'jb-47',
    name: '3pc Chicken Tenders Meal',
    description: '3pc Chicken Tenders served with fries and a drink.',
    price: 18.50,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/1e351a4a7dbdd336c83db5acf1812c5b.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-48',
    name: 'Chicken Tenders 3pc',
    description: '3pc golden crispy Chicken Tenders.',
    price: 13.90,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fbebcb4d376d0282bd99385449794c95.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-49',
    name: '6pc Nuggets',
    description: '6pc crispy golden Chicken Nuggets.',
    price: 13.90,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/b9f1468289348070150f6b9679c1e0cc.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-50',
    name: '6pc Chicken Nugget Meal',
    description: '6pc Chicken Nuggets served with fries and a drink.',
    price: 18.50,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9529495265b18595117d5e4f9b7cb9fb.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-51',
    name: '9pc Nuggets',
    description: '9pc crispy golden Chicken Nuggets.',
    price: 18.90,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3128e4b361822ca244f0b8a02584803a.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-52',
    name: '9pc Chicken Nugget Meal',
    description: '9pc Chicken Nuggets served with fries and a drink.',
    price: 23.90,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/0af73c21b499595f9dcdbffb0e817ee6.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-53',
    name: 'Classic Jolly Sausage Meal',
    description: 'Classic Jolly Sausage served with fries and a drink.',
    price: 20.50,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e12ea9cd387d2171bff9ad6842a74c80.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-54',
    name: 'Classic Jolly Sausage',
    description: 'Classic Jolly Sausage.',
    price: 14.90,
    category: 'Tenders & Nuggets',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8bd188e0436b4c1a567db941dc82696f.jpg?width=187.5&height=187.5'
  },

  // Burgers & Sandwiches
  {
    id: 'jb-55',
    name: 'Cheesy Yumburger Meal',
    description: 'Cheesy Yumburger served with fries and a drink.',
    price: 13.90,
    category: 'Burgers & Sandwiches',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/79e8269d81b6863c35cdb3829bd24862.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-56',
    name: 'Double Cheesy Yumburger Meal',
    description: 'Double Cheesy Yumburger served with fries and a drink.',
    price: 19.90,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f054d0c528afde5dae7fc03427ea4e2a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-57',
    name: 'Aloha Yumburger Meal',
    description: 'Aloha Yumburger served with fries and a drink.',
    price: 23.90,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7a5b99eb17cc74ec78833c1938486f05.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-58',
    name: 'Jollibee Chicken Sandwich Meal',
    description: 'Jollibee Chicken Sandwich served with fries and a drink.',
    price: 21.90,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/86bc3a98dd758bac73582dc73fe12faa.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-59',
    name: 'Jollibee Spicy Chicken Sandwich Meal',
    description: 'Jollibee Spicy Chicken Sandwich served with fries and a drink.',
    price: 21.90,
    category: 'Burgers & Sandwiches',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e35a69829ad9d590e482841479c455de.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-60',
    name: 'Single Jolliburger Deluxe Meal',
    description: 'Single Jolliburger Deluxe served with fries and a drink.',
    price: 19.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/989d73cf503f05b0daca784bb820d612.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-61',
    name: 'Double Jolliburger Deluxe Meal',
    description: 'Double Jolliburger Deluxe served with fries and a drink.',
    price: 25.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4127b8257beffe62e914f514e130e700.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-62',
    name: 'Crunchy Chicken Burger Meal',
    description: 'Crunchy Chicken Burger served with fries and a drink.',
    price: 14.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/5e87bb7076dec89dea80cdd3cdad0e25.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-63',
    name: 'Cheesy Yumburger',
    description: 'Cheesy Yumburger.',
    price: 9.90,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/65c7e5ef3110187a977530627bab2a37.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-64',
    name: 'Aloha Yumburger',
    description: 'Aloha Yumburger.',
    price: 19.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7791403a0ee11985f082ed9aba606690.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-65',
    name: 'Double Cheesy Yumburger',
    description: 'Double Cheesy Yumburger.',
    price: 15.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d9dd9ad015f38f302b850ce031ac9827.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-66',
    name: 'Jollibee Chicken Sandwich',
    description: 'Jollibee Chicken Sandwich.',
    price: 18.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c46494eeade1033a6b580079eec8d4fa.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-67',
    name: 'Jollibee Spicy Chicken Sandwich',
    description: 'Jollibee Spicy Chicken Sandwich.',
    price: 18.50,
    category: 'Burgers & Sandwiches',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/d59cae09b365cf2c02dbf93ac54415d3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-68',
    name: 'Crunchy Chicken Burger',
    description: 'Crunchy Chicken Burger.',
    price: 8.90,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/0e1e0fa5688913a6a6a6431c53e04abc.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-69',
    name: 'Single Jolliburger Deluxe',
    description: 'Single Jolliburger Deluxe.',
    price: 14.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f0003b04758ab7d47b4bac40762468f3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-70',
    name: 'Double Jolliburger Deluxe',
    description: 'Double Jolliburger Deluxe.',
    price: 20.50,
    category: 'Burgers & Sandwiches',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/3a6d4876719ac4f209e231e89c4dd11c.jpg?width=187.5&height=187.5'
  },

  // Rice Boxes & Burger Steak
  {
    id: 'jb-71',
    name: 'Chicken Tenders Rice Box',
    description: 'Janji PUAS, memang puas! 2pc Chicken Tenders, rice, Jollibee gravy & drink — everything you need in one box.',
    price: 10.00,
    category: 'Rice Boxes & Burger Steak',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/b8be80f3043002ed77e1d770170db81e.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-72',
    name: 'Spicy Chicken Chop Rice Box',
    description: 'Spicy Chicken Chop, rice, Jollibee gravy & drink — Janji SEDAP that actually brings the heat!',
    price: 10.00,
    category: 'Rice Boxes & Burger Steak',
    spicy: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/4e2d7d46c32c58ec8cdeccc1a0ec6529.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-73',
    name: 'Burger Steak Rice Box',
    description: 'Janji BALOI! Burger Steak with mushroom sauce & slices, rice, Jollibee gravy & drink — rich and worth it.',
    price: 10.00,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/31dcd7e440cc6d625a048b886f433298.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-74',
    name: 'Chicken Steak Rice Box',
    description: 'Chicken Steak with rice, Jollibee gravy & drink — crispy outside, tender inside, memang janji TAK TIPU!',
    price: 10.00,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/96f8bafd0b167d73bffc79226de09fd3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-75',
    name: '1pc Burger Steak Meal',
    description: '1pc Burger Steak with mushroom sauce, rice and a drink.',
    price: 14.50,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9f3e38facf37ff42b475fe926048d423.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-76',
    name: '2pc Burger Steak Meal',
    description: '2pc Burger Steak with mushroom sauce, rice and a drink.',
    price: 21.50,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8cfeb6609ae2dd8130527fdeaeb59d3a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-77',
    name: '1 pc Burger Steak wRice',
    description: '1pc Burger Steak served with steamed rice.',
    price: 11.50,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/9b9cabd51da26f11f75fa22eb611996f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-78',
    name: '2 pc Burger Steak wRice',
    description: '2pc Burger Steak served with steamed rice.',
    price: 18.50,
    category: 'Rice Boxes & Burger Steak',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7500e9b67129fdbcebab2de602724517.jpg?width=187.5&height=187.5'
  },

  // Sides, Sauces & Desserts
  {
    id: 'jb-79',
    name: 'Fries Medium',
    description: 'Crispy golden Jolly Fries (Medium).',
    price: 7.00,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f1bd727c03d31f347cd576ad2f415cda.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-80',
    name: 'Fries Large',
    description: 'Crispy golden Jolly Fries (Large).',
    price: 9.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/fcc8c707466389beae4118bf3e8e414b.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-81',
    name: 'Jolly Cheesy Fries',
    description: 'Crispy fries topped with rich cheese sauce.',
    price: 10.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7fda128f65583402206a1abf4232e4c7.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-82',
    name: 'Mashed Potato Medium',
    description: 'Creamy mashed potato with gravy (Medium).',
    price: 6.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ea9844a5361c296cfb19e65025d66dc5.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-83',
    name: 'Coleslaw Medium',
    description: 'Fresh crunchy coleslaw (Medium).',
    price: 6.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8c0e4d99971bd221d4caeacc9e63199a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-84',
    name: 'Mashed Potato Large',
    description: 'Creamy mashed potato with gravy (Large).',
    price: 10.90,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/ea9844a5361c296cfb19e65025d66dc5.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-85',
    name: 'Coleslaw Large',
    description: 'Fresh crunchy coleslaw (Large).',
    price: 10.90,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/8c0e4d99971bd221d4caeacc9e63199a.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-86',
    name: 'White Rice',
    description: 'Steamed fluffy white rice.',
    price: 3.90,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/33e13753d466417d7b89e02053290151.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-87',
    name: 'Chickenjoy Gravy',
    description: 'Signature Jollibee Chickenjoy® gravy.',
    price: 2.70,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/006b7f9bf700b9b07d4220d250012008.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-88',
    name: 'Extra Burger Steak Sauce',
    description: 'Rich mushroom Burger Steak sauce.',
    price: 3.90,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/51fb64f79b23934cdd3ace05dea084a6.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-89',
    name: 'Extra Shredded Cheese',
    description: 'Extra shredded cheese topping.',
    price: 2.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/01b477848f39dcc3282d261b4806f71e.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-90',
    name: 'Extra Slice Cheese For Burger',
    description: 'Extra cheese slice for your burger.',
    price: 2.50,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/c905f82c8d7c6bb2f34d06289b32d875.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-91',
    name: 'BBQ Dip',
    description: 'Smoky BBQ dipping sauce.',
    price: 2.00,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/131804dbb84b0058c3e82025b8413586.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-92',
    name: 'Garlic Mayo Dip',
    description: 'Creamy garlic mayo dipping sauce.',
    price: 2.00,
    category: 'Sides & Sauces',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/401c0c8fe385d06ef64e4399495a56d4.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-93',
    name: 'Peach Mango Pie',
    description: 'Crispy golden crust filled with real peach and mango chunks.',
    price: 6.90,
    category: 'Desserts',
    popular: true,
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/7d91a961cbb1f9be172e56b9ef6404d1.png?width=187.5&height=187.5'
  },

  // Beverages
  {
    id: 'jb-94',
    name: 'Pepsi Regular',
    description: 'Chilled Pepsi (Regular).',
    price: 6.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/2bb3387e9d68d77c469dca2bbbcef372.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-95',
    name: 'Pepsi Black Regular',
    description: 'Chilled Pepsi Black (Regular).',
    price: 6.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/2bb3387e9d68d77c469dca2bbbcef372.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-96',
    name: '7up Regular',
    description: 'Chilled 7up (Regular).',
    price: 6.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/09afc502f5fc5b628585361dd6b83a9d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-97',
    name: 'Mirinda Strawberry Regular',
    description: 'Chilled Mirinda Strawberry (Regular).',
    price: 6.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/57a77cf80ba1ab5d2669168c5315371d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-98',
    name: 'Mountain Dew Regular',
    description: 'Chilled Mountain Dew (Regular).',
    price: 6.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f399ec5e13cd02460525daeb3a21bfc3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-99',
    name: 'Lemon Tea',
    description: 'Refreshing iced lemon tea.',
    price: 6.90,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/63c29ed3e07fa00013389b5fefba30fc.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-100',
    name: 'Iced Milo',
    description: 'Chilled Iced Milo.',
    price: 8.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/a98b5c4ce3a6f588f5a88d8c080ed32f.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-101',
    name: 'Pineapple Juice',
    description: 'Sweet and refreshing pineapple juice.',
    price: 7.90,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/15c71587af8e21845fc26201c8cb9d1e.png?width=187.5&height=187.5'
  },
  {
    id: 'jb-102',
    name: 'Pepsi Large',
    description: 'Chilled Pepsi (Large).',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/42f0aece62f4d1b1b9337a32fd2addaa.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-103',
    name: 'Pepsi Black Large',
    description: 'Chilled Pepsi Black (Large).',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/42f0aece62f4d1b1b9337a32fd2addaa.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-104',
    name: '7up Large',
    description: 'Chilled 7up (Large).',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/09afc502f5fc5b628585361dd6b83a9d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-105',
    name: 'Mirinda Strawberry Large',
    description: 'Chilled Mirinda Strawberry (Large).',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/57a77cf80ba1ab5d2669168c5315371d.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-106',
    name: 'Mountain Dew Large',
    description: 'Chilled Mountain Dew (Large).',
    price: 7.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/f399ec5e13cd02460525daeb3a21bfc3.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-107',
    name: 'Mineral Water',
    description: 'Bottled mineral water.',
    price: 5.00,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/e5bb56fec43a0bb13a865a0dfd2057ae.jpg?width=187.5&height=187.5'
  },
  {
    id: 'jb-108',
    name: 'Pineapple Juice Large',
    description: 'Sweet and refreshing pineapple juice (Large).',
    price: 9.50,
    category: 'Beverages',
    image: 'https://foodpanda.dhmedia.io/image/global-menu-service/FP_MY/pos-chain/tabsquare_sg/15c71587af8e21845fc26201c8cb9d1e.png?width=187.5&height=187.5'
  }
];

export const JOLLIBEE_RESTAURANT: Restaurant = {
  id: 'jollibee',
  name: 'Jollibee',
  slug: 'jollibee',
  image: 'https://eatbook.sg/wp-content/uploads/2026/12/jollibe-da-cover-v2-1080x565.jpg',
  logo: 'https://i.pinimg.com/736x/87/d1/66/87d166c686ccca056ebcafba8ceae13f.jpg',
  rating: 4.8,
  reviewCount: '2.5k+',
  deliveryTime: 'From 20 min',
  priceRange: '$$' as const,
  cuisines: ['Fast Food', 'Fried Chicken', 'Burgers', 'Pasta'],
  deliveryFee: 0,
  originalDeliveryFee: 4.99,
  freeDeliveryFirstOrder: true,
  isSuperRestaurant: true,
  inStorePrice: true,
  dealTag: 'Up to 20% off',
  address: 'Kuala Lumpur',
  menu: JOLLIBEE_MENU
};
