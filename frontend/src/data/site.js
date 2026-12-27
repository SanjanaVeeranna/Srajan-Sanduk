// ===== SINGLE SOURCE OF TRUTH =====
// Edit this file to change contact details, products and copy.

export const SITE = {
  name: 'Srajan-Sanduk',
  tagline: 'Old traditions with a new touch',
  hindi: 'हस्तनिर्मित',
  instagram: 'srajan.sanduk',
  instagramUrl: 'https://www.instagram.com/srajan.sanduk',
  // Opens a direct message to the Instagram account
  dmUrl: 'https://ig.me/m/srajan.sanduk',
  location: 'Rudrapur, Uttarakhand',
}

// Instagram cannot pre-fill a message, so the text is copied for the customer to paste into the chat.
export const igLink = (text) => ({
  href: SITE.dmUrl,
  target: '_blank',
  rel: 'noreferrer',
  onClick: () => { navigator.clipboard?.writeText(text).catch(() => {}) },
})

export const igProduct = (p) =>
  igLink(`Namaste Srajan-Sanduk! I'd like to order:\n\n${p.name}\n\nPlease share colour/size options.`)

// Each category needs an `image` (photo in /public/products).
export const CATEGORIES = [
  { id: 'thali-posh', image: '/products/thali-posh.jpg', name: 'Thali Posh', hindi: 'थाली पोश', tint: '#F29A1F', art: 'round',
    blurb: 'Embroidered round covers with gota edging to dress the pooja thali.' },
  { id: 'chowki', image: '/products/chowki-cover.jpg', name: 'Chowki Covers', hindi: 'चौकी', tint: '#F29A1F', art: 'square',
    blurb: 'Swastik-bordered covers in rich colours for the chowki and aasan.' },
  { id: 'tulsi', image: '/products/tulsi-skirt.jpg', name: 'Tulsi Ji Skirt', hindi: 'तुलसी', tint: '#1FA7A0', art: 'skirt',
    blurb: 'A gathered, lace-trimmed dress for the holy Tulsi plant, made for every festival.' },
  { id: 'kalash', image: '/products/kalash-poshak.jpg', name: 'Kalash Poshak', hindi: 'कलश', tint: '#F29A1F', art: 'skirt',
    blurb: 'Dressed covers for the kalash with gota borders and fringed bases.' },
  { id: 'shagun', image: '/products/shagun-lifafa.jpg', name: 'Shagun Lifafa', hindi: 'शगुन', tint: '#5b2d91', art: 'round',
    blurb: 'Handmade shagun lifafa in sets, with Ganesh and kalash prints and a ribbon rose.' },
  { id: 'aasan', image: '/products/thali-posh-orange.jpg', name: 'Puja Aasan', hindi: 'आसन', tint: '#D6336C', art: 'round',
    blurb: 'Soft, padded seats with gold borders for daily prayer.' },
]

export const PRODUCTS = [
  { id: 'tulsi-skirt-red', name: 'Tulsi Ji Skirt, Red Net & Gold Lace', category: 'tulsi', occasion: 'Tulsi Vivah', tag: 'Bestseller',
    description: 'A gathered red skirt with gold lace borders and a fringed net dupatta for your Tulsi ji. Made for Tulsi Vivah and every festival. Colours and sizes on request.',
    image: '/products/tulsi-skirt.jpg', alt: 'Tulsi plant in a copper pot dressed in a red skirt with gold lace and a net dupatta with fringe' },
  { id: 'chowki-cover-blue', name: 'Embroidered Chowki Cover, Sky Blue', category: 'chowki', occasion: 'Festival', tag: 'Bestseller',
    description: 'Sky blue chowki covers with gold floral embroidery, mirror-work and a tassel fringe. Sit beautifully under the idol on your chowki or puja mandir. More colours and sizes on request.',
    image: '/products/chowki-cover.jpg', alt: 'Pair of sky blue chowki covers with gold floral mirror-work embroidery and tassel fringe' },
  { id: 'thali-posh-red', name: 'Floral Thali Posh, Red Phulkari', category: 'thali-posh', occasion: 'Daily Puja', tag: 'Bestseller',
    description: 'Round red thali posh with colourful floral thread embroidery, a gold edge and soft fringe, to dress the aarti thali. Other colours on request.',
    image: '/products/thali-posh.jpg', alt: 'Pair of round red thali posh with colourful floral thread embroidery and golden fringe' },
  { id: 'kalash-poshak', name: 'Kalash Poshak, Red & Orange', category: 'kalash', occasion: 'Puja & Navratri', tag: 'Bestseller',
    description: 'A red poshak with gota lace borders to dress your kalash and coconut, set on an orange embroidered base with golden fringe. A lovely centrepiece for Navratri and puja.',
    image: '/products/kalash-poshak.jpg', alt: 'Kalash with coconut dressed in a red poshak with gota borders on an orange embroidered fringed base' },
  { id: 'thali-posh-orange', name: 'Orange Gota-Work Thali Posh', category: 'thali-posh', occasion: 'Festival', tag: 'Bestseller',
    description: 'Orange thali posh with gold gota-work flowers and a rich golden fringe. Other colours on request.',
    image: '/products/thali-posh-orange.jpg', alt: 'Pair of round orange thali posh with gold sequin flower embroidery and golden fringe' },
  { id: 'shagun-lifafa', name: 'Shagun Lifafa Set', category: 'shagun', occasion: 'Wedding', tag: 'Bestseller',
    description: 'Handmade shagun lifafa with Ganesh and kalash prints and a ribbon rose. Lovely for weddings and gifting. Sets and quantities on request.',
    image: '/products/shagun-lifafa.jpg', alt: 'Set of yellow shagun lifafa envelopes with Ganesh and kalash prints, shown with a red thali posh, bindi, bangles and mehndi' },
]

