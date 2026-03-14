const PRODUCTS = [
  {
    id: 1,
    name: "Soma Slim XS Wood Top",
    price: 699,
    originalPrice: 849,
    category: "Decor",
    rating: 4.7,
    reviews: 312,
    description:
      "Hand-crafted accent piece with solid stone base and upper wood frame.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=500&fit=crop",
  },
  {
    id: 2,
    name: "Sculpture Coffee Table",
    price: 503,
    originalPrice: 650,
    category: "Living room",
    rating: 4.8,
    reviews: 198,
    description:
      "A triumph of minimalist design combining natural and man-made materials.",
    image:
      "https://images.unsplash.com/photo-1713184367696-507ea9fe27b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNvZmZlZSUyMHRhYmxlfGVufDB8fDB8fHww",
  },
  {
    id: 3,
    name: "Tuber Large Ceramic Vase",
    price: 113,
    originalPrice: 159,
    category: "Decor",
    rating: 4.5,
    reviews: 541,
    description:
      "Simple post-modern design that works well with a variety of styles.",
    image:
      "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=500&h=500&fit=crop",
  },
  {
    id: 4,
    name: "Accent Side Table",
    price: 237,
    originalPrice: 310,
    category: "Decor",
    rating: 4.6,
    reviews: 287,
    description:
      "Experience modern art with this beautiful mid-century accent table.",
    image:
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=500&h=500&fit=crop",
  },
  {
    id: 5,
    name: "Linen Lounge Chair",
    price: 1250,
    originalPrice: 1490,
    category: "Living room",
    rating: 4.9,
    reviews: 156,
    description:
      "Sumptuous linen upholstery on a solid oak dowel frame. Timeless comfort.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=500&fit=crop",
  },
  {
    id: 6,
    name: "Walnut Work Desk",
    price: 890,
    originalPrice: 1100,
    category: "Office",
    rating: 4.7,
    reviews: 223,
    description:
      "Solid walnut surface with hairpin steel legs for a clean workspace.",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500&h=500&fit=crop",
  },
  {
    id: 7,
    name: "Terra Cotta Pot Set",
    price: 78,
    originalPrice: 99,
    category: "Kitchen",
    rating: 4.4,
    reviews: 689,
    description:
      "Set of three hand-thrown terra cotta vessels. Perfectly imperfect.",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop",
  },
  {
    id: 8,
    name: "Marble Serving Tray",
    price: 145,
    originalPrice: 185,
    category: "Kitchen",
    rating: 4.6,
    reviews: 402,
    description:
      "Cold Carrara marble. Perfect for organizing or elegant serving.",
    image:
      "https://plus.unsplash.com/premium_photo-1671642860975-a48d7d84f50b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFyYmxlJTIwU2VydmluZyUyMFRyYXl8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 9,
    name: "Rattan Pendant Light",
    price: 320,
    originalPrice: 415,
    category: "Living room",
    rating: 4.8,
    reviews: 177,
    description:
      "Hand-woven rattan shade with brass hardware. Warm ambient glow.",
    image:
      "https://images.unsplash.com/photo-1768320912065-78aac5927678?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UmF0dGFuJTIwUGVuZGFudCUyMExpZ2h0fGVufDB8fDB8fHww",
  },
  {
    id: 10,
    name: "Minimalist Wall Clock",
    price: 195,
    originalPrice: 240,
    category: "Decor",
    rating: 4.5,
    reviews: 334,
    description:
      "Matte black hands on brushed brass face. Silent quartz movement.",
    image:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500&h=500&fit=crop",
  },
  {
    id: 11,
    name: "Woven Storage Ottoman",
    price: 420,
    originalPrice: 530,
    category: "Living room",
    rating: 4.7,
    reviews: 265,
    description:
      "Sturdy woven canvas over pine frame with hidden interior storage.",
    image:
      "https://media.istockphoto.com/id/1369653633/photo/garden-furniture-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=i5pOGaN2Yxh9qnYy4_Qt7z7C-KCJASqUIfT7o4Td6T8=",
  },
  {
    id: 12,
    name: "Oak Ladder Bookshelf",
    price: 760,
    originalPrice: 950,
    category: "Office",
    rating: 4.8,
    reviews: 142,
    description:
      "Leaning ladder shelf in solid white oak. Five generous display shelves.",
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&h=500&fit=crop",
  },
  {
    id: 13,
    name: "Linen Throw Blanket",
    price: 89,
    originalPrice: 115,
    category: "Bath",
    rating: 4.6,
    reviews: 891,
    description:
      "100% European flax linen. Pre-washed for instant everyday softness.",
    image:
      "https://plus.unsplash.com/premium_photo-1763466939571-b98e8e2aa151?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fExpbmVuJTIwVGhyb3clMjBCbGFua2V0fGVufDB8fDB8fHww",
  },
  {
    id: 14,
    name: "Concrete Plant Stand",
    price: 168,
    originalPrice: 210,
    category: "Decor",
    rating: 4.4,
    reviews: 376,
    description:
      "Raw concrete form with subtle aggregate texture. Industrial-organic.",
    image:
      "https://images.unsplash.com/photo-1740999541150-78c7f99eeabc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnQlMjBvbiUyMGElMjBjb25jcmV0ZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 15,
    name: "Glass Carafe Set",
    price: 95,
    originalPrice: 125,
    category: "Kitchen",
    rating: 4.7,
    reviews: 512,
    description:
      "Mouth-blown borosilicate glass. Carafe and two matching tumblers.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop",
  },
  {
    id: 16,
    name: "Woven Jute Rug 5×8",
    price: 385,
    originalPrice: 490,
    category: "Bath",
    rating: 4.5,
    reviews: 298,
    description:
      "Hand-knotted jute in a herringbone weave. Natural undyed raw fibers.",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&h=500&fit=crop",
  },
];

export const CATEGORIES = [
  "All Product",
  "Living room",
  "Office",
  "Decor",
  "Kitchen",
  "Bath",
];

export const CARD_BG = [
  "#f5f0e8",
  "#ece8df",
  "#f0ebe3",
  "#e8e3da",
  "#f3eee5",
  "#ebe6dd",
];

export default PRODUCTS;
