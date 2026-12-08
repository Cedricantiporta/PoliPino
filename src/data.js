// All placeholder content lives here. Swap text/images for real content.
export const img = (name) => `/img/${name}.webp`

export const brand = 'POLI PINO'
export const tagline = 'Filipino roots, Polish home.'

export const announcements = [
  'Free shipping across Poland on orders over 200 zł',
  'Now shipping to the Philippines — send a piece of home',
]

export const nav = [
  {
    label: 'Shop',
    columns: [
      { title: 'Apparel', links: ['Tees', 'Hoodies', 'Caps'] },
      { title: 'Accessories', links: ['Bayong + Woven Bags', 'Totes', 'Pouches', 'Lanyards'] },
      { title: 'Home + Gifts', links: ['Mugs + Cups', 'Pottery', 'Capiz + Décor', 'Table Linen'] },
      { title: 'Collections', links: ['Made for OFWs', 'Pinoy x Polska', 'Balikbayan Gift Sets', 'New Arrivals'] },
    ],
    promos: [
      { title: 'The OFW Tee', text: 'Heavyweight cotton, worn with pride.', image: 'tee-made-for' },
      { title: 'Pinoy x Polska', text: 'Filipino weaving meets Polish folk craft.', image: 'folk-embroidery' },
    ],
  },
  {
    label: 'Clothing',
    columns: [
      { title: 'Clothing', links: ['All Clothing', 'Graphic Tees', 'Hoodies', 'Caps'] },
      { title: 'By design', links: ['Taho', 'Butanding at Bangka', 'Bukang-liwayway', 'Selyo ng Pilipinas', 'Gumamela', 'Lakbay'] },
      { title: 'By colour', links: ['Almond', 'Sage', 'Khaki', 'Black', 'White'] },
    ],
    promos: [
      { title: 'Butanding at Bangka', text: 'Our newest graphic tee, in four colours.', image: 'p/169-1' },
      { title: 'Roots Hoodie', text: 'Heavy fleece for your first winter abroad.', image: 'hoodie-sand' },
    ],
  },
  {
    label: 'Accessories',
    columns: [
      { title: 'Bags', links: ['Bayong', 'Woven Totes', 'Canvas Totes', 'Pouches'] },
      { title: 'Small goods', links: ['Caps', 'Lanyards', 'Passport Holders', 'Luggage Tags'] },
    ],
    promos: [
      { title: 'Bayong Market Bag', text: 'Hand-woven in the Philippines.', image: 'bayong' },
      { title: 'Embroidered Pouch', text: 'Polish wycinanki motifs, stitched by hand.', image: 'embroidered-pouch' },
    ],
  },
  {
    label: 'Home + Gifts',
    columns: [
      { title: 'Kitchen + Table', links: ['Mugs + Cups', 'Pottery', 'Placemats', 'Table Linen'] },
      { title: 'Décor', links: ['Capiz', 'Woven Baskets', 'Prints'] },
      { title: 'Gift sets', links: ['Pasalubong Box', 'First Flight Kit', 'Balikbayan Bundle', 'Under 100 zł'] },
    ],
    promos: [
      { title: 'Stoneware Mugs', text: 'For slow mornings and strong kape.', image: 'mug-stone' },
      { title: 'Hand-Painted Pottery', text: 'Small-batch, made by Polish potters.', image: 'polish-pottery' },
    ],
  },
  {
    label: 'Delicacies',
    columns: [
      { title: 'Pantry', links: ['Sauces + Seasonings', 'Noodles + Pancit', 'Rice', 'Canned Goods'] },
      { title: 'Snacks + Drinks', links: ['Chips + Crackers', 'Coffee', 'Dairy'] },
    ],
    promos: [
      { title: 'Pinoy Pantry', text: 'Favourites from home, shipped in Poland.', image: 'p/63' },
      { title: 'Merienda', text: 'Pillows, Kopiko and more.', image: 'p/82' },
    ],
  },
  {
    label: 'Our Story',
    columns: [{ title: 'Our story', links: ['About Us', 'Made by OFWs', 'Community', 'Journal', 'FAQ', 'Contact'] }],
    promos: [
      { title: 'New Lands. Deep Roots.', text: 'Why we started Poli Pino.', image: 'traveller' },
      { title: 'Community', text: 'Stories from Filipinos all over the world.', image: 'family' },
    ],
  },
  { label: 'Sale', accent: true },
]

