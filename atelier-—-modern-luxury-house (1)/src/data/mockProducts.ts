import { Product, UserProfile, NotificationItem, Review, QuestionAnswer } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  // CLOTHING
  {
    id: 'clothing-01',
    name: 'Atelier Double-Breasted Cashmere Overcoat',
    brand: 'ATELIER MAISON',
    category: 'clothing',
    subcategory: 'Coats & Jackets',
    price: 185,
    originalPrice: 220,
    rating: 4.9,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Oatmeal Beige', hex: '#D6C7B2' },
      { name: 'Charcoal Black', hex: '#222222' },
      { name: 'Camel Warm', hex: '#C19A6B' }
    ],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)'],
    description: 'Masterfully crafted from 100% grade-A Inner Mongolian cashmere, this double-breasted overcoat features a relaxed yet structured silhouette, natural horn buttons, and hand-stitched lapel edges. Designed in Paris and hand-finished in Northern Italy.',
    details: [
      'Relaxed structural tailoring with soft natural shoulder line',
      'Fully lined in custom jacquard silk cupro',
      'Double horn button closure with peak lapel',
      'Deep welt pocketing and internal passport pocket',
      'Dry clean only by specialist'
    ],
    materials: '100% Loro Piana Mongolian Cashmere | 100% Bemberg Cupro Lining',
    shippingInfo: 'Complimentary worldwide express shipping (2-4 business days via DHL Express Premier). Hand-delivered in protective garment bag.',
    returnPolicy: 'Complimentary 30-day white-glove return policy with home pickup available.',
    tags: ['Cashmere', 'Outerwear', 'Tailored', 'Winter '],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    stockCount: 12,
    sku: 'ATL-CO-2026-001',
    frequentlyBoughtWith: ['accessories-01', 'perfumes-02']
  },
  {
    id: 'clothing-02',
    name: 'Silk Organza Pleated Fluid Trench',
    brand: 'ATELIER STUDIO',
    category: 'clothing',
    subcategory: 'Dresses & Trench',
    price: 142,
    rating: 4.8,
    reviewCount: 24,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Ecrù Silk', hex: '#F5F2EB' },
      { name: 'Sage Green', hex: '#9CAF88' }
    ],
    sizes: ['36 (XS)', '38 (S)', '40 (M)', '42 (L)'],
    description: 'An ethereal combination of structured tailoring and gossamer-light silk organza. Designed to move with effortless fluidity, complete with removable waist sash and mother-of-pearl hardware.',
    details: [
      '100% Mulberry silk organza weave',
      'Hand-pleated back yoke overlay',
      'Water-repellent nanocoat coating',
      'Includes detachable tonal slip inner dress'
    ],
    materials: '100% Mulberry Silk',
    shippingInfo: 'Dispatched in signature rigid luxury presentation box.',
    returnPolicy: 'Free returns within 30 days.',
    tags: ['Silk', 'Fluid Tailoring', 'Couture'],
    isNew: true,
    isFeatured: true,
    inStock: true,
    stockCount: 8,
    sku: 'ATL-DR-2026-008'
  },
  {
    id: 'clothing-03',
    name: 'Heavyweight Fine Merino Wool Rollneck',
    brand: 'ATELIER ESSENTIALS',
    category: 'clothing',
    subcategory: 'Knitwear',
    price: 48,
    originalPrice: 56,
    rating: 4.9,
    reviewCount: 62,
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Ivory White', hex: '#FAF5EE' },
      { name: 'Stone Gray', hex: '#8C8C88' },
      { name: 'Deep Burgundy', hex: '#58111A' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Seamlessly 3D-knit in Japan from extra-fine 19.5 micron Australian Merino wool. Offers unmatched warmth with a silky tactile touch that never scratches.',
    details: [
      'WholeGarment® seamless 3D knitting technique',
      'Ribbed tall collar and elongated cuff trims',
      'Pre-washed with alpine mountain water for anti-shrink longevity'
    ],
    materials: '100% Extra-Fine Australian Merino Wool',
    shippingInfo: 'Complimentary standard express shipping.',
    returnPolicy: '30 days easy return policy.',
    tags: ['Knitwear', 'Merino', 'Minimalist'],
    isBestSeller: true,
    inStock: true,
    stockCount: 25,
    sku: 'ATL-KN-2026-012'
  },
  {
    id: 'clothing-04',
    name: 'Relaxed Tailored Japanese Selvedge Trousers',
    brand: 'ATELIER STUDIO',
    category: 'clothing',
    subcategory: 'Trousers',
    price: 62,
    rating: 4.7,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Raw Indigo', hex: '#1B2A4A' },
      { name: 'Chalk White', hex: '#EBEAE6' }
    ],
    sizes: ['28', '30', '32', '34', '36'],
    description: 'Woven on vintage shuttle looms in Okayama, Japan. Combining the durability of heavyweight selvedge denim with bespoke suiting pleats.',
    details: [
      '14oz Kurabo Mills selvedge denim',
      'Single front pleat and internal waistband gripper',
      'Hidden key stash pocket inside pocket lining'
    ],
    materials: '100% Organic Japanese Cotton',
    shippingInfo: 'Express delivery with gift wrap options.',
    returnPolicy: '30 days return window.',
    tags: ['Denim', 'Japanese Selvedge', 'Trousers'],
    inStock: true,
    stockCount: 14,
    sku: 'ATL-TR-2026-004'
  },

  // SNEAKERS
  {
    id: 'sneakers-01',
    name: 'Atelier Artisan Monolith Craft Runner',
    brand: 'ATELIER FOOTWEAR',
    category: 'sneakers',
    subcategory: 'Low-Top Sneakers',
    price: 78,
    originalPrice: 89,
    rating: 4.95,
    reviewCount: 84,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Chalk & Raw Gum', hex: '#E6E1D5' },
      { name: 'Triple Pitch Black', hex: '#151515' },
      { name: 'Forest Moss & Cream', hex: '#2E3A2F' }
    ],
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description: 'A revolutionary architectural silhouette merging Tuscan calfskin suede, hand-burnished leather paneling, and an ultra-lightweight custom Vibram® Megagrip outsole. Crafted in Civitanova Marche, Italy.',
    details: [
      'Hand-selected Italian full-grain calfskin upper',
      'Vibram® custom sculpted shock-absorbing rubber outsole',
      'Memory foam leather footbed with arch support cushioning',
      'Includes organic cotton flat laces and custom dust bags'
    ],
    materials: '100% Tuscan Calfskin & Suede | Vibram® Rubber Sole',
    shippingInfo: 'Express courier delivery. Includes individual shoe dust sleeves & wooden shoe trees.',
    returnPolicy: '30-day complimentary return policy in unworn state.',
    tags: ['Luxury Sneakers', 'Vibram', 'Italian Leather', 'Footwear'],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    stockCount: 18,
    sku: 'ATL-SNK-2026-001',
    frequentlyBoughtWith: ['clothing-03', 'accessories-03']
  },
  {
    id: 'sneakers-02',
    name: 'Retro Court Minimal Leather Low-Top',
    brand: 'ATELIER FOOTWEAR',
    category: 'sneakers',
    subcategory: 'Court Sneakers',
    price: 54,
    rating: 4.8,
    reviewCount: 41,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Optic White Gold', hex: '#FFFFFF' },
      { name: 'Nude Beige', hex: '#DDD2C1' }
    ],
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    description: 'The ultimate staple court sneaker. Stripped of loud logos, focusing entirely on clean proportions, buttery soft Nappa leather, and gold foil serial stamp detailing.',
    details: [
      'Smooth Nappa leather from certified tannery',
      'Margom rubber cupsole stitched to upper',
      'Gold foil embossed serial code on lateral heel'
    ],
    materials: 'Nappa Leather | Calfskin Inner | Rubber Sole',
    shippingInfo: 'Fast international shipping.',
    returnPolicy: '30 days easy returns.',
    tags: ['Court', 'White Sneaker', 'Minimalist'],
    isBestSeller: true,
    inStock: true,
    stockCount: 22,
    sku: 'ATL-SNK-2026-002'
  },
  {
    id: 'sneakers-03',
    name: 'Suede Monogram High-Top Sculptural',
    brand: 'ATELIER FOOTWEAR',
    category: 'sneakers',
    subcategory: 'High-Top Sneakers',
    price: 89,
    rating: 4.9,
    reviewCount: 15,
    images: [
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Sand Beige Suede', hex: '#C2B299' },
      { name: 'Midnight Navy', hex: '#1C2A39' }
    ],
    sizes: ['EU 41', 'EU 42', 'EU 43', 'EU 44'],
    description: 'High-top statement footwear with hand-perforated collar, debossed crest monogram, and padded ankle collar for all-day urban comfort.',
    details: [
      'Water-resistant velvet suede finish',
      'Hidden side zip entry for swift wearing',
      'Cushioned molded arch insole'
    ],
    materials: 'Italian Calf Suede | Rubber Sole',
    shippingInfo: 'Delivered in premium hardbox container.',
    returnPolicy: '30 days returns.',
    tags: ['High-Top', 'Suede', 'Monogram'],
    isNew: true,
    inStock: true,
    stockCount: 9,
    sku: 'ATL-SNK-2026-003'
  },

  // PERFUMES
  {
    id: 'perfumes-01',
    name: "L'Ombre de Rose Extrait de Parfum (100ml)",
    brand: 'ATELIER PARFUMERIE',
    category: 'perfumes',
    subcategory: 'Haute Perfumery',
    price: 36,
    originalPrice: 42,
    rating: 4.98,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Amber Glass Bottle', hex: '#6B3E1F' }
    ],
    sizes: ['50ml', '100ml', '250ml Flacon'],
    description: 'An evocative olfactory journey through a midnight Rose garden in Grasse. Dark Damask rose, smoky Atlas cedarwood, rare pink pepper, and warm amber resin create a mysterious, intoxicating trail with 24+ hour wear longevity.',
    details: [
      'Fragrance Family: Woody Oriental Floral',
      'Top Notes: Pink Pepper, Wild Bergamot, Cardamom',
      'Heart Notes: Grasse Damask Rose, Midnight Iris, Smoked Incense',
      'Base Notes: Atlas Cedarwood, Golden Amber, White Musk, Oud',
      'Concentration: 30% Pure Extrait concentration (Hand poured in Grasse, France)'
    ],
    materials: '30% Fragrance Oil | Alcohol Denat | Hand-Cut Heavy Crystal Flacon',
    shippingInfo: 'Includes two complimentary 2ml discovery samples with every bottle purchase.',
    returnPolicy: 'Sample-first trial guarantee: Try the included 2ml sample before opening the main box. Return full unopened box if unsatisfied.',
    tags: ['Perfume', 'Niche Fragrance', 'Grasse Rose', 'Extrait'],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    stockCount: 30,
    sku: 'ATL-PRF-2026-001',
    frequentlyBoughtWith: ['perfumes-02', 'accessories-02']
  },
  {
    id: 'perfumes-02',
    name: 'Santal & Cashmere Eau de Parfum (100ml)',
    brand: 'ATELIER PARFUMERIE',
    category: 'perfumes',
    subcategory: 'Woody & Warm',
    price: 32,
    rating: 4.9,
    reviewCount: 78,
    images: [
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Smoked Quartz Glass', hex: '#4A3B32' }
    ],
    sizes: ['50ml', '100ml'],
    description: 'Creamy Australian Mysore sandalwood wrapped in velvety cashmere woods, warm cardamom, and subtle iris root. Quiet luxury in a bottle.',
    details: [
      'Top Notes: Violet Leaves, Cardamom',
      'Heart Notes: Papyrus, Iris, Sandalwood',
      'Base Notes: Cashmere Wood, Leather, Cedar'
    ],
    materials: 'Natural Botanical & Essential Fragrance Oils',
    shippingInfo: 'Complimentary luxury gift wrapping included.',
    returnPolicy: '30 days unopened return policy.',
    tags: ['Sandalwood', 'Cashmere', 'Unisex'],
    isBestSeller: true,
    inStock: true,
    stockCount: 20,
    sku: 'ATL-PRF-2026-002'
  },
  {
    id: 'perfumes-03',
    name: 'Cypress & Bergamot Elixir Botanique (100ml)',
    brand: 'ATELIER PARFUMERIE',
    category: 'perfumes',
    subcategory: 'Fresh & Green',
    price: 29,
    rating: 4.85,
    reviewCount: 39,
    images: [
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Forest Green Glass', hex: '#2A3F33' }
    ],
    sizes: ['100ml'],
    description: 'A crisp, uplifting tonic recalling sun-drenched Tuscan cypress trees after morning rainfall. Bright Calabrian bergamot meets earthy oakmoss and sea salt.',
    details: [
      'Top Notes: Calabrian Bergamot, Green Fig Leaf',
      'Heart Notes: Italian Cypress, Crisp Sea Salt',
      'Base Notes: Vetiver, Oakmoss, Ambergris'
    ],
    materials: '100% Organic Alcohol Denat & Botanical Extracts',
    shippingInfo: 'Fast global shipping.',
    returnPolicy: '30 days return window.',
    tags: ['Fresh', 'Cypress', 'Bergamot'],
    isNew: true,
    inStock: true,
    stockCount: 16,
    sku: 'ATL-PRF-2026-003'
  },

  // ACCESSORIES
  {
    id: 'accessories-01',
    name: 'Artisanal Grain Leather Grand Tote',
    brand: 'ATELIER LEATHERWORKS',
    category: 'accessories',
    subcategory: 'Bags & Totes',
    price: 125,
    originalPrice: 140,
    rating: 4.96,
    reviewCount: 54,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Warm Cognac Leather', hex: '#8C5229' },
      { name: 'Nero Black', hex: '#111111' },
      { name: 'Greige Pebble', hex: '#9E9A92' }
    ],
    sizes: ['One Size (Fits 16" Laptop)'],
    description: 'Handcrafted by master leather artisans in Florence using full-grain vegetable-tanned French calfskin. Features reinforced handles, suede inner lining, a padded laptop compartment, and gold-plated brass hardware.',
    details: [
      'French full-grain pebble leather with organic wax finish',
      'Soft genuine suede microfiber internal lining',
      'Fits up to 16-inch MacBook Pro in dedicated padded compartment',
      'Solid brass feet and brushed gold zipper pulls',
      'Monogram personalization available upon request'
    ],
    materials: '100% Vegetable-Tanned French Calfskin Leather',
    shippingInfo: 'Shipped in custom heavy felt dust cover and structured presentation trunk.',
    returnPolicy: 'Complimentary 30-day global returns.',
    tags: ['Leather Bag', 'Tote', 'Artisanal', 'Travel'],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    inStock: true,
    stockCount: 11,
    sku: 'ATL-ACC-2026-001',
    frequentlyBoughtWith: ['accessories-03', 'clothing-01']
  },
  {
    id: 'accessories-02',
    name: 'Solid 18K Gold Plated Signet Ring',
    brand: 'ATELIER JEWELRY',
    category: 'accessories',
    subcategory: 'Fine Jewelry',
    price: 39,
    rating: 4.88,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: '18K Yellow Gold', hex: '#D4AF37' },
      { name: 'Sterling Silver 925', hex: '#D0D0D0' }
    ],
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
    description: 'Cast in recycled sterling silver and vermeil plated in thick 18k yellow gold (5 microns). Subtle crest engraving on flat top coat.',
    details: [
      'Recycled 925 Sterling Silver base',
      '5-micron 18K Yellow Gold heavy plating',
      'Hypoallergenic, nickel-free composition'
    ],
    materials: '925 Sterling Silver | 18K Gold Vermeil',
    shippingInfo: 'Includes signature jewelry velvet pouch & polishing cloth.',
    returnPolicy: '30 days return policy.',
    tags: ['Gold Ring', 'Signet', 'Jewelry'],
    isBestSeller: true,
    inStock: true,
    stockCount: 15,
    sku: 'ATL-ACC-2026-002'
  },
  {
    id: 'accessories-03',
    name: 'Acetate Sculptural Oval Sunglasses',
    brand: 'ATELIER EYEWEAR',
    category: 'accessories',
    subcategory: 'Eyewear',
    price: 34,
    rating: 4.9,
    reviewCount: 46,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Tortoiseshell Amber', hex: '#593213' },
      { name: 'Jet Black Gloss', hex: '#0B0B0B' }
    ],
    sizes: ['One Size (52-19-145)'],
    description: 'Hand-cut Japanese Mazzucchelli bio-acetate frames featuring 100% UV400 Carl Zeiss® anti-reflective lenses.',
    details: [
      'Mazzucchelli 1849 bio-degradable acetate',
      'Carl Zeiss® Category 3 anti-glare tinted lenses',
      '7-barrel custom Japanese hinges'
    ],
    materials: 'Bio-Acetate Frame | Carl Zeiss Lenses',
    shippingInfo: 'Comes with leather hard case and microfiber cleaning cloth.',
    returnPolicy: '30 days return policy.',
    tags: ['Eyewear', 'Sunglasses', 'Japanese Acetate'],
    isNew: true,
    inStock: true,
    stockCount: 28,
    sku: 'ATL-ACC-2026-003'
  },
  {
    id: 'accessories-04',
    name: 'Automatic Minimalist Monolith Chronograph',
    brand: 'ATELIER HORLOGERIE',
    category: 'accessories',
    subcategory: 'Watches',
    price: 245,
    originalPrice: 280,
    rating: 4.97,
    reviewCount: 29,
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop',
    colors: [
      { name: 'Brushed Steel Dial', hex: '#A8A8A8' },
      { name: 'Matte Onyx Black', hex: '#1C1C1C' }
    ],
    sizes: ['40mm Case'],
    description: 'Swiss-made automatic movement with 56-hour power reserve. Domed double-curved sapphire crystal glass with anti-fingerprint coating and exhibition case back.',
    details: [
      'Swiss Caliber AT-801 automatic movement',
      '316L Surgical grade stainless steel case',
      'Scratch-proof sapphire crystal with 5-layer anti-reflective treatment',
      '50m (5 ATM) water resistance rating'
    ],
    materials: '316L Stainless Steel | Sapphire Crystal | Horween Leather Strap',
    shippingInfo: 'Shipped via insured white-glove security transport.',
    returnPolicy: '30 days return policy with 5-year international warranty.',
    tags: ['Watch', 'Automatic', 'Swiss Made', 'Horology'],
    isFeatured: true,
    inStock: true,
    stockCount: 5,
    sku: 'ATL-WTH-2026-001'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-01',
    author: 'Eleanor Vance',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    title: 'An absolute masterpiece of craftsmanship',
    content: 'The drape and texture of this cashmere coat are unlike anything in my wardrobe. You can immediately feel the weight and soft richness of the fabric. The packaging and delivery felt like opening a bespoke box from a Paris atelier.',
    date: 'July 18, 2026',
    verified: true,
    helpfulCount: 42,
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'rev-02',
    author: 'Julian Thorne',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    title: 'Superior comfort and unmatched aesthetic',
    content: 'I wore the Monolith Craft Runners on a 3-day trip to Tokyo. Zero break-in time required. The Vibram sole feels like walking on air while retaining a structured, directional fashion look.',
    date: 'July 2, 2026',
    verified: true,
    helpfulCount: 29
  },
  {
    id: 'rev-03',
    author: 'Sophie Laurent',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    title: 'The rose and cedarwood notes are intoxicating',
    content: "L'Ombre de Rose gets me compliments literally everywhere I go. The bottle feels heavy and sculpted in hand, and the fragrance lingers softly into the next morning.",
    date: 'June 29, 2026',
    verified: true,
    helpfulCount: 37
  }
];

