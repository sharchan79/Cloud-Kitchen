
import type { IMenuCategory } from './types';

export const MENU_DATA: IMenuCategory[] = [
  {
    id: 1,
    name: 'South Indian Meals',
    description: 'Perfect lunch combos – balanced, homely, complete.',
    items: [
      { id: 101, name: 'Signature Andhra Meal Box', price: 199, description: 'Hot white rice, sambar, rasam, dal, curry, fry, chutney, curd & sweet.', image: 'https://picsum.photos/seed/mealbox/400/300' },
      { id: 102, name: 'Roti Meal', price: 199, description: '5 soft rotis with dal, curry, fry, chutney, curd, and sweet.', image: 'https://picsum.photos/seed/rotimeal/400/300' },
      { id: 103, name: 'Roti/Rice Meal', price: 199, description: '3 rotis, white rice, dal, curry, fry, chutney, curd, and sweet.', image: 'https://picsum.photos/seed/rotirice/400/300' },
      { id: 104, name: 'Lite South Meal (Fitness Friendly)', price: 179, description: 'Brown or millet rice with dal, rasam, salad, veg curry, and curd.', image: 'https://picsum.photos/seed/litemeal/400/300' },
    ],
  },
  {
    id: 2,
    name: 'Signature Podi Rice Bowls',
    description: 'Our USP — simple, quick, and crowd favorites!',
    items: [
      { id: 201, name: 'Karivepaku Podi Rice', price: 149, description: 'Aromatic curry-leaf podi rice with ghee and roasted cashews.', image: 'https://picsum.photos/seed/karivepaku/400/300' },
      { id: 202, name: 'Nuvvula Podi Rice (Sesame)', price: 149, description: 'Nutty sesame-spice blend on hot rice with black sesame seeds.', image: 'https://picsum.photos/seed/nuvvula/400/300' },
      { id: 203, name: 'Nallakaram Podi Rice', price: 159, description: 'Fiery red Andhra-style podi rice with a ghee drizzle & papad.', image: 'https://picsum.photos/seed/nallakaram/400/300' },
      { id: 204, name: 'Pallipodi Rice (Peanut)', price: 149, description: 'Golden rice mixed with roasted peanut podi and ghee.', image: 'https://picsum.photos/seed/pallipodi/400/300' },
      { id: 205, name: 'Seeds Power Rice', price: 169, description: 'Healthy mix with flax, sunflower & pumpkin seed podi.', image: 'https://picsum.photos/seed/seeds/400/300' },
      { id: 206, name: 'Karam Podi Rice', price: 159, description: 'Spicy and robust — perfect for Andhra spice lovers.', image: 'https://picsum.photos/seed/karam/400/300' },
      { id: 207, name: 'Mixed Podi Rice Platter', price: 229, description: 'Trio of karivepaku, nallakaram, & pallipodi rice with sides.', image: 'https://picsum.photos/seed/platter/400/300' },
    ],
  },
  {
    id: 3,
    name: 'South Special Rices',
    description: 'Top sellers on Swiggy & Zomato — always hot favorites!',
    items: [
      { id: 301, name: 'Lemon Rice', price: 129, description: 'Bright yellow rice with mustard seeds, curry leaves, and a lemon wedge.', image: 'https://picsum.photos/seed/lemonrice/400/300' },
      { id: 302, name: 'Pulihora (Tamarind Rice)', price: 129, description: 'Traditional temple-style tangy tamarind rice with peanuts.', image: 'https://picsum.photos/seed/pulihora/400/300' },
      { id: 303, name: 'Sambar Rice', price: 139, description: 'Rice soaked in thick, flavorful sambar, served with papad.', image: 'https://picsum.photos/seed/sambarrice/400/300' },
      { id: 304, name: 'Curd Rice', price: 119, description: 'Creamy curd rice with mustard tempering and a pickle side.', image: 'https://picsum.photos/seed/curdrice/400/300' },
      { id: 305, name: 'Vegetable Pulav', price: 149, description: 'Fragrant basmati rice with colorful vegetables and mild masala.', image: 'https://picsum.photos/seed/vegpulao/400/300' },
      { id: 306, name: 'Paneer Pulav', price: 169, description: 'Soft paneer cubes in spiced rice — golden and aromatic.', image: 'https://picsum.photos/seed/paneerpulao/400/300' },
      { id: 307, name: 'Mixed Pulav', price: 179, description: 'Rich, spicy mix of paneer, veggies, and masala.', image: 'https://picsum.photos/seed/mixedpulao/400/300' },
      { id: 308, name: 'Tomato Rice', price: 139, description: 'Red tangy tomato rice with ghee, curry leaves, and chili garnish.', image: 'https://picsum.photos/seed/tomatorice/400/300' },
    ],
  },
  {
    id: 4,
    name: 'Fried Rice Varieties',
    description: 'Indo–South fusion — bold, spicy, flavorful!',
    items: [
      { id: 401, name: 'Veg Fried Rice', price: 159, description: 'Colorful rice with bell peppers, carrots, and spring onions.', image: 'https://picsum.photos/seed/vegfriedrice/400/300' },
      { id: 402, name: 'Paneer Fried Rice', price: 179, description: 'Paneer cubes tossed with spiced rice — glossy and rich.', image: 'https://picsum.photos/seed/paneerfriedrice/400/300' },
      { id: 403, name: 'Pudina Fried Rice', price: 159, description: 'Fresh mint aroma, green hue, with curry leaf tempering.', image: 'https://picsum.photos/seed/pudinarice/400/300' },
      { id: 404, name: 'Kothimeera Fried Rice', price: 159, description: 'Fragrant coriander fried rice with vibrant green tones.', image: 'https://picsum.photos/seed/kothimeerarice/400/300' },
      { id: 405, name: 'Mixed Fried Rice', price: 189, description: 'Hearty mix of paneer and exotic vegetables.', image: 'https://picsum.photos/seed/mixedfriedrice/400/300' },
      { id: 406, name: 'Spicy Andhra Fried Rice', price: 169, description: 'Red-hot rice with seeraga samba grains, curry leaves, and chili.', image: 'https://picsum.photos/seed/andhrarice/400/300' },
    ],
  },
  {
    id: 5,
    name: 'Combos & Add-ons',
    description: 'Boost your order value!',
    items: [
      { id: 501, name: 'Podi Rice Combo Box', price: 229, description: 'Any podi rice with fry of the day, curd, and sweet.', image: 'https://picsum.photos/seed/podicombo/400/300' },
      { id: 502, name: 'Meals Mini Box', price: 199, description: '1 curry, 1 dal, white rice, chutney, and curd.', image: 'https://picsum.photos/seed/minicombo/400/300' },
      { id: 503, name: 'Papad', price: 15, description: 'Crispy fried papad (2 pieces).', image: 'https://picsum.photos/seed/papad/400/300' },
      { id: 504, name: 'Extra Curd', price: 20, description: 'A serving of fresh, cool curd.', image: 'https://picsum.photos/seed/curd/400/300' },
      { id: 505, name: 'Sweet of the Day', price: 40, description: 'Chef\'s special sweet for the day.', image: 'https://picsum.photos/seed/sweet/400/300' },
      { id: 506, name: 'Ghee', price: 15, description: 'A small cup of pure, aromatic ghee.', image: 'https://picsum.photos/seed/ghee/400/300' },
    ],
  },
  {
    id: 6,
    name: 'Sweets & Beverages',
    description: '',
    items: [
      { id: 601, name: 'Semiya Payasam', price: 59, description: 'Creamy, cardamom-flavored dessert with roasted cashews.', image: 'https://picsum.photos/seed/payasam/400/300' },
      { id: 602, name: 'Gulab Jamun (2 pcs)', price: 49, description: 'Golden brown, syrup-soaked jamuns.', image: 'https://picsum.photos/seed/jamun/400/300' },
      { id: 603, name: 'Butter Milk (Chaas)', price: 39, description: 'Chilled buttermilk with mint and black salt.', image: 'https://picsum.photos/seed/chaas/400/300' },
      { id: 604, name: 'Lemon Soda (Sweet/Salt)', price: 39, description: 'Sparkling soda with fresh lemon.', image: 'https://picsum.photos/seed/soda/400/300' },
    ],
  },
];