const copy = {
  tee: {
    features: ['100% heavy cotton', 'Relaxed fit', 'Printed in Poland'],
    description: [
      'A tee for everyone who packed their life into one suitcase and built something new. Heavyweight cotton, soft-washed for a lived-in feel from day one.',
      'Wear it on the flight home, at the Sunday salu-salo, or anywhere you carry the Philippines with you.',
    ],
    bullets: ['240 gsm organic cotton', 'Relaxed, slightly boxy fit — size down for a closer fit', 'Water-based print, made to last wash after wash'],
  },
  hoodie: {
    features: ['400 gsm fleece', 'Oversized fit', 'Printed in Poland'],
    description: [
      'Built for your first winter abroad. Heavy brushed fleece, a deep hood and a sun logo stitched at the chest.',
      'Warm enough for a Warsaw January, soft enough for the long flight home.',
    ],
    bullets: ['80% organic cotton, 20% recycled polyester', 'Oversized fit — take your usual size', 'Embroidered sun logo'],
  },
  travel: {
    features: ['Natural canvas', 'Built for travel', 'Designed by OFWs'],
    description: [
      'Made for the long way home. Sturdy natural canvas, simple shapes and little details we wished we had on our own first flight abroad.',
      'Light enough for carry-on, tough enough for the balikbayan box.',
    ],
    bullets: ['Cotton canvas with olive trims', 'Wipe clean, air dry', 'Embroidered sun logo'],
  },
  heritage: {
    features: ['Handmade', 'Small makers', 'Filipino + Polish craft'],
    description: [
      'Two homes, one table. We work with small makers in the Philippines and Poland — weavers, potters and embroiderers — to bring both cultures into the homes of Filipinos abroad.',
      'Every piece is made by hand, so small variations in colour and shape are part of its story.',
    ],
    bullets: ['Handmade — no two are exactly alike', 'Gift-wrapped on request', 'Ships from Poland'],
  },
}

