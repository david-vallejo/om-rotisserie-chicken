// The full menu, copied from the in-store board. Edit prices and items here;
// the home page and /menu/ both read this file.

export const combos = {
  note: 'Every combo comes with 2 sides of your choice.',
  items: [
    { fraction: '¼', name: 'White meat', price: '11.99', desc: 'Rotisserie chicken breast and wing.' },
    { fraction: '¼', name: 'Dark meat', price: '10.99', desc: 'Rotisserie chicken leg and thigh.' },
    { fraction: '½', name: 'Half chicken', price: '17.99', desc: 'Breast, wing, leg and thigh.' },
  ],
};

export const whole = {
  name: 'Whole rotisserie chicken',
  price: '39.99',
  badge: 'Family meal',
  desc: 'A whole chicken with two large sides and garlic sauce.',
  fine: 'Special takeout pricing available. Dine-in includes a $10 service charge.',
};

export const sections = [
  {
    id: 'grill',
    title: 'From the grill',
    items: [
      { name: 'Grilled chicken breast', price: '13.99', desc: 'Off the grill, served with two sides.' },
      { name: 'Breaded chicken breast', price: '14.99', desc: 'Golden crusted, served with two sides.', extra: 'Add mushroom sauce +$3.99' },
      { name: 'Arroz con pollo', price: '17.99', desc: 'Colombian-style rice with shredded chicken, vegetables, herbs and tomato sauce. Served with sweet plantains.' },
      { name: 'Chicken tenders and fries', price: '10.99', desc: '' },
    ],
  },
  {
    id: 'soup-salad',
    title: 'Soup & salad',
    items: [
      { name: 'Chicken noodle & vegetables', price: '9.99', desc: '' },
      { name: 'Caesar salad', price: '12.99', desc: 'Romaine, Caesar dressing, Parmesan and croutons.', extra: 'Add grilled chicken +$5.99 or breaded chicken +$6.99' },
    ],
  },
];

export const sides = {
  price: '4.99',
  list: [
    'Sautéed spinach', 'House salad', 'Caesar salad', 'White rice', 'Yellow rice', 'Black beans', 'Red beans',
    'Lentils', 'French fries', 'Fried yuca', 'Sweet plantains', 'Tostones', 'Mashed potatoes', 'Boiled potatoes',
  ],
};
