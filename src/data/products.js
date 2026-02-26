const products = [
  {
    id: 1,
    name: 'TaylorMade Stealth 2 Driver',
    category: 'Drivers',
    price: 549.99,
    image: '/products/driver.jpg',
    description:
      'The Stealth 2 Driver features a 60X Carbon Twist Face for explosive ball speeds and a new Thru-Slot Speed Pocket for improved forgiveness on low-face strikes.',
    brand: 'TaylorMade',
    inStock: true,
  },
  {
    id: 2,
    name: 'Callaway Paradym Iron Set',
    category: 'Irons',
    price: 899.99,
    image: '/products/irons.webp',
    description:
      'Paradym irons deliver maximum ball speed and forgiveness with a 360 Face Cup and a urethane microsphere layer to soften unwanted vibration.',
    brand: 'Callaway',
    inStock: true,
  },
  {
    id: 3,
    name: 'Scotty Cameron Phantom X Putter',
    category: 'Putters',
    price: 449.99,
    image: '/products/putter.jpg',
    description:
      'Tour-inspired mallet putter with a multi-material construction for a refined feel and outstanding alignment on the greens.',
    brand: 'Scotty Cameron',
    inStock: true,
  },
  {
    id: 4,
    name: 'Titleist Pro V1 Golf Balls (Dozen)',
    category: 'Balls',
    price: 54.99,
    image: '/products/balls.jpg',
    description:
      'The #1 ball in golf. Pro V1 delivers exceptional distance, consistent flight, very soft feel, and Drop-and-Stop greenside control.',
    brand: 'Titleist',
    inStock: true,
  },
  {
    id: 5,
    name: 'FootJoy Pro SL Golf Shoes',
    category: 'Footwear',
    price: 169.99,
    image: '/products/shoes.jpg',
    description:
      'The most comfortable spikeless shoe in golf. Features a premium leather upper, ExoSkeleton midfoot support, and a high-traction outsole.',
    brand: 'FootJoy',
    inStock: true,
  },
  {
    id: 6,
    name: 'Sun Mountain C-130 Cart Bag',
    category: 'Bags',
    price: 279.99,
    image: '/products/bag.webp',
    description:
      'The C-130 cart bag features 14 individual full-length dividers, 13 pockets including an insulated cooler pocket, and a lightweight 5.7 lb design.',
    brand: 'Sun Mountain',
    inStock: false,
  },
  {
    id: 7,
    name: 'Cleveland RTX 6 ZipCore Wedge',
    category: 'Wedges',
    price: 159.99,
    image: '/products/wedge.jpg',
    description:
      'ZipCore technology moves more mass low and away from the hosel to produce higher launch, lower spin, and more consistent distance.',
    brand: 'Cleveland',
    inStock: true,
  },
  {
    id: 8,
    name: 'Ping G430 Fairway Wood',
    category: 'Fairway Woods',
    price: 329.99,
    image: '/products/fairway.webp',
    description:
      'Maraging steel face delivers fast ball speeds out of the rough and fairway alike, with Spinsistency for tighter shot dispersion.',
    brand: 'Ping',
    inStock: true,
  },
];

export const categories = ['All', ...new Set(products.map((p) => p.category))];

export default products;