export const MOCK_QUESTIONS: QuestionAnswer[] = [
  {
    id: 'qa-01',
    question: 'How does the sizing compare to standard European tailoring?',
    author: 'Marcus K.',
    date: 'July 10, 2026',
    answer: 'ATELIER garments are designed with a contemporary structured relaxed fit. If you prefer a traditional slim fit, we recommend taking one size down. Full garment measurements are available in our sizing chart.',
    answerAuthor: 'ATELIER Concierge',
    answerDate: 'July 10, 2026'
  },
  {
    id: 'qa-02',
    question: 'Is international duty and customs included at checkout?',
    author: 'Elena R.',
    date: 'June 15, 2026',
    answer: 'Yes! All ATELIER orders are shipped Delivered Duty Paid (DDP). There will be no additional taxes or surprise fees upon delivery.',
    answerAuthor: 'ATELIER Concierge',
    answerDate: 'June 15, 2026'
  }
];

export const INITIAL_USER: UserProfile = {
  id: 'usr-8831',
  name: 'Alexander Wright',
  email: 'alexander.wright@atelier.house',
  phone: '+1 (555) 839-2001',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  tier: 'Black Haute Couture',
  points: 14850,
  joinedDate: 'October 2024',
  role: 'customer',
  orders: [
    {
      id: 'ATL-90231',
      date: 'July 24, 2026',
      items: [
        {
          productName: 'Atelier Double-Breasted Cashmere Overcoat',
          productImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=400',
          colorName: 'Oatmeal Beige',
          size: '48 (M)',
          price: 185,
          quantity: 1,
          sku: 'ATL-CO-2026-001'
        },
        {
          productName: "L'Ombre de Rose Extrait de Parfum",
          productImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=400',
          colorName: 'Amber Glass',
          size: '100ml',
          price: 36,
          quantity: 1,
          sku: 'ATL-PRF-2026-001'
        }
      ],
      subtotal: 221,
      tax: 17.68,
      shippingFee: 0,
      discount: 20,
      total: 218.68,
      status: 'Shipped',
      trackingNumber: 'DHL-EX-9948201',
      carrier: 'DHL Express Premier',
      estimatedDelivery: 'August 3, 2026',
      shippingAddress: {
        fullName: 'Alexander Wright',
        street: '740 Park Avenue, Apt 14B',
        city: 'New York',
        state: 'NY',
        zipCode: '10021',
        country: 'United States'
      },
      paymentMethod: {
        type: 'credit_card',
        lastFour: '4242'
      }
    },
    {
      id: 'ATL-81092',
      date: 'May 12, 2026',
      items: [
        {
          productName: 'Artisanal Grain Leather Grand Tote',
          productImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400',
          colorName: 'Warm Cognac',
          size: 'One Size',
          price: 125,
          quantity: 1,
          sku: 'ATL-ACC-2026-001'
        }
      ],
      subtotal: 125,
      tax: 10,
      shippingFee: 0,
      discount: 0,
      total: 135,
      status: 'Delivered',
      trackingNumber: 'DHL-EX-7721094',
      carrier: 'DHL Express Premier',
      estimatedDelivery: 'May 15, 2026',
      shippingAddress: {
        fullName: 'Alexander Wright',
        street: '740 Park Avenue, Apt 14B',
        city: 'New York',
        state: 'NY',
        zipCode: '10021',
        country: 'United States'
      },
      paymentMethod: {
        type: 'apple_pay'
      }
    }
  ],
  addresses: [
    {
      id: 'addr-01',
      label: 'Primary Residence (Manhattan)',
      fullName: 'Alexander Wright',
      street: '740 Park Avenue, Apt 14B',
      city: 'New York',
      state: 'NY',
      zipCode: '10021',
      country: 'United States',
      isDefault: true
    },
    {
      id: 'addr-02',
      label: 'Beach Villa (Hamptons)',
      fullName: 'Alexander Wright',
      street: '18 Dune Road',
      city: 'East Hampton',
      state: 'NY',
      zipCode: '11937',
      country: 'United States',
      isDefault: false
    }
  ],
  paymentMethods: [
    {
      id: 'pm-01',
      brand: 'Visa',
      lastFour: '4242',
      expiry: '09/29',
      isDefault: true
    },
    {
      id: 'pm-02',
      brand: 'Amex',
      lastFour: '8810',
      expiry: '12/28',
      isDefault: false
    }
  ],
  notifications: [
    {
      id: 'notif-01',
      title: 'Order ATL-90231 Shipped via DHL Express',
      message: 'Your order featuring the Cashmere Overcoat and Extrait de Parfum has departed our Milan distribution hub.',
      date: '2 hours ago',
      type: 'order',
      unread: true
    },
    {
      id: 'notif-02',
      title: 'Private Autumn Lookbook Preview',
      message: 'As a Black Haute Couture member, enjoy 24-hour priority access to the upcoming Tokyo Capsule drop.',
      date: '1 day ago',
      type: 'arrival',
      unread: true
    },
    {
      id: 'notif-03',
      title: 'Privilege Rewards Points Awarded',
      message: 'You earned +2,186 points for your recent purchase.',
      date: '3 days ago',
      type: 'promo',
      unread: false
    }
  ]
};
