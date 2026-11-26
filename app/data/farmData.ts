export interface Product {
  id: string;
  name: string;
  category: "eggs" | "poultry" | "essentials" | "bulk";
  tag: string;
  price: string;
  unit: string;
  rating: number;
  description: string;
  specs: string[];
  image: string;
  organic: boolean;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "birds" | "eggs" | "farm" | "process";
  tag: string;
  description: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  tag: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export const FARM_STATS = [
  { number: "15,000+", label: "Happy Local Families" },
  { number: "100%", label: "Antibiotic & Hormone-Free" },
  { number: "4.9 ★", label: "Average Customer Rating" },
  { number: "35 Acres", label: "Pasture Roaming Space" },
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: "free-range-eggs",
    name: "Pasture-Raised Country Eggs (Desi)",
    category: "eggs",
    tag: "Daily Harvest",
    price: "₹180",
    unit: "Pack of 12",
    rating: 4.9,
    description: "Laid by naturally foraging desi hens grazing freely on organic pastures with rich herbs and grains.",
    specs: ["Deep amber yolk", "High Omega-3", "Zero hormone feed", "Delivered within 24 hrs of lay"],
    image: "/images/pasture-harvest-eggs.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "omega3-golden-eggs",
    name: "Golden Yolk Omega-3 Farm Eggs",
    category: "eggs",
    tag: "Fitness Favorite",
    price: "₹160",
    unit: "Pack of 12",
    rating: 4.8,
    description: "Enriched naturally through a diet of flaxseed and greens for maximum nutrition, heart health, and energy.",
    specs: ["Lab tested Omega-3", "Strong shell", "Graded and cleaned", "Eco-friendly carton packaging"],
    image: "/images/golden-yolk-closeup.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "whole-farm-chicken",
    name: "Tender Free-Range Whole Chicken",
    category: "poultry",
    tag: "Premium Quality",
    price: "₹340",
    unit: "per kg (Gross wt)",
    rating: 4.9,
    description: "Raised ethically with ample sun and exercise, resulting in tender, juicy meat with rich natural flavor.",
    specs: ["100% Antibiotic residue-free", "Cleaned & dressed", "Chilled, never frozen", "Temperature-controlled pack"],
    image: "/images/hero-pasture-chickens.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "curry-cut-chicken",
    name: "Fresh Farm Curry Cut (Skinless/Skin-on)",
    category: "poultry",
    tag: "Chef's Pick",
    price: "₹360",
    unit: "per kg",
    rating: 4.9,
    description: "Conveniently chopped into juicy, bone-in curry pieces. Ideal for traditional curries, biryani, and stews.",
    specs: ["Even bite-sized cuts", "Hand-trimmed fat", "Hygienically vacuum sealed", "Zero water retention"],
    image: "/images/fresh-chicken-cuts.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "kadaknath-chicken",
    name: "Original Kadaknath Heritage Bird",
    category: "poultry",
    tag: "Specialty Breed",
    price: "₹850",
    unit: "per kg",
    rating: 5.0,
    description: "The renowned black chicken famed for high protein, low cholesterol, and therapeutic nutrition.",
    specs: ["Authentic black meat", "Very low fat content", "Raised 180+ days naturally", "High iron & antioxidants"],
    image: "/images/kadaknath-heritage.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "organic-poultry-manure",
    name: "Aged Organic Poultry Compost Manure",
    category: "essentials",
    tag: "Soil Booster",
    price: "₹350",
    unit: "25 kg Sack",
    rating: 4.8,
    description: "Fully composted, nutrient-dense natural organic fertilizer perfect for vegetable gardens and orchards.",
    specs: ["Rich in Nitrogen & Phosphorus", "Weed seed free", "Deodorized & aged", "100% natural organic"],
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    organic: true,
    featured: false,
  },
  {
    id: "bulk-horeca-supply",
    name: "B2B Commercial & Kitchen Supply",
    category: "bulk",
    tag: "Wholesale Partner",
    price: "Wholesale Rates",
    unit: "Custom Crate & Bulk",
    rating: 4.9,
    description: "Dedicated supply chain for top hotels, cloud kitchens, bakeries, and organic gourmet supermarkets.",
    specs: ["Daily scheduled morning delivery", "FSSAI compliance batch certificates", "Custom portioning", "Credit billing support"],
    image: "/images/cold-chain-delivery.jpg",
    organic: true,
    featured: true,
  },
  {
    id: "natural-grain-feed",
    name: "Farm-Blended Herbal Bird Feed",
    category: "essentials",
    tag: "Feed Blend",
    price: "₹650",
    unit: "20 kg Bag",
    rating: 4.7,
    description: "Proprietary blend of crushed maize, soy, marigold petals, neem leaves, and natural mineral supplements.",
    specs: ["All natural grains", "Herbal immunity boosters", "Zero artificial colorants", "Non-GMO certified grains"],
    image: "https://images.unsplash.com/photo-1635843109366-cb4606531a53?auto=format&fit=crop&w=800&q=80",
    organic: true,
    featured: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Free-Range Pasture Grazing",
    category: "birds",
    tag: "Open Roam",
    description: "Our flock enjoys freedom of open green pastures and clean sunshine every day.",
    image: "/images/hero-pasture-chickens.jpg",
  },
  {
    id: "gal-2",
    title: "Morning Egg Collection",
    category: "eggs",
    tag: "Farm Fresh",
    description: "Eggs hand-collected each morning from clean wooden nesting straw boxes.",
    image: "/images/pasture-harvest-eggs.jpg",
  },
  {
    id: "gal-3",
    title: "Eco-Friendly Egg Packaging",
    category: "process",
    tag: "Sustainable",
    description: "Recycled biodegradable molded pulp egg cartons ensuring safety and zero plastic waste.",
    image: "/images/eco-egg-cartons.jpg",
  },
  {
    id: "gal-4",
    title: "Heritage Kadaknath Flock",
    category: "birds",
    tag: "Heritage Breed",
    description: "Authentic black-plumage Kadaknath birds raised over 180 days on open Telangana pastures.",
    image: "/images/kadaknath-heritage.jpg",
  },
  {
    id: "gal-5",
    title: "Chef-Grade Curry Cuts",
    category: "process",
    tag: "Butchery",
    description: "Hygienically trimmed, chilled free-range chicken cuts ready for traditional curries.",
    image: "/images/fresh-chicken-cuts.jpg",
  },
  {
    id: "gal-6",
    title: "Golden Yolk Kitchen Test",
    category: "eggs",
    tag: "Nutritional Value",
    description: "Rich, firm golden yolks indicative of high carotenoids and rich forage.",
    image: "/images/golden-yolk-closeup.jpg",
  },
  {
    id: "gal-7",
    title: "Cold-Chain Fleet Loading",
    category: "process",
    tag: "Logistics",
    description: "Refrigerated vans dispatched at 6 AM for doorstep delivery before breakfast.",
    image: "/images/cold-chain-delivery.jpg",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Arvind Rao",
    role: "Pediatrician & Family Health Advocate",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    quote: "Finding authentic antibiotic-free poultry in Hyderabad was tough until we discovered MSN Farms. The taste difference in the broth and eggs is night and day.",
  },
  {
    id: "test-2",
    name: "Chef Radhika Nair",
    role: "Head Chef, Artisan Kitchen Bistro",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    quote: "The texture and firmness of their country chicken cuts and the golden yolk stability make MSN Farms our exclusive poultry partner for our gourmet menu.",
  },
  {
    id: "test-3",
    name: "Karan Singhal",
    role: "CrossFit Coach & Marathoner",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    quote: "I consume 6 eggs daily for my protein goals. The freshness and absence of chemical smells in MSN Farms' Omega-3 eggs make them unmatched.",
  },
];

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    id: "post-1",
    title: "The Truth About Brown vs White Eggs: What Really Matters?",
    slug: "brown-vs-white-eggs-truth",
    tag: "Nutrition",
    readTime: "4 min read",
    date: "November 18, 2026",
    author: "Farm Vet Team",
    excerpt: "Does shell color indicate nutritional value? Uncover the science behind egg shells, yolk color, and why hen diet is what truly dictates nutrition.",
    image: "/images/golden-yolk-closeup.jpg",
    content: [
      "The color of an eggshell is determined strictly by the genetics of the hen laying it. Leghorn hens typically lay white eggs, while Rhode Island Reds and heritage desi breeds produce tan, brown, or speckled shells.",
      "What actually determines nutritional density is not shell pigment, but what the hen ate and how she lived. Pasture-raised birds that forage on seeds, green shoots, and insects produce eggs with twice the vitamin E, 38% higher vitamin A, and up to three times more Omega-3 fatty acids than caged birds on standard feed.",
      "Look for vibrant orange-amber yolks that stand tall in the pan. A deep yolk signifies carotenoids from fresh greens—a telltale sign of authentic farm freshness.",
    ],
  },
  {
    id: "post-2",
    title: "Why Antibiotic-Free Matters for Your Family's Health",
    slug: "why-antibiotic-free-matters",
    tag: "Food Safety",
    readTime: "6 min read",
    date: "November 10, 2026",
    author: "Dr. Suresh Reddy",
    excerpt: "Industrial poultry often relies on preventative antibiotics. Learn why MSN Farms uses herbal immunity care to safeguard your gut biome.",
    image: "/images/hero-pasture-chickens.jpg",
    content: [
      "In factory farming, chickens are often packed closely together in low-air sheds, requiring regular sub-therapeutic doses of antibiotics to prevent outbreaks.",
      "Over time, this practice contributes to antibiotic resistance in bacteria and leaves microscopic residues in consumer food that can disturb sensitive digestive systems.",
      "At MSN Farms, we follow the humane preventative path: low-density flocks, natural sunlight, constant fresh pasture rotation, and botanical extracts like turmeric and neem in their drinking water to build robust, natural immunity without pharmaceuticals.",
    ],
  },
  {
    id: "post-3",
    title: "How to Cook Free-Range Country Chicken to Perfection",
    slug: "cooking-free-range-chicken-guide",
    tag: "Farm Kitchen",
    readTime: "5 min read",
    date: "October 29, 2026",
    author: "Chef Radhika Nair",
    excerpt: "Pasture-raised poultry has firmer muscle fiber and richer gelatin. Discover traditional slow-cooking tips to unlock unforgettable tenderness.",
    image: "/images/fresh-chicken-cuts.jpg",
    content: [
      "Because pasture-raised chickens get daily exercise, their muscle tissue is denser and richer in collagen and natural flavor compounds than soft, water-bloated broiler meat.",
      "To prepare free-range chicken, low and slow is your golden rule. A gentle braise, slow pressure cook, or clay pot simmer allows the rich collagen to melt into savory gelatin, creating a velvety gravy that coats every morsel.",
      "A quick 30-minute marinade with curd, lemon juice, turmeric, and ginger-garlic also breaks down fibers and enhances moisture retention before roasting or currying.",
    ],
  },
];

