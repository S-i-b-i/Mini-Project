import { StyleAesthetic } from '../types';

export const INITIAL_AESTHETICS: StyleAesthetic[] = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    family: 'Cyber & Dark',
    coverImage: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    tagline: 'High tech, low life. Neon accents and reflective tactical silhouettes.',
    description: 'An aggressive fusion of futuristic techwear, holographic textiles, angular seamwork, and nocturnal utility gear.',
    quote: 'The future is already here, it is just not evenly distributed.',
    colorPalette: [
      { name: 'Neon Cyan', hex: '#00e5ff' },
      { name: 'Obsidian Black', hex: '#050505' },
      { name: 'Laser Magenta', hex: '#d946ef' },
      { name: 'Chrome Grey', hex: '#64748b' }
    ],
    musicVibe: 'Synthwave / Cyberpunk 2077 OST / Gesaffelstein',
    matchingPerfumeNote: 'Oud & Cold Metallic Silver',
    fabricTextures: ['3D Mesh', 'Ballistic Nylon', 'Reflective Polyurethane'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c1', 's1', 'p1'],
    trendingInfluencers: ['@neo_tokyo_fits', '@cyber_vibe_lab'],
    accentGradient: 'from-cyan-500 via-purple-600 to-pink-500',
    aiPromptRecipe: 'Cinematic dystopian neon street style, chrome reflective harness, dramatic rain light',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'quiet-luxury',
    name: 'Quiet Luxury',
    family: 'Luxury & Chic',
    coverImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Unbranded perfection, cashmere drapes, and understated affluence.',
    description: 'Subtle elegance characterized by unbranded luxury fabrics, flawless tailoring, tonal neutrals, and timeless silhouettes.',
    quote: 'Money talks, wealth whispers.',
    colorPalette: [
      { name: 'Oatmeal Beige', hex: '#e5e0d8' },
      { name: 'Pure Chalk', hex: '#f9f9f6' },
      { name: 'Camel Tan', hex: '#c29b7f' },
      { name: 'Deep Espresso', hex: '#2b211b' }
    ],
    musicVibe: 'Ludovico Einaudi / Classical Chill / Soft Jazz Piano',
    matchingPerfumeNote: 'White Cashmere & Bergamot',
    fabricTextures: ['100% Loro Piana Cashmere', 'Heavy Mulberry Silk', 'Fine Virgin Wool'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c2', 'p2', 'c4'],
    trendingInfluencers: ['@sophia.chic', '@quiet_luxury_daily'],
    accentGradient: 'from-amber-200 via-stone-300 to-neutral-400',
    aiPromptRecipe: 'Minimalist high-fashion editorial, neutral cashmere coat, soft natural sunlight, Milan architecture',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'y2k',
    name: 'Y2K Futuristic',
    family: 'Subculture & Y2K',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Metallic textures, shield shades, rhinestones, and millennium optimism.',
    description: 'Late 90s and early 2000s cyber-optimism featuring metallic silver puffer jackets, oversized wrap sunglasses, and baby tees.',
    quote: 'Welcome to the Year 2000.',
    colorPalette: [
      { name: 'Silver Chrome', hex: '#d1d5db' },
      { name: 'Bubblegum Pink', hex: '#f472b6' },
      { name: 'Cyber Violet', hex: '#a855f7' },
      { name: 'Electric Turquoise', hex: '#06b6d4' }
    ],
    musicVibe: 'Britney Spears / Charli XCX / Eurodance / Hyperpop',
    matchingPerfumeNote: 'Sugared Fig & Electric Amber',
    fabricTextures: ['Metallic Polyurethane', 'Crinkled Nylon', 'Iridescent Satin'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['s1', 'c3', 'p1'],
    trendingInfluencers: ['@y2k_cyber_fits', '@matrix_archive'],
    accentGradient: 'from-pink-500 via-purple-500 to-cyan-400',
    aiPromptRecipe: '2000s cyber aesthetic fashion model, silver chrome crop top, fisheye lens, studio flash photography',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    family: 'Editorial & Retro',
    coverImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Vintage tweed, gothic literature, espresso stains, and classic tailoring.',
    description: 'Inspired by classical literature, gothic architecture, tweed blazers, leather satchels, and moody library lighting.',
    quote: 'Art is the only thing that makes life bearable.',
    colorPalette: [
      { name: 'Mahogany Wood', hex: '#4a2c11' },
      { name: 'Forest Moss', hex: '#1e3a2b' },
      { name: 'Charcoal Tweed', hex: '#262626' },
      { name: 'Aged Parchment', hex: '#d4c5b2' }
    ],
    musicVibe: 'Chopin Nocturnes / The Smiths / Indie Chamber Folk',
    matchingPerfumeNote: 'Smoked Tobacco & Ancient Book Leaves',
    fabricTextures: ['Harris Tweed', 'Ribbed Corduroy', 'Distressed Leather'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c2', 'p2', 's3'],
    trendingInfluencers: ['@darkacademia_journal', '@scholarly_drapes'],
    accentGradient: 'from-amber-900 via-yellow-950 to-stone-900',
    aiPromptRecipe: 'Gothic university library setting, moody lighting, model in tailored tweed coat holding vintage journal',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'fairycore',
    name: 'Fairycore',
    family: 'Soft & Whimsical',
    coverImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Etherial tulle, mossy greens, butterfly lace, and magical forest romanticism.',
    description: 'An ethereal style focused on nature, folklore, sheer layering, corsetry, earth tones, and delicate floral embroidery.',
    quote: 'To meet a fairy is to remember who you were before the world told you who to be.',
    colorPalette: [
      { name: 'Moss Green', hex: '#4d7c0f' },
      { name: 'Ethereal Lavender', hex: '#c084fc' },
      { name: 'Soft Sage', hex: '#86efac' },
      { name: 'Petal Cream', hex: '#fef3c7' }
    ],
    musicVibe: 'Florence + The Machine / Cocteau Twins / Folk Ambient',
    matchingPerfumeNote: 'Wild Petrichor & Mossy Bluebell',
    fabricTextures: ['Sheer Organza', 'Embroidered Tulle', 'Distressed Linen'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['p3', 'c3', 'c2'],
    trendingInfluencers: ['@fairycore_drape', '@forest_nymph_vibe'],
    accentGradient: 'from-emerald-400 via-teal-300 to-purple-400',
    aiPromptRecipe: 'Enchanted forest fashion editorial, model wearing ethereal layered chiffon dress with glowing golden hour backlight',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'techwear',
    name: 'Techwear',
    family: 'Cyber & Dark',
    coverImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Waterproof Gore-Tex, modular straps, magnetic Fidlock buckles, and maximum utility.',
    description: 'High-performance urban armor featuring waterproof breathable fabrics, modular attachment straps, and tactical cargo pockets.',
    quote: 'Form follows function, function dictates survival.',
    colorPalette: [
      { name: 'Stealth Black', hex: '#0a0a0c' },
      { name: 'Urban Slate', hex: '#334155' },
      { name: 'Hazard Orange', hex: '#f97316' },
      { name: 'Concrete Grey', hex: '#94a3b8' }
    ],
    musicVibe: 'Industrial Techno / Lorn / Burial',
    matchingPerfumeNote: 'Cold Ozone & Vulcanized Rubber',
    fabricTextures: ['3-Layer Gore-Tex Pro', 'Ripstop Cordura', 'Fidlock Magnetic Hardware'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c1', 's1', 's2'],
    trendingInfluencers: ['@techwear.germany', '@subversive_utility'],
    accentGradient: 'from-slate-700 via-orange-600 to-black',
    aiPromptRecipe: 'Tokyo rainy night techwear campaign, Gore-Tex shell jacket with magnetic straps and tactical boots',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'clean-girl',
    name: 'Clean Girl',
    family: 'Minimal & Modern',
    coverImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Slicked bun, gold hoops, seamless neutral knits, and dewy glass skin.',
    description: 'Effortless minimalism centered around pristine basics, gold chunky jewelry, dewy makeup, and matching athleisure sets.',
    quote: 'Simplicity is the ultimate sophistication.',
    colorPalette: [
      { name: 'Cream Silk', hex: '#fdfbf7' },
      { name: 'Soft Latte', hex: '#d7c4b7' },
      { name: 'Warm Taupe', hex: '#a8988e' },
      { name: 'Brushed Gold', hex: '#eab308' }
    ],
    musicVibe: 'SZA / Frank Ocean / Chill Lofi Beats',
    matchingPerfumeNote: 'Crisp Linen & White Musk',
    fabricTextures: ['Seamless Microfiber', 'Ribbed Seamless Knit', 'Organic Cotton Jersey'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c3', 'c4', 'p2'],
    trendingInfluencers: ['@hailey_style_notes', '@cleangirl_journal'],
    accentGradient: 'from-amber-100 via-rose-100 to-amber-200',
    aiPromptRecipe: 'Clean girl aesthetic fashion model, sleek hair, gold hoop earrings, wearing ribbed neutral top, sunlit apartment',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'gothic',
    name: 'Gothic Romance',
    family: 'Cyber & Dark',
    coverImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Deep velvet, Victorian lace, silver chokers, and dramatic silhouettes.',
    description: 'Subversive dark elegance combining heavy velvet, sheer Victorian lacework, corsetry, platform boots, and silver hardware.',
    quote: 'I will wear black until they invent something darker.',
    colorPalette: [
      { name: 'Midnight Pitch', hex: '#000000' },
      { name: 'Crimson Velvet', hex: '#881337' },
      { name: 'Antique Silver', hex: '#94a3b8' },
      { name: 'Deep Plum', hex: '#3b0764' }
    ],
    musicVibe: 'Bauhaus / Evanescence / Type O Negative',
    matchingPerfumeNote: 'Black Rose & Smoked Amber Resin',
    fabricTextures: ['Heavy Silk Velvet', 'Victorian Lace', 'Polished Leather'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c1', 'p1', 's2'],
    trendingInfluencers: ['@gothic_vogue', '@nocturnal_couture'],
    accentGradient: 'from-rose-950 via-purple-950 to-black',
    aiPromptRecipe: 'Dramatic gothic fashion campaign, model in corseted black velvet trench coat with silver hardware',
    isTrending: false,
    isPopularGenZ: true
  },
  {
    id: 'coquette',
    name: 'Coquette',
    family: 'Soft & Whimsical',
    coverImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Satin bows, pastel pink lace, pearl necklaces, and vintage hyper-femininity.',
    description: 'Playful hyper-feminine aesthetic featuring silk bows, corset tops, lace trim, Mary Janes, and soft pastel pink palettes.',
    quote: 'Softness is a superpower.',
    colorPalette: [
      { name: 'Ballet Pink', hex: '#fce7f3' },
      { name: 'Soft Cream', hex: '#fff1f2' },
      { name: 'Pearl White', hex: '#ffffff' },
      { name: 'Dusty Rose', hex: '#f43f5e' }
    ],
    musicVibe: 'Lana Del Rey / Clairo / Mitski',
    matchingPerfumeNote: 'Wild Strawberry & Vanilla Cream',
    fabricTextures: ['Soft Satin', 'Point d’Esprit Lace', 'Angora Knit'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['p3', 'c3', 's3'],
    trendingInfluencers: ['@coquette_journal', '@pink_bow_vibe'],
    accentGradient: 'from-pink-300 via-rose-200 to-pink-100',
    aiPromptRecipe: 'Vintage coquette aesthetic editorial, model with silk hair bows and lace corset top in soft pink sunlight',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'streetwear',
    name: 'Japanese Streetwear',
    family: 'Street & Urban',
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Oversized graphic silhouettes, Shibuya drops, and rare sneaker grails.',
    description: 'Harajuku and Shibuya inspired street culture featuring heavy cotton boxy tees, wide cargo denim, and coveted sneaker collaborations.',
    quote: 'Always authentic, never replicated.',
    colorPalette: [
      { name: 'Tokyo Ink', hex: '#111827' },
      { name: 'Wasabi Green', hex: '#84cc16' },
      { name: 'Crimson Red', hex: '#dc2626' },
      { name: 'Raw Denim Blue', hex: '#1e3a8a' }
    ],
    musicVibe: 'Nujabes / Travis Scott / J-Hip Hop / Tohji',
    matchingPerfumeNote: 'Yuzu Szechuan & Smoked Cedarwood',
    fabricTextures: ['Heavy Denim 14oz', '500GSM Cotton', 'Vibram Rubber Sole'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c1', 's1', 's2'],
    trendingInfluencers: ['@shibuya_drips', '@tokyo_streetwear_arch'],
    accentGradient: 'from-blue-600 via-red-600 to-slate-900',
    aiPromptRecipe: 'Shibuya crossing street style, oversized graphic hoodie, wide cargo pants, limited edition sneakers',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'old-money',
    name: 'Old Money',
    family: 'Luxury & Chic',
    coverImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Polo club heritage, tailored linen, signet rings, and classic Italian tailoring.',
    description: 'Timeless European aristocracy aesthetics: equestrian leather boots, cable-knit sweaters over crisp collared shirts, and signet rings.',
    quote: 'Elegance is not about being noticed, it is about being remembered.',
    colorPalette: [
      { name: 'Navy Crest', hex: '#0f172a' },
      { name: 'Cream Linen', hex: '#fef3c7' },
      { name: 'Equestrian Tan', hex: '#b45309' },
      { name: 'Racing Green', hex: '#14532d' }
    ],
    musicVibe: 'Classic Italian Riviera Jazz / Vivaldi / Frank Sinatra',
    matchingPerfumeNote: 'Calabrian Bergamot & Florentine Iris',
    fabricTextures: ['Irish Linen', 'Cable-Knit Cashmere', 'Bridle Leather'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c2', 'p2', 'c4'],
    trendingInfluencers: ['@oldmoney.aesthetic', '@riviera_heritage'],
    accentGradient: 'from-yellow-700 via-emerald-800 to-sky-950',
    aiPromptRecipe: 'Lake Como luxury villa editorial, model in cable knit sweater and tailored linen trousers holding espresso',
    isTrending: true,
    isPopularGenZ: true
  },
  {
    id: 'mob-wife',
    name: 'Mob Wife',
    family: 'Subculture & Y2K',
    coverImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop',
    heroBannerImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Oversized faux fur coats, leopard prints, heavy gold chains, and dark sunglasses.',
    description: 'Maximalist vintage Italian-American luxury characterized by dramatic floor-length faux fur, chunky gold jewelry, and bold red lips.',
    quote: 'More is more and less is a bore.',
    colorPalette: [
      { name: 'Leopard Ochre', hex: '#d97706' },
      { name: 'Heavy Gold', hex: '#eab308' },
      { name: 'Jet Black', hex: '#0a0a0c' },
      { name: 'Crimson Red', hex: '#b91c1c' }
    ],
    musicVibe: 'The Sopranos Theme / Nancy Sinatra / Vintage Italian Lounge',
    matchingPerfumeNote: 'Heavy Patchouli & Dark Vanilla Bean',
    fabricTextures: ['Floor-Length Faux Fur', 'Embossed Crocodile Leather', 'Heavy Chunky Gold'],
    moodBoardImages: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop'
    ],
    matchedProductIds: ['c2', 'p1', 's2'],
    trendingInfluencers: ['@mobwife_glam', '@fur_and_gold'],
    accentGradient: 'from-amber-600 via-red-700 to-black',
    aiPromptRecipe: 'Dramatic mob wife aesthetic, model wearing oversized vintage faux fur coat and black sunglasses inside vintage Mercedes',
    isTrending: true,
    isPopularGenZ: true
  }
];