export const STEPS = [
  { n: '१', title: 'Pick a treasure', text: 'Browse the Sanduk and choose what you love. More colours and sizes are available on request.' },
  { n: '२', title: 'Message on Instagram', text: 'Your product details are copied for you. Paste them in the chat and add your colour, size and date.' },
  { n: '३', title: 'We craft it', text: 'Each piece is stitched by hand to your colour, size and date.' },
  { n: '४', title: 'Delivered with care', text: 'We confirm the details, delivery and payment with you on Instagram.' },
]

export const PROCESS = [
  { title: 'Choose the fabric', text: 'Fabrics, laces and borders picked by hand, with upcycled fabric given a second life where possible.' },
  { title: 'Stitch & embroider', text: 'Every border, tassel and motif is sewn and finished by hand.' },
  { title: 'Finish with love', text: 'Checked and finished with care, ready for your puja or celebration.' },
]

// Customer words. The "Kind words" section on the home page appears only when this list has entries
// with real words, e.g. { name: 'Customer name', place: 'City', text: 'Their own words' }.
export const TESTIMONIALS = []

export const FAQS = [
  { q: 'How do I place an order?', a: 'Tap "Order on Instagram" on any product. The product details are copied for you, so just paste them in the chat and send. You can also use the enquiry form.' },
  { q: 'Can I get a different colour or size?', a: 'Yes. Most pieces are made to order, so colours, sizes and fabrics can be customised.' },
  { q: 'Do you take bulk orders and return gifts?', a: 'Yes. Thali posh and chowki covers make lovely return gifts for weddings and festivals. Message us with the quantity and date.' },
  { q: 'How long does an order take?', a: 'It depends on the piece and the season. Tell us the date you need it by on Instagram and we will confirm. Please order early for festivals.' },
  { q: 'Is online payment available?', a: 'Not yet. We confirm the order and share payment details on Instagram.' },
]

export const COLLECTIONS = [
  { id: 'diwali', name: 'Diwali & Lakshmi Puja', hindi: 'दीपावली', text: 'Rich reds and golds to dress the puja thali, chowki and aasan for Lakshmi puja.', tips: ['Made to order', 'Matching thali posh and chowki sets'], ids: ['thali-posh-red', 'thali-posh-orange', 'chowki-cover-blue'] },
  { id: 'navratri', name: 'Navratri & Kalash', hindi: 'नवरात्रि', text: 'Kalash poshak and chowki covers made to match your Devi sthapana.', tips: ['Made to order', 'Colours on request'], ids: ['kalash-poshak', 'chowki-cover-blue'] },
  { id: 'tulsi', name: 'Tulsi Vivah', hindi: 'तुलसी विवाह', text: 'Dress your Tulsi ji like a bride with a skirt, a dupatta and gota lace.', tips: ['Made to order', 'Colours and sizes on request'], ids: ['tulsi-skirt-red'] },
  { id: 'wedding', name: 'Weddings', hindi: 'विवाह', text: 'Puja sets for the mandap and the ghar pravesh, plus matching return gifts.', tips: ['Bulk quantities on request', 'Matching colour themes'], ids: ['shagun-lifafa', 'thali-posh-red', 'thali-posh-orange', 'chowki-cover-blue'] },
]
