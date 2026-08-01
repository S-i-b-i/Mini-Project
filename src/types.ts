export type ProductCategory = 'clothing' | 'sneakers' | 'perfumes';

export type StyleArchetype = 
  | 'Quiet Luxury'
  | 'Street Luxe'
  | 'Cyber Minimal'
  | 'Old Money'
  | 'Clean Girl'
  | 'Sport Luxe'
  | 'Dark Academia'
  | 'Future Fashion';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  colorOptions: { name: string; hex: string }[];
  sizeOptions: string[];
  model3DType: 'sneaker' | 'perfume' | 'hoodie';
  auraArchetypes: StyleArchetype[];
  rating: number;
  reviewsCount: number;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  stockCount: number;
  fabricDetails?: string;
  scentNotes?: { top: string; heart: string; base: string };
  fitInfo?: string;
  sku: string;
}

export interface AuraProfile {
  archetype: StyleArchetype;
  confidenceScore: number;
  moodSummary: string;
  keywords: string[];
  auraColors: {
    primaryHex: string;
    secondaryHex: string;
    accentHex: string;
    gradientCss: string;
  };
  stylingDirectives: string[];
  recommendedCategory: ProductCategory;
  recommendedProductIds: string[];
  timestamp: string;
}

export interface OutfitCombination {
  id: string;
  title: string;
  occasion: string;
  vibe: StyleArchetype;
  budgetTier: 'Minimal' | 'Standard' | 'Luxury';
  anchorProduct: Product;
  matchingProducts: Product[];
  totalPrice: number;
  aiStylistAdvice: string;
}

export interface CartItem {
  id: string; // unique item id in cart (productId-color-size)
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    email: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  trackingNumber: string;
  auraDnaApplied?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  likesCount: number;
  userPhotos?: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  subtitle: string;
  readTime: string;
  author: string;
  authorTitle: string;
  date: string;
  category: string;
  heroImage: string;
  content: string[];
  tags: string[];
}

export interface LoyaltyStatus {
  tierName: 'Bronze' | 'Silver' | 'Gold' | 'AURACLUB VIP';
  points: number;
  nextTierPoints: number;
  exclusivePerks: string[];
  unlockedBadge: string;
}

export type AestheticFamily = 
  | 'Cyber & Dark'
  | 'Luxury & Chic'
  | 'Soft & Whimsical'
  | 'Subculture & Y2K'
  | 'Minimal & Modern'
  | 'Street & Urban'
  | 'Editorial & Retro';

export interface StyleAesthetic {
  id: string;
  name: string;
  family: AestheticFamily;
  coverImage: string;
  heroBannerImage: string;
  tagline: string;
  description: string;
  quote: string;
  colorPalette: { name: string; hex: string }[];
  musicVibe: string;
  matchingPerfumeNote: string;
  fabricTextures: string[];
  moodBoardImages: string[];
  matchedProductIds: string[];
  trendingInfluencers: string[];
  accentGradient: string;
  aiPromptRecipe: string;
  isTrending?: boolean;
  isPopularGenZ?: boolean;
}

export interface StyleQuizAnswers {
  primaryVibe?: string;
  colorPreference?: string;
  dailyEnvironment?: string;
  musicGenre?: string;
  idealFootwear?: string;
  scentFamily?: string;
}

