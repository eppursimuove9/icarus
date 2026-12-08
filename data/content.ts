import type { FlavorId } from "./flavors";

export type Review = {
  name: string;
  city: string;
  flavor: FlavorId;
  rating: number;
  text: string;
};

/** Sample reviews for a fictional brand (not shown as structured data). */
export const reviews: Review[] = [
  {
    name: "Maya R.",
    city: "Austin, TX",
    flavor: "solar-mango",
    rating: 5,
    text: "Tastes like actual mango, not mango candy. It's in my bag for every 6 a.m. climb.",
  },
  {
    name: "Jordan T.",
    city: "Brooklyn, NY",
    flavor: "sky-rush",
    rating: 5,
    text: "Sky Rush is unreasonably cold-tasting. The mint is subtle, the lemon is loud. Love it.",
  },
  {
    name: "Priya S.",
    city: "Denver, CO",
    flavor: "zero-cloud",
    rating: 5,
    text: "Finally a zero sugar one that doesn't taste like a chemistry set. Peach and yuzu, clean finish.",
  },
  {
    name: "Leo M.",
    city: "Miami, FL",
    flavor: "wax-melt-cherry",
    rating: 4,
    text: "The vanilla at the end of Wax Melt Cherry is wild. Would fly into the sun for another 24-pack.",
  },
  {
    name: "Ana G.",
    city: "San Diego, CA",
    flavor: "sky-rush",
    rating: 5,
    text: "Flight Sticks live in my carry-on. Water bottle, one stick, done. Best travel hack this year.",
  },
  {
    name: "Chris B.",
    city: "Chicago, IL",
    flavor: "solar-mango",
    rating: 5,
    text: "Design nerd here: the can alone sold me. The 500 ml gets me through a full studio session.",
  },
  {
    name: "Sam K.",
    city: "Portland, OR",
    flavor: "zero-cloud",
    rating: 4,
    text: "Lightly sparkling, not too sweet, 80 mg is the right amount for me. Good, honest can.",
  },
  {
    name: "Dani F.",
    city: "Los Angeles, CA",
    flavor: "wax-melt-cherry",
    rating: 5,
    text: "Cherry plus grapefruit should not work this well. My whole skate crew switched.",
  },
];

export type Stockist = {
  city: string;
  region: string;
  spots: string[];
  image: string;
  imageAlt: string;
};

/** Sample stockist list for a fictional brand. */
export const stockists: Stockist[] = [
  {
    city: "Los Angeles",
    region: "CA",
    spots: ["Venice Corner Market", "Highland Park Bodega", "Echo Climb Gym"],
    image: "/images/lifestyle/skate.jpg",
    imageAlt: "Skateboarder kicking over a ramp edge at sunset",
  },
  {
    city: "San Diego",
    region: "CA",
    spots: ["Ocean Beach Surf Supply", "North Park Grocer"],
    image: "/images/lifestyle/surf.jpg",
    imageAlt: "Surfer riding inside a turquoise barrel wave",
  },
  {
    city: "Denver",
    region: "CO",
    spots: ["Mile High Outfitters", "RiNo Daily Market"],
    image: "/images/lifestyle/above-clouds.jpg",
    imageAlt: "Snowy mountain peaks rising above a sea of clouds at dusk",
  },
  {
    city: "Austin",
    region: "TX",
    spots: ["South Congress Pantry", "Barton Springs Kiosk"],
    image: "/images/lifestyle/runner.jpg",
    imageAlt: "Runner on a country road under a wide blue sky",
  },
  {
    city: "Brooklyn",
    region: "NY",
    spots: ["Bushwick Deli & Co.", "Gowanus Bouldering"],
    image: "/images/lifestyle/stairs.jpg",
    imageAlt: "Close-up of running shoes climbing concrete stairs",
  },
  {
    city: "Miami",
    region: "FL",
    spots: ["Wynwood Corner Store", "South Beach Juice Lab"],
    image: "/images/lifestyle/sunset.jpg",
    imageAlt: "Orange sun setting over a misty lake with a small boat",
  },
];

export type Faq = { q: string; a: string; group: "Product" | "Orders" | "Brand" };

export const faqs: Faq[] = [
  {
    group: "Product",
    q: "How much caffeine is in an Icarus energy drink?",
    a: "Every 250 ml can and every Flight Stick contains 80 mg of caffeine from green coffee beans (32 mg per 100 ml). A 500 ml can contains 160 mg. For reference, that is roughly the same as one or two cups of brewed coffee.",
  },
  {
    group: "Product",
    q: "Who should not drink Icarus?",
    a: "Icarus is not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine. Please don't mix it with alcohol, and keep your total daily caffeine intake within the guidance of your local health authority.",
  },
  {
    group: "Product",
    q: "Which Icarus flavors are zero sugar?",
    a: "Zero Cloud is zero sugar only. Solar Mango and Sky Rush come in both regular and Zero Sugar versions, and both Flight Stick powders are zero sugar. Zero sugar products have about 10 calories per serving and are sweetened with erythritol and a little sucralose.",
  },
  {
    group: "Product",
    q: "What sizes and formats are available?",
    a: "Icarus comes in 250 ml cans and 500 ml cans in 4, 12 and 24 packs, plus Flight Sticks: zero sugar powder sachets you mix with 250 ml of water, sold in boxes of 10, 20 or 30. The Flight Pack is a variety box with all four flavors.",
  },
  {
    group: "Product",
    q: "Does Icarus improve performance or health?",
    a: "No. We make no health or performance claims. Icarus is a tasty, lightly sparkling caffeinated drink. Enjoy it for the flavor, as part of a varied and balanced diet.",
  },
  {
    group: "Product",
    q: "How do I use Flight Sticks?",
    a: "Tear open one stick, pour it into 250 ml (about 8.5 fl oz) of cold water, shake or stir for a few seconds and drink. One stick equals one 250 ml can in caffeine (80 mg).",
  },
  {
    group: "Orders",
    q: "Can I actually order on this website?",
    a: "No. This is a portfolio demo. The cart works and the checkout flow can be explored, but no real orders or payments are processed and nothing is shipped.",
  },
  {
    group: "Orders",
    q: "How does shipping work?",
    a: "In this demo, orders over $40 show free shipping and smaller orders show a flat $5.99 rate. In a real store this would connect to Shopify's shipping settings.",
  },
  {
    group: "Brand",
    q: "Why is the brand called Icarus?",
    a: "Icarus flew higher than anyone with wings of feathers and wax. We love the audacity, and we took the lesson too: go high, but know your limits. That's why every can lists its caffeine clearly and why we stop at 80 mg per 250 ml.",
  },
  {
    group: "Brand",
    q: "Is Icarus a real company?",
    a: "Icarus is a fictional brand designed and built as a web development portfolio project. Products, prices, reviews and stockists are sample content.",
  },
];

export const benefits = [
  {
    stat: "80",
    unit: "mg",
    title: "Caffeine, clearly labeled",
    text: "From green coffee beans. 80 mg per 250 ml, never hidden in a proprietary blend.",
  },
  {
    stat: "0",
    unit: "g",
    title: "Sugar in Zero editions",
    text: "Zero Cloud, the Zero Sugar cans and every Flight Stick have 0 g sugar and about 10 calories.",
  },
  {
    stat: "100",
    unit: "%",
    title: "Natural fruit flavors",
    text: "Mango, raspberry, cherry, peach. Colors from beta-carotene, spirulina and beetroot.",
  },
  {
    stat: "3",
    unit: "B",
    title: "B-vitamins",
    text: "Niacin, B6 and B12 in every serving, listed with exact amounts on every label.",
  },
];
