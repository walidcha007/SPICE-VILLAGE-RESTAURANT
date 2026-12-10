// Facts gathered from the Google Maps listing (via RestaurantGuru and Wanderlog mirrors).
// The menu is the owner's menu as published on RestaurantGuru; prices may have changed since.

export const RESTAURANT = {
  name: "Spice Village",
  street: "Via Franchino Gaffurio, 8",
  city: "20124 Milano MI",
  phone: "+39 02 3675 3230",
  phoneHref: "tel:+390236753230",
  rating: 4.6,
  reviews: 370,
  mapsUrl:
    "https://www.google.com/maps/place/SPICE+VILLAGE+RESTAURANT+MILANO+HALAL+FOODS/@45.484656,9.2100795,17z/data=!3m1!4b1!4m6!3m5!1s0x4786c71431a151b9:0xb596ca825224431e!8m2!3d45.484656!4d9.2100795!16s%2Fg%2F11s50tj9sl",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=SPICE+VILLAGE+RESTAURANT+MILANO+HALAL+FOODS,+Via+Franchino+Gaffurio+8,+20124+Milano",
  embedUrl:
    "https://www.google.com/maps?q=SPICE+VILLAGE+RESTAURANT+MILANO+HALAL+FOODS,+Via+Franchino+Gaffurio+8,+Milano&z=16&output=embed",
} as const

export type Lang = "it" | "en"
export type T = { it: string; en: string }

export type MenuItem = { name: string; price: number; veg?: boolean }
export type MenuGroup = { id: string; title: T; note?: T; items: MenuItem[] }

export const MENU: MenuGroup[] = [
  {
    id: "starters",
    title: { it: "Antipasti", en: "Starters" },
    items: [
      { name: "Samosa", price: 1.5, veg: true },
      { name: "Meat samosa", price: 2 },
      { name: "Chicken samosa", price: 2 },
      { name: "Chicken roll", price: 1.5 },
      { name: "Pakora", price: 3, veg: true },
      { name: "Paneer pakora", price: 4, veg: true },
      { name: "Palak pakora", price: 4, veg: true },
      { name: "Papad", price: 1, veg: true },
    ],
  },
  {
    id: "biryani",
    title: { it: "Biryani", en: "Biryani" },
    items: [
      { name: "Chicken biryani", price: 7 },
      { name: "Vegetable biryani", price: 7, veg: true },
      { name: "Chana biryani", price: 7, veg: true },
      { name: "Beef biryani", price: 8 },
      { name: "Lamb biryani", price: 10 },
      { name: "Prawn biryani", price: 10 },
      { name: "Chicken tikka biryani", price: 10 },
    ],
  },
  {
    id: "chicken",
    title: { it: "Pollo", en: "Chicken" },
    items: [
      { name: "Chicken karahi", price: 8 },
      { name: "Chicken curry", price: 8.5 },
      { name: "Butter chicken", price: 9 },
      { name: "Chicken korma", price: 9 },
      { name: "Chicken madras", price: 9 },
      { name: "Chicken vindaloo", price: 9 },
      { name: "Chicken tikka masala", price: 9.5 },
      { name: "Chicken jalfrezi", price: 10 },
      { name: "Chicken seekh kebab curry", price: 10 },
      { name: "Chicken korma desi", price: 7.5 },
      { name: "Chicken daal", price: 7.5 },
      { name: "Chicken chana", price: 7.5 },
      { name: "Chicken palak", price: 7.5 },
      { name: "Chicken vegetable", price: 7.5 },
    ],
  },
  {
    id: "beef",
    title: { it: "Manzo", en: "Beef" },
    items: [
      { name: "Beef curry", price: 8 },
      { name: "Beef karahi", price: 8 },
      { name: "Beef chana", price: 8 },
      { name: "Beef daal", price: 8 },
      { name: "Beef palak", price: 8 },
      { name: "Beef vegetable", price: 8 },
      { name: "Keema matar", price: 8 },
    ],
  },
  {
    id: "veg",
    title: { it: "Vegetariano", en: "Vegetarian" },
    items: [
      { name: "Tarka daal", price: 5, veg: true },
      { name: "Chana", price: 5, veg: true },
      { name: "Chana palak", price: 5, veg: true },
      { name: "Daal mash", price: 7, veg: true },
      { name: "Daal makhani", price: 7.5, veg: true },
      { name: "Matar paneer", price: 7.5, veg: true },
      { name: "Butter paneer", price: 7.5, veg: true },
      { name: "Shahi paneer", price: 7.5, veg: true },
      { name: "Paneer chana masala", price: 7.5, veg: true },
      { name: "Paneer karahi", price: 8.5, veg: true },
      { name: "Paneer tikka masala", price: 9.5, veg: true },
    ],
  },
  {
    id: "bread",
    title: { it: "Pane dal tandoor", en: "Tandoor breads" },
    items: [
      { name: "Tandoori roti", price: 1, veg: true },
      { name: "Tandoori naan", price: 1, veg: true },
      { name: "Butter naan", price: 2.5, veg: true },
      { name: "Garlic naan", price: 2.5, veg: true },
      { name: "Roghni naan", price: 2.5, veg: true },
      { name: "Cheese naan", price: 3, veg: true },
      { name: "Keema naan", price: 3 },
    ],
  },
  {
    id: "drinks",
    title: { it: "Lassi e tè", en: "Lassi & tea" },
    note: { it: "Anche bibite, acqua e tè freddo.", en: "Soft drinks, water and iced tea too." },
    items: [
      { name: "Lassi sweet", price: 3, veg: true },
      { name: "Lassi salt", price: 3, veg: true },
      { name: "Lassi mango", price: 3, veg: true },
      { name: "Lassi almond", price: 3, veg: true },
      { name: "Milk tea", price: 1.5, veg: true },
      { name: "Masala tea", price: 2, veg: true },
      { name: "Ginger tea", price: 2, veg: true },
      { name: "Green tea", price: 2, veg: true },
      { name: "Black tea with mint", price: 2, veg: true },
    ],
  },
  {
    id: "desserts",
    title: { it: "Dolci", en: "Desserts" },
    items: [
      { name: "Gulab jamun", price: 1, veg: true },
      { name: "Kheer", price: 3, veg: true },
    ],
  },
]