const raw = [
  { slug: 'made-for-ofws-tee', vendor: 'Apparel', title: 'Made for OFWs Tee, Natural', price: 129, badge: 'Bestseller', type: 'tee', image: 'ig/DgOD38eEU37', more: ['tee-made-for', 'tee-made-by'] },
  { slug: 'made-by-ofws-tee', vendor: 'Apparel', title: 'Made by OFWs Tee, Natural', price: 129, badge: 'New', type: 'tee', image: 'tee-made-by', more: ['tee-made-for', 'flatlay-accessories'] },
  { slug: 'pangarap-hoodie', vendor: 'Clothing', title: 'Pangarap Hoodie, Cream', price: 199, badge: 'New', type: 'hoodie', image: 'ig/DgSHEtTEUi9', colors: ['#efe6d6'], more: ['ig/DgOD38eEU37'] },
  { slug: 'lambing-tee', vendor: 'Graphic Tee', title: 'Lambing Tee', price: 99, type: 'tee', image: 'ig/DgLgsLsEbhZ', colors: ['#efe6d6'], more: ['ig/DgLKkdekeFz'] },
  { slug: 'searching-you-found-me', vendor: 'Graphic Tee', title: 'Searching… / You Found Me Couple Set', price: 179, badge: 'Couples', type: 'tee', image: 'ig/DgIu30Sx9qO', colors: ['#efe6d6', '#5c6638'], more: ['ig/DgLgsLsEbhZ'] },
  { slug: 'lipad-tee', vendor: 'Graphic Tee', title: 'Lipad Tee', price: 99, type: 'tee', image: 'ig/DgI1ZJ3x8P7', colors: ['#efe6d6'], more: ['ig/DgLKkdekeFz'] },
  { slug: 'kalma-print', vendor: 'Home + Gifts', title: 'KALMA Art Print', price: 79, type: 'heritage', image: 'ig/DgIqurBRNiY', more: ['ig/DgLVWY1kV-h'] },
  { slug: 'stoneware-mug', vendor: 'Home + Gifts', title: 'Kape at Kawa Stoneware Mug', price: 69, badge: 'Bestseller', type: 'heritage', image: 'mug-stone', more: ['mug-linen', 'pottery-hands'] },
  { slug: 'bayong-market-bag', vendor: 'Accessories', title: 'Bayong Woven Market Bag', price: 149, badge: 'Handmade', type: 'heritage', image: 'bayong', more: ['bayong-grass', 'basket-flowers'] },
  { slug: 'folk-embroidered-pouch', vendor: 'Accessories', title: 'Wycinanki Embroidered Pouch', price: 79, type: 'heritage', image: 'folk-embroidery', more: ['embroidered-pouch'] },
  { slug: 'polish-pottery-bowl', vendor: 'Home + Gifts', title: 'Hand-Painted Pottery Bowl', price: 119, type: 'heritage', image: 'polish-pottery', more: ['pottery-hands', 'placemat'] },
  { slug: 'woven-tote', vendor: 'Accessories', title: 'Banig Weave Tote, Natural', price: 189, type: 'heritage', image: 'woven-tote', more: ['bayong-grass'] },
  { slug: 'capiz-garland', vendor: 'Home + Gifts', title: 'Capiz Shell Garland', price: 99, type: 'heritage', image: 'capiz', more: ['ph-coast'] },
  { slug: 'porcelain-cup', vendor: 'Home + Gifts', title: 'Salu-Salo Porcelain Cup', price: 59, type: 'heritage', image: 'mug-white', more: ['mug-linen', 'placemat'] },
  { slug: 'woven-placemat', vendor: 'Home + Gifts', title: 'Woven Placemat, Set of 2', price: 79, type: 'heritage', image: 'placemat', more: ['mug-linen'] },
  { slug: 'packing-cube-set', vendor: 'Travel Essentials', title: 'Packing Cube Set of 3', price: 179, type: 'travel', image: 'packing-cubes', colors: ['#5c6638', '#efe6d6'], more: ['flatlay-travel', 'drawstring-bag'] },
  { slug: 'travel-neck-pillow', vendor: 'Travel Essentials', title: 'Canvas Travel Neck Pillow', price: 99, type: 'travel', image: 'neck-pillow', more: ['flatlay-gift', 'eye-mask'] },
  { slug: 'passport-holder', vendor: 'Small Goods', title: 'Passport Holder, Cream', price: 89, type: 'travel', image: 'passport-holder', colors: ['#efe6d6', '#5c6638', '#4a2c1d'], more: ['flatlay-accessories', 'luggage-tags'] },
  { slug: 'insulated-bottle', vendor: 'Travel Essentials', title: 'Insulated Bottle 600 ml', price: 119, type: 'travel', image: 'bottle', more: ['tumbler', 'flatlay-gift'] },
  { slug: 'luggage-tags', vendor: 'Small Goods', title: 'Leather Luggage Tag', price: 59, from: true, type: 'travel', image: 'luggage-tags', colors: ['#5c6638', '#4a2c1d'], more: ['flatlay-accessories', 'luggage-strap'] },
  { slug: 'canvas-tote', vendor: 'Apparel', title: 'Everyday Canvas Tote', price: 69, type: 'travel', image: 'tote-cream', more: ['tote', 'tote-print', 'canvas-detail'] },
  { slug: 'travel-blanket', vendor: 'Travel Essentials', title: 'Cotton Travel Blanket', price: 159, type: 'travel', image: 'blanket', more: ['flatlay-gift', 'neck-pillow'] },
  { slug: 'tech-organizer', vendor: 'Travel Essentials', title: 'Tech + Cable Organizer', price: 99, type: 'travel', image: 'tech-organizer', more: ['flatlay-travel', 'olive-pouch'] },
  { slug: 'eye-mask', vendor: 'Travel Essentials', title: 'Cotton Sleep Mask', price: 49, type: 'travel', image: 'eye-mask', more: ['flatlay-gift', 'neck-pillow'] },
  { slug: 'wrist-lanyard', vendor: 'Small Goods', title: 'Wrist Lanyard', price: 29, type: 'travel', image: 'wrist-lanyards', colors: ['#5c6638', '#efe6d6'], more: ['lanyards', 'flatlay-accessories'] },
  { slug: 'toiletry-pouch', vendor: 'Travel Essentials', title: 'Canvas Toiletry Pouch', price: 69, type: 'travel', image: 'toiletry-pouch', more: ['travel-bottles', 'flatlay-travel'] },
  { slug: 'luggage-strap', vendor: 'Small Goods', title: 'Luggage Strap', price: 59, type: 'travel', image: 'luggage-strap', more: ['flatlay-accessories', 'luggage-tags'] },
]

