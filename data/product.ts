import { CircleDot, Compass, Layers, Mountain, TreePine } from "lucide-react";

import type { Product, SizeOption, ViewMeta } from "@/types/product";

// The 5 "camera angles" every product photographs from. Add another
// entry here and every product in the catalog gains that view for free.
export const VIEW_META: ViewMeta[] = [
  { label: "Side Profile", Icon: Mountain },
  { label: "Top View", Icon: Compass },
  { label: "Sole Detail", Icon: Layers },
  { label: "Heel Counter", Icon: CircleDot },
  { label: "On Trail", Icon: TreePine },
];

// Filter chips shown on the list page. "All" is handled separately
// in the UI, so only list the real categories here.
export const CATEGORIES: string[] = ["All", "Trail", "Road", "Hike", "Casual"];

export const SIZES: SizeOption[] = [
  { value: "7", available: true },
  { value: "7.5", available: true },
  { value: "8", available: true },
  { value: "8.5", available: false },
  { value: "9", available: true },
  { value: "9.5", available: true },
  { value: "10", available: true },
  { value: "10.5", available: true },
  { value: "11", available: false },
  { value: "12", available: true },
];

export const ZOOM_FACTOR = 2.3;

// The full catalog. Add a new product by copying one of these
// objects — everything else (cards, gallery, filters) picks it up
// automatically.
export const PRODUCTS: Product[] = [
  {
    id: "aerlite-trail-runner",
    name: "Aerlite Trail Runner",
    subtitle: "Low-profile trail shoe · recycled mesh upper",
    category: "Trail",
    price: 189,
    originalPrice: 220,
    rating: 4.7,
    reviews: 312,
    sku: "AER-TRL-2201",
    description:
      "Built for broken ground. A rock-plate underfoot, a grippy lugged outsole, and a mesh upper that drains fast and dries faster. Light enough to forget about, tough enough to trust on the descents.",
    colors: [
      { id: "moss", name: "Moss", hex: "#4C6B54" },
      { id: "slate", name: "Slate", hex: "#435060" },
      { id: "sand", name: "Sand", hex: "#A98B5D" },
    ],
  },
  {
    id: "ridgeback-trail-boot",
    name: "Ridgeback Trail Boot",
    subtitle: "Mid-height boot · waterproof membrane",
    category: "Hike",
    price: 245,
    originalPrice: null,
    rating: 4.8,
    reviews: 164,
    sku: "RDG-BOT-1140",
    description:
      "A stiffer platform for loaded packs and loose scree. Reinforced toe cap, gusseted tongue to keep grit out, and a lug pattern that bites into wet rock.",
    colors: [
      { id: "charcoal", name: "Charcoal", hex: "#3B3F3D" },
      { id: "rust", name: "Rust", hex: "#8B4A2B" },
      { id: "olive", name: "Olive", hex: "#5C6B4A" },
    ],
  },
  {
    id: "velocity-road-racer",
    name: "Velocity Road Racer",
    subtitle: "Carbon-plated road shoe · 220g",
    category: "Road",
    price: 159,
    originalPrice: 179,
    rating: 4.5,
    reviews: 501,
    sku: "VEL-RD-0087",
    description:
      "A propulsive carbon plate and a fast-rebound midsole for tempo days and race day alike. Engineered mesh moves with your foot instead of against it.",
    colors: [
      { id: "cobalt", name: "Cobalt", hex: "#2E4B7A" },
      { id: "graphite", name: "Graphite", hex: "#3A3F46" },
      { id: "chalk", name: "Chalk", hex: "#C9CDC3" },
    ],
  },
  {
    id: "canyon-sport-sandal",
    name: "Canyon Sport Sandal",
    subtitle: "Adjustable straps · river-ready outsole",
    category: "Casual",
    price: 89,
    originalPrice: null,
    rating: 4.3,
    reviews: 98,
    sku: "CYN-SND-0512",
    description:
      "Quick-drying webbing straps and a razor-siped outsole that grips wet rock as well as dry trail. The one shoe that goes from the car park to the creek without complaint.",
    colors: [
      { id: "umber", name: "Umber", hex: "#7A5236" },
      { id: "sage", name: "Sage", hex: "#8A9A7E" },
      { id: "ink", name: "Ink", hex: "#2B2E2C" },
    ],
  },
  {
    id: "studio-court-trainer",
    name: "Studio Court Trainer",
    subtitle: "Everyday low-top · cupsole comfort",
    category: "Casual",
    price: 129,
    originalPrice: 150,
    rating: 4.6,
    reviews: 276,
    sku: "STU-CRT-3320",
    description:
      "A soft leather-look upper over a cushioned cupsole, built for the miles you walk without noticing. Clean lines that work with everything else in the closet.",
    colors: [
      { id: "bone", name: "Bone", hex: "#DAD6C9" },
      { id: "black", name: "Black", hex: "#22221F" },
      { id: "berry", name: "Berry", hex: "#6B2E4A" },
    ],
  },
  {
    id: "summit-alpine-boot",
    name: "Summit Alpine Boot",
    subtitle: "Insulated 3-season boot · crampon compatible",
    category: "Hike",
    price: 289,
    originalPrice: null,
    rating: 4.9,
    reviews: 87,
    sku: "SUM-ALP-9901",
    description:
      "Built for exposed ridgelines and early starts. A rigid shank, welded rand, and a warm liner rated for freezing starts and long approach days.",
    colors: [
      { id: "graphite-2", name: "Graphite", hex: "#33383A" },
      { id: "moss-2", name: "Moss", hex: "#4C6B54" },
      { id: "rust-2", name: "Rust", hex: "#8B4A2B" },
    ],
  },
];