export function formatPrice(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: value % 1 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value)
}

export type SignatureDish = {
  title: T
  subtitle: T
  label: T
  eyebrow: T
  menuName: string
  price?: number
  image: string
  alt: T
  description: T
  ingredients: { it: string[]; en: string[] }
  accent: string
}

export const SIGNATURE: SignatureDish[] = [
  {
    title: { it: "Pollo", en: "Chicken" },
    subtitle: { it: "Biryani", en: "Biryani" },
    label: { it: "Biryani di pollo", en: "Chicken biryani" },
    eyebrow: { it: "Piatto unico", en: "A meal on its own" },
    menuName: "Chicken biryani",
    price: 7,
    image: "/images/dishes/biryani.webp",
    alt: { it: "Un piatto ovale di biryani di riso basmati speziato", en: "An oval plate of spiced basmati biryani" },
    description: {
      it: "Riso basmati cotto a strati con pollo marinato e spezie intere, profumato e leggermente piccante.",
      en: "Basmati rice layered with marinated chicken and whole spices: fragrant, with a gentle heat.",
    },
    ingredients: {
      it: ["Riso basmati", "Pollo", "Cipolla", "Spezie intere", "Coriandolo"],
      en: ["Basmati rice", "Chicken", "Onion", "Whole spices", "Coriander"],
    },
    accent: "#f2b84b",
  },
  {
    title: { it: "Paneer", en: "Paneer" },
    subtitle: { it: "Tikka masala", en: "Tikka masala" },
    label: { it: "Paneer tikka masala", en: "Paneer tikka masala" },
    eyebrow: { it: "Vegetariano", en: "Vegetarian" },
    menuName: "Paneer tikka masala",
    price: 9.5,
    image: "/images/dishes/tikka-masala.webp",
    alt: { it: "Paneer in salsa tikka masala in una ciotola di rame", en: "Paneer in tikka masala sauce in a copper bowl" },
    description: {
      it: "Cubetti di paneer in una salsa cremosa di pomodoro, burro e spezie. Da accompagnare con un naan.",
      en: "Cubes of paneer in a creamy tomato, butter and spice sauce. Best with a naan on the side.",
    },
    ingredients: {
      it: ["Paneer", "Pomodoro", "Panna", "Burro", "Garam masala"],
      en: ["Paneer", "Tomato", "Cream", "Butter", "Garam masala"],
    },
    accent: "#ec8f6a",
  },
  {
    title: { it: "Pollo al", en: "Chicken" },
    subtitle: { it: "Curry", en: "Curry" },
    label: { it: "Curry di pollo e naan", en: "Chicken curry & naan" },
    eyebrow: { it: "Con naan dal tandoor", en: "With tandoor naan" },
    menuName: "Chicken curry",
    price: 8.5,
    image: "/images/dishes/curry-naan.webp",
    alt: { it: "Naan dal tandoor accanto a un curry di pollo", en: "Tandoor naan next to a chicken curry" },
    description: {
      it: "Il curry di casa, lento e speziato, con un naan caldo appena uscito dal tandoor per raccogliere il sugo.",
      en: "The house curry, slow-cooked and well spiced, with a hot naan straight from the tandoor to mop it up.",
    },
    ingredients: {
      it: ["Pollo", "Cipolla", "Zenzero", "Aglio", "Naan al burro"],
      en: ["Chicken", "Onion", "Ginger", "Garlic", "Butter naan"],
    },
    accent: "#e6a07a",
  },
  {
    title: { it: "Agnello", en: "Lamb" },
    subtitle: { it: "Biryani", en: "Biryani" },
    label: { it: "Biryani di agnello", en: "Lamb biryani" },
    eyebrow: { it: "Piatto unico", en: "A meal on its own" },
    menuName: "Lamb biryani",
    price: 10,
    image: "/images/dishes/lamb-biryani.webp",
    alt: { it: "Biryani con pezzi di carne in salsa", en: "Biryani topped with pieces of meat in sauce" },
    description: {
      it: "Agnello halal cotto a lungo nelle spezie, servito sul riso basmati. La porzione basta per una cena.",
      en: "Halal lamb cooked low and slow in spices, served over basmati rice. A portion is a whole dinner.",
    },
    ingredients: {
      it: ["Agnello halal", "Riso basmati", "Yogurt", "Spezie intere", "Menta"],
      en: ["Halal lamb", "Basmati rice", "Yogurt", "Whole spices", "Mint"],
    },
    accent: "#e9a1a8",
  },
  {
    title: { it: "Aloo", en: "Aloo" },
    subtitle: { it: "Gobi", en: "Gobi" },
    label: { it: "Aloo gobi", en: "Aloo gobi" },
    eyebrow: { it: "Dal banco caldo", en: "From the hot counter" },
    menuName: "Aloo gobi",
    image: "/images/dishes/aloo-gobi.webp",
    alt: { it: "Cavolfiore e patate alla curcuma", en: "Cauliflower and potatoes with turmeric" },
    description: {
      it: "Cavolfiore e patate saltati con curcuma, cumino e carote. Vegetariano, spesso pronto al banco.",
      en: "Cauliflower and potatoes tossed with turmeric, cumin and carrot. Vegetarian, often ready at the counter.",
    },
    ingredients: {
      it: ["Cavolfiore", "Patate", "Carote", "Curcuma", "Cumino"],
      en: ["Cauliflower", "Potato", "Carrot", "Turmeric", "Cumin"],
    },
    accent: "#b9cf86",
  },
]

export const REVIEWS = [
  {
    name: "Tarun J.",
    quote: "The Chicken Tikka was phenomenal – perfectly marinated, juicy on the inside.",
  },
  {
    name: "Trevor",
    quote: "The sauces authentic and flavourful… The servings were very generous.",
  },
  {
    name: "Umer D.",
    quote: "Amazing place with a great variety of food at reasonable prices.",
  },
]
