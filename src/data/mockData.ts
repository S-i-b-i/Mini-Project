import { Product, BlogArticle, Review, LoyaltyStatus } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // CLOTHING
  {
    id: 'c1',
    name: 'AURACLUB Cyber Liquid Heavyweight Oversized Hoodie',
    tagline: 'Structured 500GSM French Terry. Sculpted silhouette.',
    category: 'clothing',
    price: 240,
    originalPrice: 280,
    description: 'Engineered from custom 500GSM double-faced organic French Terry cotton with a liquid-repellent microscopic silicone coating. Drop-shoulder cut with ergonomic seam positioning and hidden acoustic device pocket.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Obsidian Black', hex: '#0d0d0d' },
      { name: 'Aurora Fog', hex: '#b0b8c1' },
      { name: 'Liquid Cyan', hex: '#00e5ff' }
    ],
    sizeOptions: ['S', 'M', 'L', 'XL', 'XXL'],
    model3DType: 'hoodie',
    auraArchetypes: ['Street Luxe', 'Cyber Minimal', 'Future Fashion'],
    rating: 4.9,
    reviewsCount: 128,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    stockCount: 18,
    fabricDetails: '100% Organic Heavyweight French Terry Cotton (500 GSM). Pre-shrunk siliconized wash finish.',
    fitInfo: 'Oversized boxy fit. Order true to size for signature drape or size down for tailored fit.',
    sku: 'AC-HD-001'
  },
  {
    id: 'c2',
    name: 'Monolith Tailored Sculptural Trench',
    tagline: 'Minimalist double-breasted coat with magnetic closures.',
    category: 'clothing',
    price: 520,
    description: 'Precision-cut Italian virgin wool blend coat featuring invisible magnetic storm flap buttoning, waterproof membranous lining, and floating architectural shoulder silhouette.',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Graphite Slate', hex: '#2c3036' },
      { name: 'Pure Chalk', hex: '#f4f5f7' }
    ],
    sizeOptions: ['XS', 'S', 'M', 'L'],
    model3DType: 'hoodie',
    auraArchetypes: ['Quiet Luxury', 'Old Money', 'Clean Girl'],
    rating: 4.8,
    reviewsCount: 64,
    isTrending: true,
    isFeatured: false,
    stockCount: 9,
    fabricDetails: '85% Virgin Wool, 15% Technical Nylon. Water-resistant lining.',
    fitInfo: 'Structured tailoring with natural drape. Mid-calf length.',
    sku: 'AC-TR-008'
  },
  {
    id: 'c3',
    name: 'Neomorphic Seamless Ribbed Knit Top',
    tagline: 'Second-skin contour fit with silver reflective threading.',
    category: 'clothing',
    price: 130,
    originalPrice: 160,
    description: 'Zero-waste seamless body-mapping knit engineered with silver-infused breathable yarn. Temperature regulating texture with sleek thumbholes and subtle neck notch.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Ice Chrome', hex: '#e2e8f0' },
      { name: 'Midnight Onyx', hex: '#121318' },
      { name: 'Electric Lilac', hex: '#a855f7' }
    ],
    sizeOptions: ['XXS', 'XS', 'S', 'M', 'L'],
    model3DType: 'hoodie',
    auraArchetypes: ['Clean Girl', 'Cyber Minimal', 'Sport Luxe'],
    rating: 4.95,
    reviewsCount: 89,
    isNewArrival: true,
    isTrending: false,
    stockCount: 32,
    fabricDetails: '72% Viscose, 20% Polyamide, 8% Metallic Silver Elastane.',
    fitInfo: 'Body-hugging high elasticity fit.',
    sku: 'AC-KN-014'
  },
  {
    id: 'c4',
    name: 'AURA Minimal Pleated Fluid Trousers',
    tagline: 'Japanese high-density drape cloth with tailored front pleat.',
    category: 'clothing',
    price: 290,
    description: 'Architectural wide-leg trousers cut from lightweight Japanese triacetate blend. Features invisible elastic waistband detail, deep side slash pockets, and liquid motion movement.',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Jet Black', hex: '#08080a' },
      { name: 'Oatmeal Milk', hex: '#e6ded4' }
    ],
    sizeOptions: ['28', '30', '32', '34', '36'],
    model3DType: 'hoodie',
    auraArchetypes: ['Quiet Luxury', 'Old Money', 'Dark Academia'],
    rating: 4.7,
    reviewsCount: 42,
    stockCount: 12,
    fabricDetails: '68% Triacetate, 32% Micro-polyester.',
    fitInfo: 'Relaxed wide leg with high rise waist.',
    sku: 'AC-TR-099'
  },

  // SNEAKERS
  {
    id: 's1',
    name: 'AURACLUB Phantom Matrix 01 Sneaker',
    tagline: 'Pneumatic air-sole cushion with translucent glass cage.',
    category: 'sneakers',
    price: 360,
    originalPrice: 420,
    description: 'A revolutionary footwear silhouette merging 3D-printed bio-TPU lattice midsoles with Italian full-grain leather overlays and translucent liquid silicone heel pods.',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Phantom White / Electric Blue', hex: '#3b82f6' },
      { name: 'Cyber Neon Purple', hex: '#8b5cf6' },
      { name: 'Pure Carbon', hex: '#18181b' }
    ],
    sizeOptions: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    model3DType: 'sneaker',
    auraArchetypes: ['Street Luxe', 'Cyber Minimal', 'Future Fashion', 'Sport Luxe'],
    rating: 4.96,
    reviewsCount: 210,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    stockCount: 15,
    fabricDetails: 'Nappa leather, Recycled Bio-TPU 3D matrix mesh, rubberized carbon outsole.',
    fitInfo: 'True to size with ergonomic arch support memory foam insoles.',
    sku: 'AC-SNK-901'
  },
  {
    id: 's2',
    name: 'AURA Drift Retro-Chic Leather Runner',
    tagline: 'Vintage tennis runner reimagined with buttery calfskin.',
    category: 'sneakers',
    price: 310,
    description: 'Handcrafted in Portugal using vegetable-tanned Italian calfskin and recycled suede overlays. Ultra-lightweight EVA midsole with vintage cream finish.',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Panna Cream / Sage', hex: '#84a98c' },
      { name: 'Mono White', hex: '#ffffff' }
    ],
    sizeOptions: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    model3DType: 'sneaker',
    auraArchetypes: ['Quiet Luxury', 'Old Money', 'Clean Girl'],
    rating: 4.88,
    reviewsCount: 95,
    isTrending: true,
    stockCount: 22,
    fabricDetails: 'Vegetable-tanned calfskin leather, organic cotton terry lining.',
    fitInfo: 'Slightly roomier fit; if between sizes, choose smaller size.',
    sku: 'AC-SNK-402'
  },
  {
    id: 's3',
    name: 'AURA Kinetic Wave High-Top Platform',
    tagline: 'Sculpted chunky outsole with magnetic fast-lacing system.',
    category: 'sneakers',
    price: 380,
    description: 'High-top statement silhouette featuring a speed-lock magnetic lace mechanism, padded mesh collar, and sculpted shock-absorbing geometry.',
    images: [
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Triple Dark Matte', hex: '#111827' },
      { name: 'Vapor Frost', hex: '#f8fafc' }
    ],
    sizeOptions: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    model3DType: 'sneaker',
    auraArchetypes: ['Street Luxe', 'Future Fashion'],
    rating: 4.79,
    reviewsCount: 56,
    stockCount: 8,
    fabricDetails: 'Technical ballistic nylon and rubberized paneling.',
    fitInfo: 'Fits true to size.',
    sku: 'AC-SNK-777'
  },

  // PERFUMES
  {
    id: 'p1',
    name: 'AURACLUB Liquid Amber & Cyber Jasmine Extrait de Parfum',
    tagline: 'Magnetic scent presence. Molecular 30% concentration.',
    category: 'perfumes',
    price: 210,
    description: 'An intoxicating molecular perfume opening with glowing pink pepper and iced bergamot, dissolving into a heart of night-blooming Cyber Jasmine and Cashmere Wood, anchored by warm Liquid Amber and Ambroxan.',
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Prism Glass', hex: '#38bdf8' },
      { name: 'Smoky Amethyst', hex: '#c084fc' }
    ],
    sizeOptions: ['50ml / 1.7 fl.oz', '100ml / 3.4 fl.oz'],
    model3DType: 'perfume',
    auraArchetypes: ['Quiet Luxury', 'Clean Girl', 'Street Luxe', 'Old Money', 'Future Fashion'],
    rating: 4.98,
    reviewsCount: 312,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    stockCount: 25,
    scentNotes: {
      top: 'Pink Pepper, Iced Bergamot, Mineral Sea Salt',
      heart: 'Night-blooming Jasmine, Iris Concrete, Cashmere Wood',
      base: 'Liquid Amber, White Suede, Crystal Ambroxan'
    },
    sku: 'AC-PRF-001'
  },
  {
    id: 'p2',
    name: 'AURA Noir & Santal Velvet Parfum',
    tagline: 'Smoky Australian sandalwood with dark cacao and cardamom.',
    category: 'perfumes',
    price: 230,
    description: 'A dark, hypnotic fragrance crafting an aura of magnetic mystery. Rich smoked sandalwood infused with green cardamom pods, bourbon vanilla, and dark roasted cacao nibs.',
    images: [
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Matte Onyx Glass', hex: '#000000' }
    ],
    sizeOptions: ['50ml / 1.7 fl.oz', '100ml / 3.4 fl.oz'],
    model3DType: 'perfume',
    auraArchetypes: ['Quiet Luxury', 'Dark Academia', 'Street Luxe'],
    rating: 4.92,
    reviewsCount: 178,
    isTrending: true,
    stockCount: 14,
    scentNotes: {
      top: 'Guatemalan Cardamom, Violet Leaf, Black Pepper',
      heart: 'Australian Santal, Papyrus, Cedarwood',
      base: 'Dark Cacao, Bourbon Vanilla, Smoked Birch'
    },
    sku: 'AC-PRF-002'
  },
  {
    id: 'p3',
    name: 'AURA Vapor Aqua & Solar Fig Elixir',
    tagline: 'Solar Mediterranean fig leaf with crisp ozonic mist.',
    category: 'perfumes',
    price: 195,
    description: 'Crisp, radiant, and invigorating. Evokes sunrise on an azure coast with fresh fig leaves, green tea infusions, crushed mint, and solar woods.',
    images: [
      'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?q=80&w=1200&auto=format&fit=crop'
    ],
    colorOptions: [
      { name: 'Frosted Cyan', hex: '#22d3ee' }
    ],
    sizeOptions: ['50ml / 1.7 fl.oz', '100ml / 3.4 fl.oz'],
    model3DType: 'perfume',
    auraArchetypes: ['Clean Girl', 'Sport Luxe', 'Quiet Luxury'],
    rating: 4.85,
    reviewsCount: 84,
    stockCount: 19,
    scentNotes: {
      top: 'Mediterranean Fig Leaf, Bergamot Zest, Crushed Mint',
      heart: 'Green Matcha Tea, Coconut Water, Cyclamen',
      base: 'Cedarwood, Solar Musk, Driftwood'
    },
    sku: 'AC-PRF-003'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'c1',
    userName: 'Chloe V.',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'The weight on this hoodie is surreal. The AURA DNA recommended size L for my Street Luxe profile and the drape is literally straight out of a high fashion lookbook!',
    date: '2 days ago',
    verified: true,
    likesCount: 34,
    userPhotos: ['https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop']
  },
  {
    id: 'r2',
    productId: 's1',
    userName: 'Marcus K.',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'The 3D view on the site didn’t lie. In hand, the liquid silicone heel pods look like actual glass artwork. I get stopped everywhere in NYC when I wear these.',
    date: '1 week ago',
    verified: true,
    likesCount: 52
  },
  {
    id: 'r3',
    productId: 'p1',
    userName: 'Elena R.',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'The projection and sillage on Liquid Amber is unbelievable. It literally lasts 14+ hours. Will never buy mass commercial perfume again.',
    date: '3 weeks ago',
    verified: true,
    likesCount: 19
  }
];

