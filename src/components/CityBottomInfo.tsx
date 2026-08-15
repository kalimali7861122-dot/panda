import React from 'react';

interface CityBottomInfoProps {
  cityName?: string;
}

export const CityBottomInfo: React.FC<CityBottomInfoProps> = ({ cityName = 'Islamabad' }) => {
  return (
    <section className="my-12 pt-8 border-t border-gray-200/80 text-gray-700 text-sm leading-relaxed max-w-5xl mx-auto" data-testid="city-bottom-info">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2.5 tracking-tight">
            Food delivery in {cityName} has never been easier
          </h2>
          <p className="text-justify text-gray-600 leading-relaxed text-sm sm:text-[15px]">
            Pakistan's {cityName === 'Islamabad' ? 'capital and a ' : ''}pulsating, energetic and cosmopolitan city, {cityName} enjoys a multicultural and diverse food scene. Thanks to its rapid urbanisation, you can find numerous international chains as well as incredibly popular local and traditional establishments, offering nearly unlimited cuisine options when it comes to dining out. What's even more exciting, food delivery in {cityName} is now made super-easy and convenient. Reason? foodpanda serves across the length and breadth of this largest city of Pakistan, enabling easy delivery from restaurants in {cityName}.
          </p>
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2.5 tracking-tight">
            {cityName} food delivery is just what modern fast-paced lifestyles need
          </h2>
          <p className="text-justify text-gray-600 leading-relaxed text-sm sm:text-[15px]">
            Aside from health reasons, savouring great food could be a wonderful stress-buster! Especially in a thriving metropolis like {cityName}, you would be leading a very busy lifestyle where food always takes a backseat. Late to the office? No time to prepare food for lunch? Lazy to get up on a Sunday morning? Well, these are just a few of the everyday scenarios where you are most likely going to skip your meals. With food delivery in {cityName}, you never have to forgo your food. With our online portal and mobile app, you can quickly choose from hundreds and hundreds of restaurants, cafes, and takeaways in your city and get satisfying, healthy and delicious food right at your doorstep!
          </p>
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2.5 tracking-tight">
            What to order from {cityName} restaurants for delivery
          </h2>
          <p className="text-justify text-gray-600 leading-relaxed text-sm sm:text-[15px]">
            Perhaps, you are a die-hard fan of local delicacies prepared in a traditional way. Angeethi, Andaaz, Al-Nakheel Lebanese Cuisine, and {cityName} Grill are a few of the excellent places you can consider for authentic Pakistani food prepared just like at home. If lucky, you can even snap up our fantastic food deals in {cityName} to save some decent money while indulging to your heart's content. Maybe, you are gathering together with your friends to watch that most awaited cricket match of the year. Why not order some wonderful food, desserts and drinks to spice up the moment? Fish Fingers, Chicken Strips, and Chili Fries from Incantare Cafe & Grill, or Rajasthani Chicken Malai boti with drink and Masala Fish With Naan + Drink from Humpty Dumpty are some of the best-selling options worth a try using our prompt food delivery in {cityName}. From Subway sandwiches to Johnny Rockets burgers, from Sarang Sindhi Cuisine's Chicken Biryani to Big Bites' Chicken Combo, from Fruit Factory's smoothies to Chick Fillet pizzas, our impressive selection of restaurants come handy to suit every taste, mood, and occasion.
          </p>
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2.5 tracking-tight">
            Famous restaurants for online food delivery in {cityName}
          </h2>
          <p className="text-justify text-gray-600 leading-relaxed text-sm sm:text-[15px] mb-3">
            Looking for the best pizza places in {cityName}? Want to treat your friends to the finest sandwiches in the city? Or simply love to experiment with your food choices or need late night food delivery in {cityName}? Well, take advantage of these most popular {cityName} food delivery options, favoured by thousands of discerning foodies and casual customers alike.
          </p>
          
          <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
            Top Restaurants of {cityName} include…
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700 bg-pink-50/40 p-4 rounded-xl border border-pink-100/60 mb-6">
            <li className="flex items-center gap-2">
              <span className="text-[#ff2b85] font-bold">✓</span> 14th Street Pizza: One of the best places for pizzas in {cityName}
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#ff2b85] font-bold">✓</span> KFC: Classic and beloved fried chicken
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#ff2b85] font-bold">✓</span> The New Yorker Pizza – another favourite of the city’s pizza lovers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#ff2b85] font-bold">✓</span> McDonald's – needs no introduction and offers something for everyone
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#ff2b85] font-bold">✓</span> Char Grill Centre (CGC): Comfort food that everyone adores!
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-2xl border border-pink-200/70">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 tracking-tight">
            Presenting “no-cook Ramzan” only by foodpanda
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm mb-4">
            Feeling tired? Don’t want to go out in this scorching hot weather? Here comes the solution to your problem. Now order food in {cityName} from your favourite restaurants through foodpanda and make your Ramzan flavorful with bestest Sehri and Iftari deals with free delivery services. foodpanda fulfils your cravings by delivering food at your doorstep.
          </p>

          <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
            foodpanda bringing your favourite food to your doorstep!
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm mb-4">
            foodpanda provides you ease to order through online food delivery in {cityName}. Ordering food becomes easier because foodpanda provides you free delivery with minimum order of just Rs.200/-. Want to have delicious Sehri without going out? Just order through foodpanda anytime. Ramzan is all about food, fasting becomes delightful when scrumptious Iftari is delivered within minutes.
          </p>

          <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
            Best Ramzan deals – for sehri and iftari available for delivery
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm mb-3">
            foodpanda giving major discounted deals to the people of {cityName} on Sehri and Iftari. So {cityName}is, don’t waste your time and boost your cravings this Ramzan with foodpanda delivery services without any hassle.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold text-gray-800">
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> KFC</span>
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> McDonald's</span>
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> Chaaye Khana</span>
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> ChikaChino</span>
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> Tuscany Courtyard</span>
            <span className="flex items-center gap-1.5"><span className="text-[#ff2b85]">✓</span> Street 1 Cafe</span>
          </div>
        </div>
      </div>
    </section>
  );
};
