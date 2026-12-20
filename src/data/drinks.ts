import { Drink } from '../types';

export const drinks: Drink[] = [
  {
    mbti: 'ENFP',
    name: 'Limoncello Spritz',
    category: 'cocktail',
    style: 'sparkling',
    abv: '14%',
    ingredients: [
      'limoncello 60 ml',
      'triple sec 15 ml',
      'lemon juice 20 ml',
      'Prosecco 75 ml'
    ],
    tasteProfile: 'bright lemon, sweet-tart citrus, crisp bubbles',
    intro: 'Cheerful, sparkling, and deeply expressive! This bright Amalfi lemon spritz perfectly reflects your enthusiastic, warm, and highly creative ENFP nature, filling any space with pure joy.',
    pairing: ['focaccia', 'burrata', 'seafood', 'salads', 'panna cotta'],
    machineSlots: [8, 6, 12],
    virtualTopUp: 'Top Up: Prosecco',
    menuDescription: 'A vibrant, bubbling spritz combining house-made Italian Limoncello, premium Triple Sec, and fresh lemon juice, elegantly topped with crisp Prosecco.',
    imagePrompt: 'A sparkling wine glass of Limoncello Spritz, bright yellow color, garnished with a fresh lemon wheel, bubbles rising, cozy modern Italian bistro background, soft warm lighting',
    colorPalette: {
      primary: '#FACC15',
      secondary: '#FEF08A',
      accent: '#A16207',
      gradient: 'from-yellow-50 to-amber-50',
      text: 'text-yellow-950'
    }
  },
  {
    mbti: 'ESTJ',
    name: 'Negroni',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '26.7%',
    ingredients: [
      'gin 30 ml',
      'Campari 30 ml',
      'sweet vermouth 30 ml'
    ],
    tasteProfile: 'classic bitter, herbal, spirit-forward',
    intro: 'Direct, iconic, and confident, the legendary Negroni perfectly mirrors your structured, reliable, and decisive ESTJ leadership style. You appreciate proven tradition and timeless excellence.',
    pairing: ['charcuterie', 'olives', 'aged cheese', 'steak', 'tomato pasta'],
    machineSlots: [1, 5, 7],
    virtualTopUp: 'none',
    menuDescription: 'The definitive Italian classic. A bold, spirit-forward harmony of dry gin, bittersweet Campari, and aromatic sweet vermouth.',
    imagePrompt: 'A classic Negroni cocktail in a heavy crystal tumbler with a single large block of ice and an orange peel twist, dark wood Italian bistro bar background, rich warm tones',
    colorPalette: {
      primary: '#DC2626',
      secondary: '#D97706',
      accent: '#7F1D1D',
      gradient: 'from-rose-50 to-amber-50',
      text: 'text-rose-950'
    }
  },
  {
    mbti: 'INTJ',
    name: 'Passionfruit Oolong Highball',
    category: 'cocktail',
    style: 'sparkling',
    abv: '14%',
    ingredients: [
      'whisky 45 ml',
      'passionfruit oolong tea 45 ml',
      'limoncello 8 ml',
      'club soda 30 ml'
    ],
    tasteProfile: 'fragrant oolong, passionfruit, whisky warmth, light fizz',
    intro: 'Complex, analytical, and quietly visionary. This layered blend of whisky, fragrant passionfruit oolong tea, and a whisper of limoncello mirrors your tactical, independent, and highly strategic INTJ mind.',
    pairing: ['roasted pork', 'truffle pasta', 'mushroom risotto', 'aged cheese'],
    machineSlots: [10, 14, 8, 12],
    virtualTopUp: 'Top Up: club soda',
    menuDescription: 'An intriguing high-character highball. Smooth whisky lengthened with fragrant passionfruit oolong tea and a touch of limoncello, finished with a splash of club soda.',
    imagePrompt: 'A tall highball glass of Passionfruit Oolong Highball, golden amber color, garnished with a large orange peel, served on a marble table in an elegant quiet Italian bar nook',
    colorPalette: {
      primary: '#B45309',
      secondary: '#78350F',
      accent: '#451A03',
      gradient: 'from-amber-50 to-yellow-50',
      text: 'text-amber-950'
    }
  },
  {
    mbti: 'ISTJ',
    name: 'Citrus Cranberry Punch',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '15%',
    ingredients: [
      'white rum 40 ml',
      'triple sec 10 ml',
      'lemon juice 8 ml',
      'cranberry juice 20 ml',
      'orange juice 40 ml'
    ],
    tasteProfile: 'bright citrus, tart cranberry, smooth fruity punch',
    intro: 'Orderly, dependable, and quietly refreshing. This well-balanced punch of white rum, triple sec, and tart cranberry brightened with fresh citrus reflects your practical, structured, and loyal ISTJ nature.',
    pairing: ['olives', 'salumi', 'focaccia', 'pizza', 'tomato bruschetta'],
    machineSlots: [3, 6, 12, 13],
    virtualTopUp: 'Before Pour: orange juice',
    menuDescription: 'A crisp, fruit-forward punch. Smooth white rum and triple sec lifted by fresh lemon, rounded with tart cranberry and a generous pour of sweet orange juice.',
    imagePrompt: 'A Citrus Cranberry Punch cocktail in a lowball glass with an orange wheel and cranberries, vibrant ruby-orange color, warm candlelit setting of an authentic Italian bistro, rustic cream textures',
    colorPalette: {
      primary: '#BE123C',
      secondary: '#F59E0B',
      accent: '#881337',
      gradient: 'from-rose-50 to-orange-50',
      text: 'text-rose-950'
    }
  },
  {
    mbti: 'ESTP',
    name: 'Garibaldi',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '6.5%',
    ingredients: [
      'Campari 30 ml',
      'orange juice 80 ml'
    ],
    tasteProfile: 'juicy orange, light bitterness, easy-drinking',
    intro: 'Bold, energetic, and instantly enjoyable. This vibrant classic perfectly captures the action-oriented, approachable, and fun-loving spirit of the ESTP. You live life in high-definition.',
    pairing: ['focaccia', 'seafood', 'grilled prawns', 'pizza'],
    machineSlots: [5],
    virtualTopUp: 'Before Pour: orange juice',
    menuDescription: 'A classic Italian drink named after a national hero. Features Campari combined with freshly whipped, aerated orange juice for a beautiful, frothy finish.',
    imagePrompt: 'A tall glass of Garibaldi cocktail showing deep crimson Campari mixed with frothy orange juice, garnished with an orange wheel, set on a marble table in an outdoor Italian terrace',
    colorPalette: {
      primary: '#F97316',
      secondary: '#FEF08A',
      accent: '#C2410C',
      gradient: 'from-orange-50 to-yellow-50',
      text: 'text-orange-950'
    }
  },
  {
    mbti: 'ENTP',
    name: 'Limoncello Martini',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '24%',
    ingredients: [
      'vodka 40 ml',
      'limoncello 25 ml',
      'triple sec 10 ml',
      'lemon juice 5 ml'
    ],
    tasteProfile: 'clean lemon, bright acidity, crisp finish',
    intro: 'Bright, sharp, and wittily creative. This high-energy citrus Martini is an innovative, conversation-starting blend that mirrors the quick-minded and inventive ENTP spirit.',
    pairing: ['seafood', 'oysters', 'grilled fish', 'lemon chicken', 'panna cotta'],
    machineSlots: [2, 8, 6, 12],
    virtualTopUp: 'none',
    menuDescription: 'A vibrant Italian reimagining of the classic Lemon Drop. Crisp premium vodka shaken with house-made Amalfi limoncello, triple sec, and a whisper of fresh lemon.',
    imagePrompt: 'A chilled Limoncello Martini in a sleek coupe glass with a delicate lemon twist, upscale Italian bistro bar context, soft yellow backlighting',
    colorPalette: {
      primary: '#FDE047',
      secondary: '#E2E8F0',
      accent: '#854D0E',
      gradient: 'from-yellow-50 to-slate-50',
      text: 'text-yellow-950'
    }
  },
  {
    mbti: 'ISTP',
    name: 'TKO Sour',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '16%',
    ingredients: [
      'whisky 38 ml',
      'lemon juice 5 ml',
      'triple sec 18 ml',
      'red wine 22 ml'
    ],
    tasteProfile: 'sharp lemon, whisky warmth, deep red wine finish',
    intro: 'Clean, practical, and technically satisfying. This precise whisky sour crowned with a float of red wine mirrors your hands-on, highly capable ISTP nature—every pour deliberate, every detail earned.',
    pairing: ['pizza', 'bruschetta', 'fried seafood', 'antipasti'],
    machineSlots: [10, 12, 6],
    virtualTopUp: 'Top Up: red wine',
    menuDescription: 'A whisky sour twist on the New York Sour, finished with a bright float of red wine and fresh raspberries.',
    imagePrompt: 'A TKO Sour cocktail in a lowball glass with a deep red wine float and fresh raspberries, amber-red gradient color, moody Italian bistro bar background',
    colorPalette: {
      primary: '#9F1239',
      secondary: '#F59E0B',
      accent: '#7F1D1D',
      gradient: 'from-red-50 to-amber-50',
      text: 'text-red-950'
    }
  },
  {
    mbti: 'ENTJ',
    name: 'Amaretto Sour Italiano',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '12.5%',
    ingredients: [
      'amaretto 45 ml',
      'orange juice 35 ml',
      'lemon juice 8 ml'
    ],
    tasteProfile: 'nutty almond, sweet-tart citrus, rich velvet',
    intro: 'Polished, decisive, and highly memorable. This rich drink with a smooth almond finish aligns perfectly with your organized, authoritative, and ambitious ENTJ personality.',
    pairing: ['tiramisu', 'biscotti', 'chocolate dessert', 'panna cotta'],
    machineSlots: [9],
    virtualTopUp: 'Before Pour: orange juice',
    menuDescription: 'An elegant Italian classic. Rich, sweet Amaretto balanced with fresh-squeezed orange and a whisper of lemon, finished with a light foam and raspberry.',
    imagePrompt: 'An Amaretto Sour Italiano in a rocks glass with a light foam cap and fresh raspberries, warm dark terracotta-hued backdrop',
    colorPalette: {
      primary: '#B45309',
      secondary: '#FDE047',
      accent: '#78350F',
      gradient: 'from-amber-50 to-yellow-50',
      text: 'text-amber-950'
    }
  },
  {
    mbti: 'ESFP',
    name: 'Tea Mojito',
    category: 'cocktail',
    style: 'sparkling',
    abv: '13%',
    ingredients: [
      'white rum 40 ml',
      'peppermint tea 50 ml',
      'lychee liqueur 20 ml',
      'lemon juice 6 ml',
      'club soda 40 ml'
    ],
    tasteProfile: 'cooling mint, floral lychee, bright citrus, lively fizz',
    intro: 'Vibrant, outgoing, and passionately alive! This cooling mint-and-lychee mojito is the ultimate companion for the fun-loving, spontaneous, and joyfully artistic ESFP.',
    pairing: ['pizza', 'bruschetta', 'seafood', 'burrata', 'charcuterie'],
    machineSlots: [3, 11, 4, 12],
    virtualTopUp: 'Top Up: club soda',
    menuDescription: 'A refreshing mojito-style serve of white rum and fragrant peppermint tea, lifted with lychee liqueur, lemon, and a splash of club soda.',
    imagePrompt: 'A tall glass of Tea Mojito with fresh mint leaves and a lychee garnish, pale green-gold color, bubbles rising, warm lively Italian piazza background',
    colorPalette: {
      primary: '#84CC16',
      secondary: '#FDE047',
      accent: '#3F6212',
      gradient: 'from-lime-50 to-yellow-50',
      text: 'text-lime-950'
    }
  },
  {
    mbti: 'ESFJ',
    name: 'Cosmopolitan',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '17%',
    ingredients: [
      'vodka 45 ml',
      'triple sec 22 ml',
      'lemon juice 5 ml',
      'cranberry juice 68 ml'
    ],
    tasteProfile: 'tart cranberry, sweet orange, clean citrus',
    intro: 'Friendly, generous, and highly social. This classic, elegant cranberry red cocktail perfectly mirrors your nurturing, communal, and detail-oriented ESFJ heart, making every guest feel cherished.',
    pairing: ['burrata', 'prosciutto', 'seafood', 'focaccia', 'light pasta'],
    machineSlots: [2, 6, 12, 13],
    virtualTopUp: 'none',
    menuDescription: 'A classic, sophisticated sour. Clean premium vodka shaken with triple sec, sweet-tart cranberry juice, and a whisper of fresh lemon, finished with lime and lemon wedges.',
    imagePrompt: 'An elegant Cosmopolitan served in a coupe glass, pink cranberry red color, garnished with lime and lemon wedges, cozy Italian restaurant setting',
    colorPalette: {
      primary: '#EC4899',
      secondary: '#F43F5E',
      accent: '#9D174D',
      gradient: 'from-pink-50 to-rose-50',
      text: 'text-pink-950'
    }
  },
  {
    mbti: 'INFJ',
    name: 'Pineapple Rum Cooler',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '14%',
    ingredients: [
      'white rum 40 ml',
      'triple sec 15 ml',
      'lemon juice 6 ml',
      'pineapple juice 60 ml'
    ],
    tasteProfile: 'tropical golden, sweet pineapple, warm rum',
    intro: 'Layered, thoughtful, and quietly expressive. This complex, fruit-led blend of white rum, triple sec, and pineapple juice matches your warm, deep, and idealistic INFJ counselor soul.',
    pairing: ['seafood', 'salads', 'burrata', 'panna cotta'],
    machineSlots: [3, 6, 12],
    virtualTopUp: 'Before Pour: pineapple juice',
    menuDescription: 'An elegant, tropical escape. White rum and premium triple sec balanced with fresh lemon and a rich pour of sweet pineapple juice, garnished with cucumber and dried pineapple.',
    imagePrompt: 'A Pineapple Rum Cooler in a tall Collins glass with cucumber and dried pineapple garnish, tropical golden color, served in a quiet cozy Italian bistro corner',
    colorPalette: {
      primary: '#059669',
      secondary: '#FBBF24',
      accent: '#064E3B',
      gradient: 'from-emerald-50 to-amber-50',
      text: 'text-emerald-950'
    }
  },
  {
    mbti: 'ENFJ',
    name: 'Cranberry Ginger Fizz 0.0',
    category: 'mocktail',
    style: 'sparkling',
    abv: '0.0%',
    ingredients: [
      'cranberry juice 90 ml',
      'lemon juice 5 ml',
      'tonic water 90 ml'
    ],
    tasteProfile: 'tart cranberry, gentle quinine, sparkling refresh',
    intro: 'Charismatic, inclusive, and full of lift! This bright, gently bitter sparkling creation perfectly captures your inspiring, warm, and highly expressive ENFJ leadership style.',
    pairing: ['pizza', 'fried seafood', 'spicy pasta', 'grilled chicken'],
    machineSlots: [13, 12],
    virtualTopUp: 'Top Up: tonic water',
    menuDescription: 'A bright, high-character mocktail blending sweet-tart cranberry and lemon, lengthened with a generous pour of crisp tonic water.',
    imagePrompt: 'A vibrant Cranberry Ginger Fizz 0.0 mocktail in a highball glass with a lemon slice and cherry, bubbling, warm festive olive green and terracotta styling',
    colorPalette: {
      primary: '#DC2626',
      secondary: '#F59E0B',
      accent: '#991B1B',
      gradient: 'from-red-50 to-orange-50',
      text: 'text-red-950'
    }
  },
  {
    mbti: 'INTP',
    name: 'Lemon Ginger Cooler 0.0',
    category: 'mocktail',
    style: 'sparkling',
    abv: '0.0%',
    ingredients: [
      'lemon juice 15 ml',
      'ginger beer 120 ml'
    ],
    tasteProfile: 'sharp ginger, sour lemon, dry finish',
    intro: 'Dry, analytical, and delightfully unusual. This sharp, refreshing ginger and lemon blend is perfectly crafted for independent, logical, and deeply curious INTP minds.',
    pairing: ['olives', 'charcuterie', 'bruschetta', 'pizza', 'vegetables'],
    machineSlots: [12],
    virtualTopUp: 'Top Up: ginger beer',
    menuDescription: 'A sophisticated, refreshing non-alcoholic cooler. Fresh-squeezed lemon juice topped with a bold pour of premium spicy ginger beer, garnished with mint and a lemon wedge.',
    imagePrompt: 'A Lemon Ginger Cooler 0.0 mocktail in a Collins glass with a fresh mint sprig and lemon wedge, pale ginger gold color, on a clean slate background',
    colorPalette: {
      primary: '#FDE047',
      secondary: '#F97316',
      accent: '#854D0E',
      gradient: 'from-yellow-50 to-orange-50',
      text: 'text-yellow-950'
    }
  },
  {
    mbti: 'ISFP',
    name: 'Passionfruit Oolong Iced Tea 0.0',
    category: 'mocktail',
    style: 'non-sparkling',
    abv: '0.0%',
    ingredients: [
      'passionfruit oolong tea 120 ml',
      'pineapple juice 60 ml',
      'lemon juice 15 ml'
    ],
    tasteProfile: 'fragrant oolong, passionfruit, sweet pineapple, gentle tart',
    intro: 'Soft, artistic, and visually beautiful. This fragrant passionfruit oolong iced tea is a lovely match for your gentle, highly creative, and sensory-driven ISFP composer soul.',
    pairing: ['prosciutto', 'burrata', 'seafood salad', 'chicken', 'fruit desserts'],
    machineSlots: [14, 12],
    virtualTopUp: 'Before Pour: pineapple juice',
    menuDescription: 'An elegant, fragrant iced tea blending passionfruit oolong tea with sweet pineapple juice and a squeeze of lemon, finished with a light foam and dried pineapple.',
    imagePrompt: 'A Passionfruit Oolong Iced Tea 0.0 mocktail in a tall glass with dried pineapple garnish and a light foam cap, golden amber color, soft artistic pastel background',
    colorPalette: {
      primary: '#D97706',
      secondary: '#FDE047',
      accent: '#92400E',
      gradient: 'from-amber-50 to-yellow-50',
      text: 'text-amber-950'
    }
  },
  {
    mbti: 'ISFJ',
    name: 'Pineapple Orange Cooler 0.0',
    category: 'mocktail',
    style: 'non-sparkling',
    abv: '0.0%',
    ingredients: [
      'orange juice 100 ml',
      'lemon juice 13 ml',
      'pineapple juice 100 ml'
    ],
    tasteProfile: 'sweet orange, tart lemon, tropical pineapple',
    intro: 'Warm, caring, and highly refreshing. This comforting, beautifully balanced tropical citrus cooler perfectly aligns with your reliable, supportive, and detail-oriented ISFJ nature.',
    pairing: ['seafood', 'salads', 'grilled fish', 'chicken', 'vegetarian pasta'],
    machineSlots: [12],
    virtualTopUp: 'Before Pour: orange juice + pineapple juice',
    menuDescription: 'A comforting, sunshine-rich tropical cooler combining sweet oranges, zesty lemons, and juicy pineapple, garnished with a cherry and orange wedge.',
    imagePrompt: 'A Pineapple Orange Cooler 0.0 mocktail in a Collins glass with a cherry and orange wedge garnish, tropical orange-gold color, rustic morning table setting',
    colorPalette: {
      primary: '#FACC15',
      secondary: '#10B981',
      accent: '#854D0E',
      gradient: 'from-yellow-50 to-emerald-50',
      text: 'text-yellow-950'
    }
  },
  {
    mbti: 'INFP',
    name: 'Italian Soda Rosso 0.0',
    category: 'mocktail',
    style: 'sparkling',
    abv: '0.0%',
    ingredients: [
      'cranberry juice 65 ml',
      'orange juice 55 ml',
      'ginger ale 110 ml'
    ],
    tasteProfile: 'sweet-tart fruit, gentle ginger spice, lively bubbles',
    intro: 'Imaginative, gentle, and quietly surprising. This beautiful, effervescent, light-ruby creation is a wonderful match for your idealistic, rich, and deeply thoughtful INFP mind.',
    pairing: ['spicy dishes', 'fried snacks', 'seafood', 'chicken', 'creamy cheese'],
    machineSlots: [13],
    virtualTopUp: 'Before Pour: orange juice + Top Up: ginger ale',
    menuDescription: 'A gorgeous, bubbly Italian soda blending tart cranberry juice and sweet orange juice, finished with a generous pour of spicy ginger ale and an orange slice.',
    imagePrompt: 'A tall highball glass of Italian Soda Rosso 0.0, light ruby-orange color, with an orange slice garnish, bubbling, dreamlike pastel-colored setting',
    colorPalette: {
      primary: '#F43F5E',
      secondary: '#FB923C',
      accent: '#BE123C',
      gradient: 'from-rose-50 to-orange-50',
      text: 'text-rose-950'
    }
  },
  {
    mbti: 'ENTJ',
    name: 'Godfather',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '26%',
    ingredients: [
      'whisky 50 ml',
      'amaretto 25 ml'
    ],
    tasteProfile: 'smooth whisky, nutty almond, quiet power',
    intro: 'Bold, decisive, and quietly powerful. This smooth two-ingredient classic mirrors your organized, authoritative ENTJ spirit—strength with absolute restraint.',
    pairing: ['charcuterie', 'aged cheese', 'olives', 'steak'],
    machineSlots: [10, 9],
    virtualTopUp: 'none',
    menuDescription: 'A smooth classic duo of whisky and nutty amaretto served over ice, finished with a delicate lemon peel.',
    imagePrompt: 'A Godfather cocktail in a heavy rocks glass with a large ice cube and lemon peel twist, deep amber color, moody Italian bistro bar background',
    colorPalette: {
      primary: '#92400E',
      secondary: '#FDE047',
      accent: '#451A03',
      gradient: 'from-amber-100 to-yellow-50',
      text: 'text-amber-950'
    },
    isAlternate: true,
    translationKey: 'godfather'
  },
  {
    mbti: 'ESFP',
    name: 'Lychee Martini',
    category: 'cocktail',
    style: 'non-sparkling',
    abv: '22%',
    ingredients: [
      'vodka 45 ml',
      'lychee liqueur 30 ml',
      'lemon juice 6 ml'
    ],
    tasteProfile: 'fragrant lychee, clean vodka, bright citrus',
    intro: 'Playful, fragrant, and effortlessly charming. This silky lychee martini is pure ESFP energy—unexpected, sensory, and made for a good time.',
    pairing: ['seafood', 'salads', 'burrata', 'fruit desserts'],
    machineSlots: [2, 4, 12],
    virtualTopUp: 'none',
    menuDescription: 'A silky vodka martini sweetened with fragrant lychee liqueur and a touch of lemon, crowned with foam and a fresh lychee.',
    imagePrompt: 'A Lychee Martini in a sleek coupe glass with a fresh lychee garnish and light foam, pale blush-pink color, soft elegant Italian bar setting',
    colorPalette: {
      primary: '#F9A8D4',
      secondary: '#FDE047',
      accent: '#BE185D',
      gradient: 'from-pink-50 to-yellow-50',
      text: 'text-pink-950'
    },
    isAlternate: true,
    translationKey: 'lychee-martini'
  },
  {
    mbti: 'INTP',
    name: 'Peppermint Tea Cooler 0.0',
    category: 'mocktail',
    style: 'sparkling',
    abv: '0.0%',
    ingredients: [
      'peppermint tea 90 ml',
      'club soda 30 ml',
      'cranberry juice 60 ml'
    ],
    tasteProfile: 'cooling peppermint, tart cranberry, gentle fizz',
    intro: 'Crisp, clear, and quietly clever. This chilled peppermint tea cooler is a delightful non-alcoholic option for curious, independent INTP minds.',
    pairing: ['olives', 'charcuterie', 'bruschetta', 'pizza'],
    machineSlots: [11, 13],
    virtualTopUp: 'Top Up: club soda',
    menuDescription: 'Chilled peppermint tea lifted with a splash of club soda and a touch of cranberry, garnished with mint leaf and a lemon slice.',
    imagePrompt: 'A Peppermint Tea Cooler 0.0 mocktail in a tall glass with mint leaves and a lemon slice, pale mint green color, clean refreshing backdrop',
    colorPalette: {
      primary: '#86EFAC',
      secondary: '#FDE047',
      accent: '#166534',
      gradient: 'from-green-50 to-yellow-50',
      text: 'text-green-950'
    },
    isAlternate: true,
    translationKey: 'peppermint-tea-cooler'
  }
];