// Real catalogue from the Idosell backup (ids = Idosell product ids, images in /img/p/).
const COLORS = { Almond: '#e9dcc3', Black: '#222', Khaki: '#5b6136', Sage: '#a9cbb0', White: '#fff' }
const teeDesigns = [
  ['taho', 'Taho', { Almond: 146, Black: 186, Khaki: 187, Sage: 188, White: 189 }, 'Bestseller'],
  ['butanding-at-bangka', 'Butanding at Bangka', { Almond: 169, Khaki: 183, Sage: 184, White: 185 }, 'New'],
  ['bukang-liwayway', 'Bukang-liwayway', { Almond: 167, Sage: 179, White: 180 }],
  ['selyo-ng-pilipinas', 'Selyo ng Pilipinas', { Almond: 168, Khaki: 181, White: 182 }],
  ['banig-bulaklak', 'Banig Bulaklak', { Almond: 170 }],
  ['lakbay', 'Lakbay', { Black: 173 }],
  ['gumamela', 'Gumamela', { Sage: 175 }],
  ['sinag', 'Sinag', { White: 171 }],
  ['bagong-sibol', 'Bagong Sibol', { Black: 172 }],
  ['turn-off-the-flash', 'Turn Off the Flash', { Black: 174 }],
  ['selyo-ng-gumamela', 'Selyo ng Gumamela', { Khaki: 176 }],
]
const lifestyle = { 'bukang-liwayway': 'ig/DglGVgroOMb' }
const tees = teeDesigns.map(([slug, name, ids, badge]) => {
  const extra = lifestyle[slug] ? [img(lifestyle[slug])] : []
  const variants = Object.entries(ids).map(([color, id]) => ({ name: color, hex: COLORS[color], images: [img(`p/${id}-1`), img(`p/${id}-2`), ...extra] }))
  return {
    slug, vendor: 'Graphic Tee', title: `${name} Tee`, price: 99, badge, type: 'tee', ...copy.tee,
    features: ['Heavyweight cotton', 'Oversized fit', 'Designed by OFWs'],
    variants, images: variants[0].images, colors: variants.map((v) => v.hex),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], rating: 5, reviews: 12 + name.length,
  }
})
const pantryCopy = {
  features: ['Imported from the PH', 'Ships from Poland', 'Lasa ng bahay'],
  description: ['The flavours you grew up with, delivered to your door in Poland. Stocked fresh and packed with care for the balikbayan in all of us.'],
  bullets: ['Original Philippine product', 'Check packaging for allergens', 'Ships within 1–2 days in Poland'],
}
const pantry = [
  [63, 'Lucky Me! Pancit Canton Kalamansi', 5.5, 'Lucky Me!'], [121, 'Kopiko Brown Coffee 3 in 1', 31.99, 'Kopiko'],
  [81, 'Maggi Magic Sarap All-in-One Seasoning', 22, 'Maggi'], [82, 'Oishi Pillows Ube-Filled Crackers', 5.99, 'Oishi'],
  [106, "Mama Sita's Sinigang sa Sampalok Mix", 5.99, "Mama Sita's"], [107, 'Mang Tomas All Purpose Sauce', 8.99, 'Mang Tomas'],
  [116, 'Eden Original Cheese Spread', 33.99, 'Eden'], [129, 'Argentina Corned Beef', 27.99, 'Argentina'],
  [75, 'Royal Tiger Premium Gold Jasmine Rice', 49.99, 'Royal Tiger'],
].map(([id, title, price, vendor]) => ({
  slug: `pantry-${id}`, vendor, title, price, type: 'pantry', ...pantryCopy, images: [img(`p/${id}`), img(`p/${id}`)], rating: 5, reviews: 8 + (id % 20),
}))

export const products = [...tees, ...raw.map((p, i) => ({
  ...p,
  ...copy[p.type],
  sizes: p.type === 'tee' || p.type === 'hoodie' ? ['XS', 'S', 'M', 'L', 'XL', 'XXL'] : null,
  colors: p.colors ?? (p.type === 'tee' ? ['#efe6d6', '#5c6638', '#4a2c1d'] : null),
  compareAt: i % 4 === 3 ? Math.round(p.price * 1.25) : null,
  images: [p.image, ...p.more].map(img),
  rating: 5,
  reviews: 48 - i * 3,
})), ...pantry]

