export type CategoryId = 'all' | 'clothing' | 'sneakers' | 'perfumes' | 'accessories';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'INR' | 'CAD' | 'AUD' | 'SGD' | 'CHF' | 'AED' | 'CNY' | 'KRW';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  helpfulCount: number;
  images?: string[];
}

export interface QuestionAnswer {
  id: string;
  question: string;
  author: string;
  date: string;
  answer: string;
  answerAuthor: string;
  answerDate: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  subcategory: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  hoverImage: string;
  colors: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
  materials: string;
  shippingInfo: string;
  returnPolicy: string;
  tags: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  stockCount: number;
  sku: string;
  frequentlyBoughtWith?: string[]; // array of product IDs
  tagline?: string;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  featured?: boolean;
  stock?: number;
}

export interface FilterState {
  category: CategoryId;
  subcategory: string;
  minPrice: number;
  maxPrice: number;
  selectedColors: string[];
  selectedSizes: string[];
  selectedBrands: string[];
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
  inStockOnly: boolean;
  searchQuery: string;
}

export interface CartItem {
  id: string; // unique item instance id
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
  giftWrapped?: boolean;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface OrderItem {
  productName: string;
  productImage: string;
  colorName: string;
  size: string;
  price: number;
  quantity: number;
  sku: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: {
    type: 'credit_card' | 'apple_pay' | 'klarna' | 'vip_balance';
    lastFour?: string;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'order' | 'price' | 'arrival' | 'promo';
  unread: boolean;
  linkTo?: string;
}

export interface UserAddress {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  brand: 'Visa' | 'MasterCard' | 'Amex';
  lastFour: string;
  expiry: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  tier: 'ATELIER Club' | 'Privilege Gold' | 'Black Haute Couture';
  points: number;
  joinedDate: string;
  orders: Order[];
  addresses: UserAddress[];
  paymentMethods: SavedPaymentMethod[];
  notifications: NotificationItem[];
  role?: 'customer' | 'admin';
}

export type ActiveView = 
  | 'landing' 
  | 'shop' 
  | 'product-detail' 
  | 'cart' 
  | 'checkout' 
  | 'dashboard' 
  | 'wishlist' 
  | 'notifications' 
  | 'support'
  | 'auth'
  | 'admin'
  | 'ai-scan';

export type AuthMode = 'login' | 'register' | 'forgot' | 'verify' | 'welcome';