export const INITIAL_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'b1',
    title: 'The Architecture of Personal Aura: How Gen Z Redefined High Luxury',
    subtitle: 'Why rigid brand logos are giving way to dynamic, AI-tailored personal style codes.',
    readTime: '4 min read',
    author: 'Sora Tanaka',
    authorTitle: 'Fashion Futurist & Senior Editor',
    date: 'AUG 2026',
    category: 'EDITORIAL',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    content: [
      'In traditional luxury fashion, brands dictated identity. You wore a monogram to signal membership in a pre-packaged lifestyle. Today, Gen Z fashion enthusiasts are flinging open the gates to a fluid, algorithmic renaissance.',
      'Enter AURA DNA — the intersection of computer vision, personal aesthetics, and hyper-curated wardrobe building. Instead of fitting into a brand category, the storefront morphs around your personal energy.',
      'By pairing heavyweight 500GSM tactile textiles with futuristic molecular perfumery and 3D lattice footwear, AURACLUB is proving that modern luxury isn’t about price tags—it’s about presence.'
    ],
    tags: ['AURA DNA', 'Future Fashion', 'Quiet Luxury', 'AI Design']
  },
  {
    id: 'b2',
    title: 'Layering Molecular Fragrances: The Science of Scent Signatures',
    subtitle: 'How synthetic ambroxan and natural jasmine interact with skin temperature.',
    readTime: '6 min read',
    author: 'Dr. Celine Laurent',
    authorTitle: 'Master Perfumer & Olfactory Lead',
    date: 'JUL 2026',
    category: 'CRAFT',
    heroImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop',
    content: [
      'Fragrance is the invisible layer of your outfit. When molecular formulations like Liquid Amber hit warmth points on the neck and wrist, the molecular structure unravels differently for every skin chemistry.',
      'We recommend pairing a clean woody base like Noir & Santal with a spray of Aqua & Solar Fig on pulse points to create an unrepeatable signature scent that turns heads wherever you step.'
    ],
    tags: ['Olfactory', 'Molecular Fragrance', 'Perfumes']
  }
];

export const INITIAL_LOYALTY: LoyaltyStatus = {
  tierName: 'Gold',
  points: 1850,
  nextTierPoints: 2500,
  exclusivePerks: [
    '24-Hour Early Access to Limited Drops',
    'Free Express Global Shipping',
    'Complimentary Custom Engraving on Perfume Bottles',
    'Private AI Style Concierge Access'
  ],
  unlockedBadge: 'AURACLUB GOLD INSIDER'
};
