import pizza1 from '../assets/pizza-1.png';
import pizza2 from '../assets/pizza-2.png';
import pizza3 from '../assets/pizza-3.png';
import pizza4 from '../assets/pizza-4.png';
import pizzaV from '../assets/pizza-v.png';

/** Medium regular hand-tossed base prices (INR) — Domino's / Zomato style */
export const SIZE_PRICE_DELTA = { S: -80, L: 120 };

export const BESTSELLERS = [
  { id: 1, name: 'Peppy Paneer', price: 349, image: pizza1, tag: 'TOP 3' },
  { id: 2, name: 'Margherita', price: 249, image: pizza2, tag: 'TOP 3' },
  { id: 3, name: 'Farmhouse', price: 399, image: pizza3, tag: 'TOP 3' },
];

export const HERO_PIZZAS = [
  { id: 1, name: 'Garden', highlight: 'Lover', image: pizza1, price: 299 },
  { id: 2, name: 'Pepperoni', highlight: 'Feast', image: pizza2, price: 449 },
  { id: 3, name: 'Cheese', highlight: 'Delight', image: pizza3, price: 279 },
  { id: 4, name: 'Veggie', highlight: 'Supreme', image: pizzaV, price: 399 },
];

export const PIZZA_MENU = [
  {
    id: 1,
    name: 'Garden Lover',
    price: 299,
    image: pizza2,
    description: 'Fresh farm veggies layered with rich cheese for a perfectly wholesome bite.',
    type: 'Veg',
    spicy: false,
    rating: 4.8,
    showroomScale: 1.25,
    filter: 'saturate(1.3) hue-rotate(8deg) contrast(1.05) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 2,
    name: 'Chicken Fanboy',
    price: 449,
    image: pizza3,
    description: 'Loaded with juicy meat toppings and bold barbecue flavors for the ultimate feast.',
    type: 'Non-Veg',
    spicy: true,
    rating: 4.9,
    showroomScale: 1.15,
    filter: 'saturate(1.1) contrast(1.02) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 3,
    name: 'Cheese Super',
    price: 279,
    image: pizza1,
    description: 'A gooey masterpiece with four types of premium mozzarella and freshly grated parmesan.',
    type: 'Veg',
    spicy: false,
    rating: 4.7,
    showroomScale: 1.43,
    filter: 'saturate(1.4) brightness(1.1) hue-rotate(-5deg) contrast(1.08) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 4,
    name: 'Peppy Paneer',
    price: 349,
    image: pizza1,
    description: 'Spicy paneer cubes with crisp capsicum, golden corn, and red paprika.',
    type: 'Veg',
    spicy: true,
    rating: 4.8,
    showroomScale: 1.43,
    filter: 'saturate(1.15) brightness(1.02) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 5,
    name: 'Farmhouse',
    price: 399,
    image: pizzaV,
    description: 'A classic combination of sweet onion, crisp capsicum, ripe tomato and grilled mushroom.',
    type: 'Veg',
    spicy: false,
    rating: 4.6,
    showroomScale: 1.25,
    filter: 'saturate(1.2) contrast(1.05) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 6,
    name: 'BBQ Chicken',
    price: 499,
    image: pizza3,
    description: 'Sweet and smoky BBQ sauce topped with grilled tandoori chicken and red onions.',
    type: 'Non-Veg',
    spicy: false,
    rating: 4.9,
    showroomScale: 1.15,
    filter: 'brightness(0.85) contrast(1.12) saturate(1.22) hue-rotate(-8deg) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 7,
    name: 'Margherita',
    price: 249,
    image: pizza2,
    description: 'Classic Italian delight with 100% real mozzarella cheese and signature herb-infused tomato sauce.',
    type: 'Veg',
    spicy: false,
    rating: 4.5,
    showroomScale: 1.25,
    filter: 'saturate(1.35) hue-rotate(-15deg) contrast(1.1) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
  {
    id: 8,
    name: 'Spicy Italian',
    price: 449,
    image: pizza3,
    description: 'Hot pepperoni, spicy Italian sausage, and pickled jalapeños for a fiery kick.',
    type: 'Non-Veg',
    spicy: true,
    rating: 5.0,
    showroomScale: 1.15,
    filter: 'saturate(1.45) hue-rotate(-12deg) brightness(0.9) contrast(1.15) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))',
  },
];

export const CUSTOMIZER_SIZES = [
  { id: 'S', name: 'Small 8"', price: 0 },
  { id: 'M', name: 'Medium 10"', price: 0 },
  { id: 'L', name: 'Large 12"', price: 120 },
];

export const CUSTOMIZER_CHEESES = [
  { id: 'mozzarella', name: 'Classic Mozzarella', price: 0, icon: '🧀' },
  { id: 'cheddar', name: 'Cheddar Blend', price: 49, icon: '🧀' },
  { id: 'parmesan', name: 'Parmesan Dust', price: 59, icon: '🧀' },
  { id: 'extra', name: 'Extra Mozzarella', price: 79, icon: '🧀' },
];

export const CUSTOMIZER_SAUCES = [
  { id: 'tomato', name: 'Classic Tomato', price: 0, color: '#C1121F' },
  { id: 'marinara', name: 'Spicy Marinara', price: 0, color: '#9B2226' },
  { id: 'bbq', name: 'BBQ Drizzle', price: 29, color: '#6F1D1B' },
  { id: 'garlic', name: 'Creamy Garlic', price: 39, color: '#FFF3B0' },
  { id: 'pesto', name: 'Basil Pesto', price: 49, color: '#55A630' },
];

export const CUSTOMIZER_VEG_TOPPINGS = [
  { id: 'tomatoes', name: 'Tomatoes', price: 39, emoji: '🍅' },
  { id: 'mushrooms', name: 'Mushrooms', price: 49, emoji: '🍄' },
  { id: 'onions', name: 'Onions', price: 39, emoji: '🧅' },
  { id: 'peppers', name: 'Bell Peppers', price: 39, emoji: '🫑' },
  { id: 'jalapenos', name: 'Jalapenos', price: 39, emoji: '🌶️' },
  { id: 'olives', name: 'Black Olives', price: 39, emoji: '🫒' },
  { id: 'basil', name: 'Fresh Basil', price: 29, emoji: '🌿' },
  { id: 'pineapple', name: 'Pineapple', price: 49, emoji: '🍍' },
];

export const CUSTOMIZER_MEAT_TOPPINGS = [
  { id: 'chicken', name: 'Grilled Chicken', price: 89, emoji: '🍗' },
  { id: 'bacon', name: 'Bacon', price: 99, emoji: '🥓' },
  { id: 'pepperoni', name: 'Pepperoni', price: 89, emoji: '🍕' },
  { id: 'sausage', name: 'Spicy Sausage', price: 99, emoji: '🥩' },
];