export const fmt = (n) => `${n.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} zł`

// Lifestyle-photo products for the home page carousel
export const favourites = ['pangarap-hoodie', 'bayong-market-bag', 'made-for-ofws-tee', 'stoneware-mug', 'searching-you-found-me', 'woven-tote', 'kalma-print', 'lambing-tee', 'polish-pottery-bowl', 'lipad-tee']

export const collections = [
  { title: 'Clothing', image: 'ig/DgOD38eEU37' },
  { title: 'Accessories', image: 'bayong-grass' },
  { title: 'Home + Gifts', image: 'ig/DgIqurBRNiY' },
]

export const values = [
  { icon: 'sun', title: 'Made by OFWs', text: 'Designed by Filipinos living and working abroad.' },
  { icon: 'globe', title: 'Two Cultures', text: 'Filipino weaving and Polish folk craft, side by side.' },
  { icon: 'hand', title: 'Small Makers', text: 'Handmade by weavers, potters and embroiderers.' },
  { icon: 'heart', title: 'Gives Back', text: 'A share of every order supports OFW families.' },
]

export const posts = [
  { tag: 'Stories', title: 'First winter in Warsaw', text: 'Three OFWs on cold mornings, warm kitchens and finding home again.', image: 'warsaw' },
  { tag: 'Guides', title: 'Packing the perfect balikbayan box', text: 'What goes in, what stays out, and how to keep it under weight.', image: 'packing-cubes' },
  { tag: 'Travel', title: 'Surviving the 14-hour flight to Manila', text: 'Our in-flight kit, tested on dozens of trips home.', image: 'airport' },
  { tag: 'Community', title: 'Sunsets on Manila Bay', text: 'What we miss most, in the words of our community.', image: 'manila' },
]

export const trust = [
  { icon: 'chat', title: 'Messenger', text: 'Questions? Chat with us on Messenger or WhatsApp.' },
  { icon: 'phone', title: 'Phone', text: 'We are one call away: +48 000 000 000' },
  { icon: 'truck', title: 'Shipping', text: 'Poland 1–2 days · EU 3–5 days · Philippines 7–14 days' },
  { icon: 'mail', title: 'Email', text: 'Write to us at hello@polipino.example' },
]

export const footerCols = [
  { title: 'Discover', links: ['Our Story', 'Made by OFWs', 'Community', 'Journal', 'Size Guide', 'FAQ', 'Contact'] },
  { title: 'Help', links: ['Orders + Shipping', 'Returns', 'Payment Methods', 'Terms + Conditions', 'Privacy Policy'] },
]

export const faq = [
  ['Do you ship to the Philippines?', 'Yes — we ship from Poland to anywhere in the Philippines in 7–14 days.'],
  ['How do the tees fit?', 'Relaxed and slightly boxy. Size down if you prefer a closer fit — see the size guide.'],
  ['Can I return an item?', 'You have 30 days to return unworn items for a full refund.'],
  ['Are the products really made by OFWs?', 'Every design comes from our community of Filipinos working abroad.'],
  ['Do you do bulk or community orders?', 'Yes — message us for group orders for associations and events.'],
]

export const instagram = { handle: 'polipinopinas', posts: ['DgOD38eEU37', 'DglGVgroOMb', 'DgLgsLsEbhZ', 'DgSHEtTEUi9', 'DgIu30Sx9qO', 'DgLKkdekeFz'] }

// Search: every term must appear somewhere in the product's text.
const norm = (t) => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
export const searchProducts = (q) => {
  const terms = norm(q).split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return products.filter((p) => {
    const hay = norm([p.title, p.vendor, p.type, p.badge, ...(p.variants?.map((v) => v.name) ?? []), p.type === 'pantry' ? 'delicacies food pantry' : '', p.type === 'tee' ? 'shirt t-shirt clothing' : ''].join(' '))
    return terms.every((t) => hay.includes(t))
  })
}
export const popularSearches = ['Taho', 'Tee', 'Hoodie', 'Bayong', 'Mug', 'Pancit']
