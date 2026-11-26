// Restaurant settings: the one file to edit for name, phone, address, hours,
// ordering and socials. Every page reads from here (like the .cfm header vars).

export const site = {
  name: 'Om! Rotisserie Chicken',
  shortName: '¡Om!',
  description: 'Colombian-style rotisserie chicken at Cali Eatery in Riverview, FL. Quarter, half and whole chickens with garlic sauce and two sides, plus grilled chicken, arroz con pollo and soup.',
  url: 'https://example.com', // TODO: live domain

  // TODO: add the kitchen's phone (leave '' to hide it everywhere)
  phone: '',
  phoneTel: '',

  orderUrl: 'https://www.toasttab.com/local/order/cali-aji-kitchen-bakery-10664-u-s-301',

  address: { venue: 'Inside Cali Eatery', street: '10664 US-301', city: 'Riverview', state: 'FL', zip: '33578' },
  mapsUrl: 'https://maps.google.com/?q=10664+US-301,+Riverview,+FL+33578',

  // TODO: confirm real hours with the kitchen, then list them day by day.
  hours: ['Check online ordering for today’s hours'],

  socials: [
    // { name: 'Instagram', href: 'https://instagram.com/…', icon: 'instagram' },
  ],

  sibling: { name: 'San Antonio Burgers', href: 'https://david-vallejo.github.io/sanantonio-burger/' }, // TODO: live domain

  builtBy: { name: 'Terrific Websites', href: 'https://terrificwebsites.com/' },
};

export const nav = [
  { label: 'Menu', href: '/menu/' },
  { label: 'Combos', href: '/#combos' },
  { label: 'Visit', href: '/#visit' },
];
