/* D Cakes · Central business data & content */

export const SITE = {
  name: "D Cakes",
  tagline: "Cake shop, Kuthuparamba",
  logo: "/logo.png",
  rating: "4.9",
  reviewCount: "240+",
  priceRange: "₹400 to ₹1,600",
  phoneDisplay: "+91 99959 58933",
  phoneHref: "tel:+919995958933",
  whatsappNumber: "919995958933",
  hours: "Open daily, 10 am to 9 pm",
  hoursShort: "Open daily till 9 pm",
  addressShort: "Kinavakkal-Vengad Rd, Kuthuparamba, Kerala 670643",
  address:
    "Assainar Haji Shopping Complex Mosque, Kinavakkal – Vengad Rd, near Kinavakkal, Kuthuparamba, Thalassery, Kerala 670643",
  mapsUrl:
    "https://www.google.com/maps/place/D+Cakes/@11.8320197,75.5424338,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba42f429c5d63b3:0x1d18bcaf5a466eb3!8m2!3d11.8320197!4d75.5450087!16s%2Fg%2F11qgz24f3c",
  mapsEmbed:
    "https://www.google.com/maps?q=D+Cakes,+Kinavakkal,+Kuthuparamba,+Kerala+670643&z=16&output=embed",
  instagram: "https://www.instagram.com/",
  services: ["Dine-in", "Takeaway", "Same-Day & Scheduled Delivery"],
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT_LINK = waLink(
  "Hi D Cakes! I would like to enquire about ordering a cake."
);

/* Signature Menu */

export type CakeCategory =
  | "Signature Chocolate"
  | "Nut & Praline"
  | "Fresh Cream & Fruit"
  | "Custom Celebration";

export const CAKE_CATEGORIES: ("All" | CakeCategory)[] = [
  "All",
  "Signature Chocolate",
  "Nut & Praline",
  "Fresh Cream & Fruit",
  "Custom Celebration",
];

export interface Cake {
  id: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  category: CakeCategory;
  tags: string[];
  image: string;
  alt: string;
  badge?: string;
}

const px = (id: number, w: number, ext: "jpeg" | "png" = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}`;

export const CAKES: Cake[] = [
  {
    id: "chocoflakes-truffle",
    name: "Signature Chocoflakes Truffle",
    price: "₹750",
    unit: "/ 1 kg",
    description:
      "Belgian dark ganache layered with crispy chocoflakes. Our most ordered cake, by a distance.",
    category: "Signature Chocolate",
    tags: ["Belgian Ganache", "Chocoflakes Crunch", "1 kg"],
    image: px(19490394, 1000),
    alt: "Rich chocolate truffle cake with a glossy drizzle, close-up",
    badge: "Most ordered",
  },
  {
    id: "almond-hazelnut-praline",
    name: "Roasted Almond & Hazelnut Praline",
    price: "₹950",
    unit: "/ 1 kg",
    description:
      "Nutty sponge, caramelised praline crunch and a smooth roasted-nut buttercream.",
    category: "Nut & Praline",
    tags: ["Roasted Almond", "Hazelnut Praline", "1 kg"],
    image: px(4727606, 1000),
    alt: "Chocolate hazelnut cake slice with creamy icing beside whole hazelnuts",
  },
  {
    id: "velvet-berry-mascarpone",
    name: "Velvet Berry & Mascarpone Cream",
    price: "₹850",
    unit: "/ 1 kg",
    description:
      "Light vanilla bean sponge, whipped fresh cream and a tart berry compote.",
    category: "Fresh Cream & Fruit",
    tags: ["Fresh Cream", "Berry Compote", "1 kg"],
    image: px(9553729, 1000),
    alt: "Celebration cake adorned with fresh figs, berries and apricots",
  },
  {
    id: "bespoke-celebration",
    name: "Bespoke Theme Celebration Cake",
    price: "₹1,200 – ₹1,600",
    unit: "",
    description:
      "Send us a photo and we will make it. Weddings, birthdays, milestones, any theme.",
    category: "Custom Celebration",
    tags: ["From your photo", "Tiered options", "₹1,200 to ₹1,600"],
    image: px(29051739, 1000),
    alt: "Elegant floral celebration cakes arranged with greenery",
    badge: "Made to order",
  },
  {
    id: "dutch-chocolate-ganache",
    name: "Classic Dutch Chocolate Ganache",
    price: "₹650",
    unit: "/ 1 kg",
    description:
      "Moist dark cocoa layers finished with a glossy chocolate glaze.",
    category: "Signature Chocolate",
    tags: ["Dutch Cocoa", "Mirror Glaze", "1 kg"],
    image: px(30699756, 1000),
    alt: "Decadent chocolate layer cake slice with ganache on a plate",
  },
  {
    id: "pistachio-rose-tres-leches",
    name: "Pistachio Rose Tres Leches",
    price: "₹900",
    unit: "/ 1 kg",
    description:
      "Saffron and rose milk-soaked sponge, topped with crushed Iranian pistachios.",
    category: "Nut & Praline",
    tags: ["Saffron-Rose Milk", "Iranian Pistachio", "1 kg"],
    image: px(32039107, 1000),
    alt: "Pistachio cake decorated with a heart-shaped arrangement of nuts",
  },
  {
    id: "caramel-butterscotch-crunch",
    name: "Caramel Butterscotch Crunch",
    price: "₹600",
    unit: "/ 1 kg",
    description:
      "House-made butterscotch brittle with light whipped cream.",
    category: "Fresh Cream & Fruit",
    tags: ["Butterscotch Brittle", "Whipped Cream", "1 kg"],
    image: px(14841923, 1000),
    alt: "Slice of caramel-topped cake on a rustic ceramic plate",
  },
  {
    id: "bento-celebration-box",
    name: "Mini Tasting & Bento Celebration Box",
    price: "₹400",
    unit: "/ box",
    description:
      "A small celebration cake in one of our regular flavours. Right for two to four people.",
    category: "Custom Celebration",
    tags: ["Serves 2 to 4", "Hand piped", "Boxed"],
    image: px(16195010, 1000),
    alt: "Minimalist mini bento cake with a single candle on a pedestal stand",
  },
];

/* Hero & Story imagery */

export const IMAGERY = {
  heroBackground: px(40509310, 1920, "png"),
  heroCake: px(41253910, 1200),
  bookingTable: px(31266998, 1100),
  story: [
    {
      src: px(1998894, 900),
      alt: "Fresh cream dessert layered with strawberries",
      caption: "Fresh cream",
    },
    {
      src: px(14050799, 900),
      alt: "Pastry chef hand-piping caramel onto a chocolate cake",
      caption: "Piping",
    },
    {
      src: px(17593901, 900),
      alt: "Dark chocolate cake being sliced, styled with petals",
      caption: "Chocolate",
    },
  ],
} as const;

export const GALLERY = [
  { src: px(31378022, 700), alt: "Layered cake with chocolate and strawberries", w: "w-[62vw] sm:w-[340px]" },
  { src: px(34614224, 700), alt: "White floral piped cake", w: "w-[48vw] sm:w-[260px]" },
  { src: px(30575774, 700), alt: "Chocolate cake topped with pistachios", w: "w-[62vw] sm:w-[380px]" },
  { src: px(15384762, 700), alt: "Pink layered cake slices with strawberries", w: "w-[54vw] sm:w-[300px]" },
  { src: px(17012852, 700), alt: "Small birthday cake with a candle", w: "w-[48vw] sm:w-[260px]" },
  { src: px(9501658, 700), alt: "Chocolate caramel slices on a board", w: "w-[62vw] sm:w-[360px]" },
  { src: px(4732107, 700), alt: "Slice of chocolate hazelnut cake with tea", w: "w-[54vw] sm:w-[300px]" },
  { src: px(31378017, 700), alt: "Chocolate cake slice with white chocolate drizzle", w: "w-[48vw] sm:w-[280px]" },
];

/* Guest Reviews (verbatim, Google) */

export interface Review {
  name: string;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Sindhu Sreejayan",
    text: "Absolute perfection! Ordered a custom cake for a family celebration, and it exceeded all expectations. Not only did it look stunning and exactly like the reference design we wanted, but the taste, moisture, and fresh cream quality were top-notch.",
  },
  {
    name: "Pooja Pradeep",
    text: "I have been purchasing cakes from D Cakes for a long time, and they have truly become a part of every special occasion in our home. Their cakes are always delicious, the customer service is excellent, and the prices are very reasonable.",
  },
  {
    name: "Sreejayan PV",
    text: "One of the best spots around Thalassery for fresh treats and custom celebration cakes! The attention to detail in their presentation is wonderful, and every flavor we've tried has been delicious and fresh.",
  },
];

/* Navigation */

export const NAV_LINKS = [
  { label: "Signature Cakes", href: "#menu" },
  { label: "Custom Cakes", href: "#custom" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Order", href: "#book" },
  { label: "Visit", href: "#visit" },
] as const;