export const FAQS_DATA = [
  {
    q: "How fresh are MSN Farms eggs and poultry when delivered?",
    a: "Our eggs are gathered every morning and delivered to your doorstep within 24 to 36 hours of lay. For chicken, birds are processed early morning in our hygienic facility and transported in temperature-controlled chill boxes directly to your home—never frozen, never chemically preserved.",
  },
  {
    q: "Are your chickens really free-range and antibiotic-free?",
    a: "Yes, 100%. Our birds roam freely across our 35-acre pastures with direct sunlight and natural foraging. We never use preventive antibiotics, synthetic growth hormones, or chemical feed stimulants. Our farm practices are certified and open for family visits.",
  },
  {
    q: "Which areas in Hyderabad do you deliver to?",
    a: "We deliver across all major Hyderabad neighborhoods including Jubilee Hills, Banjara Hills, Gachibowli, Kondapur, Madhapur, Hitec City, Kokapet, Financial District, Secunderabad, and Begumpet. Morning delivery slots arrive between 6:30 AM and 9:30 AM.",
  },
  {
    q: "Do you offer wholesale supplies for restaurants and bakeries?",
    a: "Yes! We partner with leading restaurants, bakeries, caterers, and gourmet stores with bulk daily deliveries, customizable portion cuts, and competitive commercial wholesale pricing. Contact us or use our Services page to discuss requirements.",
  },
  {
    q: "Can families and school groups visit the farm?",
    a: "Absolutely! We love welcoming families, children, and food enthusiasts. We conduct weekend morning farm tours where kids can see hens grazing, learn about eco-farming, and collect fresh eggs. Please reserve your tour slot via our Contact page.",
  },
];

export const COMPARISON_DATA = [
  {
    feature: "Living Conditions",
    msn: "Open green pasture roam, 35+ acres with natural sunlight",
    industrial: "Crammed indoor battery cages with artificial lighting",
  },
  {
    feature: "Antibiotics & Hormones",
    msn: "100% Zero preventive antibiotics or growth hormones",
    industrial: "Frequent routine antibiotic feed additives",
  },
  {
    feature: "Diet & Feeding",
    msn: "Natural grains, seeds, forage, neem, and fresh greens",
    industrial: "Processed high-density mash with chemical additives",
  },
  {
    feature: "Freshness from Farm",
    msn: "Delivered within 24 hours of morning harvest",
    industrial: "Stored in commercial cold rooms for weeks",
  },
  {
    feature: "Packaging Quality",
    msn: "Recycled biodegradable egg cartons & chilled bio-packs",
    industrial: "Single-use plastic shrink wraps and non-recyclable trays",
  },
];
