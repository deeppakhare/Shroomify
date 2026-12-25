import { Product, SubscriptionPlan, BlogPost, Recipe, PromoCode } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Grey Oyster Mushrooms',
    price: 180,
    mrp: 220,
    category: 'Fresh',
    image: 'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
    description: 'Farm-fresh organic grey oyster mushrooms, harvested daily. Perfect for stir-frys and soups.',
    nutrition: 'High in Protein, Vitamin D, and Iron.',
    stock: 50,
    harvestDate: 'Daily Morning',
    shelfLife: '5-7 Days',
    storage: 'Refrigerate in paper bag',
    rating: 4.8,
    reviews: 124,
    reviewsList: [
      {
        id: 'r1',
        userId: 'u1',
        userName: 'Rohan K.',
        rating: 5,
        comment: 'Best mushrooms I\'ve had in Pune. Very fresh and clean.',
        date: '2023-10-15',
        verified: true,
        helpfulCount: 14
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: 'Priya S.',
        rating: 4,
        comment: 'Delivery was on time. The recipe AI helped me make a great curry!',
        date: '2023-10-20',
        verified: true,
        helpfulCount: 3
      }
    ]
  },
  {
    id: '2',
    name: 'Dried Oyster Mushrooms (100g)',
    price: 250,
    mrp: 300,
    category: 'Dried',
    image: 'https://plus.unsplash.com/premium_photo-1675279612260-a890731f24d2?auto=format&fit=crop&q=80&w=800',
    description: 'Sun-dried premium mushrooms with intense umami flavor. Rehydrate for 20 mins before use.',
    nutrition: 'Concentrated nutrients, long shelf life.',
    stock: 200,
    shelfLife: '12 Months',
    storage: 'Airtight container, cool dry place',
    rating: 4.6,
    reviews: 89,
    reviewsList: [
      {
        id: 'r3',
        userId: 'u3',
        userName: 'Meera D.',
        rating: 5,
        comment: 'Rehydrated in warm water for 20 minutes and they came back plump and meaty. The umami is unreal in a simple garlic butter sauce.',
        date: '2026-01-18',
        verified: true,
        helpfulCount: 9
      },
      {
        id: 'r4',
        userId: 'u4',
        userName: 'Arjun P.',
        rating: 4,
        comment: 'Excellent depth of flavour for soups and gravies. Wish the pouch was resealable, but the mushrooms themselves are top notch.',
        date: '2025-12-22',
        verified: true,
        helpfulCount: 4
      }
    ]
  },
  {
    id: '3',
    name: 'DIY Mushroom Grow Kit',
    price: 499,
    mrp: 599,
    category: 'Kits',
    image: 'https://images.unsplash.com/photo-1629206670838-89bd2416b9b1?auto=format&fit=crop&q=80&w=800',
    description: 'Grow your own delicious mushrooms at home! Includes substrate block and spray bottle.',
    nutrition: 'Educational and edible!',
    stock: 30,
    shelfLife: 'Use within 2 weeks',
    storage: 'Keep away from direct sunlight',
    rating: 4.9,
    reviews: 210,
    reviewsList: [
      {
        id: 'r5',
        userId: 'u5',
        userName: 'Sneha R.',
        rating: 5,
        comment: 'First flush gave us more than 300g of grey oysters! The guide made it genuinely foolproof, even on my apartment balcony.',
        date: '2026-02-02',
        verified: true,
        helpfulCount: 18
      },
      {
        id: 'r6',
        userId: 'u6',
        userName: 'Kabir N.',
        rating: 5,
        comment: 'Bought this as a gift for my parents and now they are growing their own mushrooms every month. The misting bottle is a nice touch.',
        date: '2026-01-05',
        verified: true,
        helpfulCount: 7
      }
    ]
  },
  {
    id: '4',
    name: 'Spicy Mushroom Pickle',
    price: 320,
    mrp: 360,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1574069811442-9908848148b8?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional Indian style pickle made with oyster mushrooms and aromatic spices.',
    nutrition: 'Probiotic goodness.',
    stock: 15,
    shelfLife: '6 Months',
    storage: 'Refrigerate after opening',
    rating: 4.5,
    reviews: 56,
    reviewsList: [
      {
        id: 'r7',
        userId: 'u7',
        userName: 'Ananya M.',
        rating: 5,
        comment: "Spicy, tangy and packed with whole mustard seeds. Tastes just like my grandmother's homemade achaar paired with dal-chawal.",
        date: '2026-01-25',
        verified: true,
        helpfulCount: 11
      },
      {
        id: 'r8',
        userId: 'u8',
        userName: 'Rohan D.',
        rating: 4,
        comment: 'Really flavourful and not overly oily. A spoonful alongside parathas is perfect; wish it came in a bigger jar.',
        date: '2025-11-30',
        verified: true,
        helpfulCount: 3
      }
    ]
  },
  {
    id: '5',
    name: 'Mushroom Protein Powder',
    price: 850,
    mrp: 999,
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1594916844976-59c771746243?auto=format&fit=crop&q=80&w=800',
    description: 'Vegan protein supplement fortified with oyster mushroom extract for immunity.',
    nutrition: '20g Protein per serving.',
    stock: 100,
    shelfLife: '18 Months',
    storage: 'Cool dry place',
    rating: 4.7,
    reviews: 42,
    reviewsList: [
      {
        id: 'r9',
        userId: 'u9',
        userName: 'Nikhil B.',
        rating: 5,
        comment: 'Mixes smoothly into banana smoothies with no earthy aftertaste. Easy 20g of plant protein after gym.',
        date: '2026-02-10',
        verified: true,
        helpfulCount: 6
      },
      {
        id: 'r10',
        userId: 'u10',
        userName: 'Ishita V.',
        rating: 4,
        comment: 'Good clean ingredient list and gentle on the stomach. The scoop is a little small, so measure carefully.',
        date: '2026-01-09',
        verified: true,
        helpfulCount: 2
      }
    ]
  },
  {
    id: '6',
    name: 'Fresh Pink Oyster Mushrooms',
    price: 220,
    category: 'Fresh',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    description: 'Vibrant coral-pink oyster clusters with a meaty, savory-crisp bite when pan-seared. Harvested fresh at dawn.',
    nutrition: 'Rich in antioxidants, iron, and natural B-vitamins.',
    stock: 35,
    harvestDate: 'Daily Morning',
    shelfLife: '4-5 Days',
    storage: 'Refrigerate in breathable paper bag',
    rating: 4.9,
    reviews: 67,
    reviewsList: [
      {
        id: 'r11',
        userId: 'u11',
        userName: 'Kavya T.',
        rating: 5,
        comment: 'Stunning coral colour and a meaty bite after a quick sear in butter. My dinner guests thought it was a restaurant dish!',
        date: '2026-02-14',
        verified: true,
        helpfulCount: 12
      },
      {
        id: 'r12',
        userId: 'u12',
        userName: 'Devansh S.',
        rating: 5,
        comment: 'Arrived cool and crisp in the paper bag. Pan-seared with garlic and chilli — the texture is incredible.',
        date: '2026-01-29',
        verified: true,
        helpfulCount: 5
      }
    ]
  },
  {
    id: '7',
    name: 'Golden Oyster Mushrooms (200g)',
    price: 240,
    mrp: 280,
    category: 'Fresh',
    image: 'https://images.unsplash.com/photo-1504285519393-270f23d24227?auto=format&fit=crop&q=80&w=800',
    description: 'Delicate bright yellow oyster clusters with a subtle nutty aroma—gourmet favorite for risottos and butter roasts.',
    nutrition: 'High in ergothioneine and dietary fiber.',
    stock: 16,
    harvestDate: 'Daily Morning',
    shelfLife: '4-5 Days',
    storage: 'Refrigerate in paper bag',
    rating: 4.8,
    reviews: 51,
    reviewsList: [
      {
        id: 'r13',
        userId: 'u13',
        userName: 'Riya K.',
        rating: 5,
        comment: 'They stay golden and firm when roasted, and the nutty aroma is lovely. Tossed them into a risotto and it was restaurant quality.',
        date: '2026-02-07',
        verified: true,
        helpfulCount: 9
      },
      {
        id: 'r14',
        userId: 'u14',
        userName: 'Manav J.',
        rating: 5,
        comment: 'Pretty, fresh and flavourful. Quick sauté with butter and herbs was enough — no seasoning needed.',
        date: '2026-01-14',
        verified: true,
        helpfulCount: 3
      }
    ]
  },
  {
    id: '8',
    name: 'Crispy Oyster Mushroom Chips',
    price: 160,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&q=80&w=800',
    description: 'Vacuum-cooked crunchy oyster mushroom crisps lightly dusted with roasted cumin and Himalayan pink salt.',
    nutrition: 'Low-oil plant snack, 6g protein per pack.',
    stock: 80,
    shelfLife: '6 Months',
    storage: 'Reseal pouch in cool dry place',
    rating: 4.7,
    reviews: 94,
    reviewsList: [
      {
        id: 'r15',
        userId: 'u15',
        userName: 'Tanvi A.',
        rating: 5,
        comment: 'Crunchy, lightly spiced and genuinely tastes like mushrooms rather than oil. My afternoon chai snack now.',
        date: '2026-01-21',
        verified: true,
        helpfulCount: 8
      },
      {
        id: 'r16',
        userId: 'u16',
        userName: 'Harsh W.',
        rating: 4,
        comment: 'Great snack with roasted cumin flavour. The pack is small but the crunch is worth it.',
        date: '2025-12-28',
        verified: true,
        helpfulCount: 2
      }
    ]
  },
  {
    id: '9',
    name: 'Twin DIY Mushroom Grow Kit',
    price: 899,
    mrp: 1099,
    category: 'Kits',
    image: 'https://images.unsplash.com/photo-1632297746476-857c154379a5?auto=format&fit=crop&q=80&w=800',
    description: 'Two pre-colonized grey & pink oyster blocks with spray mister and illustrated guide—ideal for families and gifting.',
    nutrition: 'Yields up to 1.2kg across multiple flushes.',
    stock: 18,
    shelfLife: 'Start within 2 weeks',
    storage: 'Cool shaded spot away from direct sunlight',
    rating: 4.9,
    reviews: 78,
    reviewsList: [
      {
        id: 'r17',
        userId: 'u17',
        userName: 'Aparna L.',
        rating: 5,
        comment: 'Two blocks gave us over a kilo across multiple flushes. Gave one to my sister and kept one — best family activity.',
        date: '2026-02-03',
        verified: true,
        helpfulCount: 13
      },
      {
        id: 'r18',
        userId: 'u18',
        userName: 'Yash K.',
        rating: 5,
        comment: 'The illustrated guide answered every question. Pink oysters turned out beautifully. Great gifting kit.',
        date: '2026-01-17',
        verified: true,
        helpfulCount: 4
      }
    ]
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'sub1',
    name: 'The Weekend Chef',
    frequency: 'Weekly',
    price: 600,
    description: '500g Fresh Mushrooms delivered every Friday.',
  },
  {
    id: 'sub2',
    name: 'Monthly Health Pack',
    frequency: 'Monthly',
    price: 2200,
    description: '2kg Fresh Mushrooms + 1 Dried Pack delivered once a month.',
  },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: '5 Health Benefits of Oyster Mushrooms',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1599577741366-0775d742616a?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Discover why these fungi are considered a superfood for your immune system.',
    content: 'Oyster mushrooms are not just delicious; they are a nutritional powerhouse. 1. **Immune Support**: Rich in beta-glucans. 2. **Heart Health**: Contains lovastatin which helps lower cholesterol. 3. **High Protein**: A great source of vegan protein. 4. **Antioxidants**: Packed with ergothioneine. 5. **Low Calorie**: Perfect for weight management.',
    date: '2024-03-15',
    author: 'Dr. Mushroom'
  },
  {
    id: 'b2',
    title: 'Creamy Mushroom Pasta Recipe',
    category: 'Recipes',
    image: 'https://images.unsplash.com/photo-1608668383850-24957640e791?auto=format&fit=crop&q=80&w=800',
    excerpt: 'A quick 15-minute dinner recipe that brings out the best umami flavors.',
    content: 'Ingredients: 200g Fresh Oyster Mushrooms, 200g Pasta, Garlic, Cream, Parmesan. \n\n Steps: 1. Boil pasta. 2. Sauté mushrooms with lots of garlic until browned. 3. Add cream and simmer. 4. Toss pasta in sauce. 5. Serve hot with parmesan.',
    date: '2024-03-10',
    author: 'Chef Anjali'
  },
  {
    id: 'b3',
    title: 'How to Use Your Grow Kit',
    category: 'Farming',
    image: 'https://images.unsplash.com/photo-1632297746476-857c154379a5?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Step-by-step guide to harvesting your first flush of mushrooms at home.',
    content: '1. **Cut**: Make a generic X cut on the plastic bag. 2. **Spray**: Mist water 3 times a day. 3. **Wait**: In 7-10 days, you will see pinheads. 4. **Harvest**: Twist and pull when caps uncurl.',
    date: '2024-02-28',
    author: 'Farm Manager'
  },
  {
    id: 'b4',
    title: 'Oyster vs. Button Mushrooms: What Changes in Your Kitchen?',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Why chefs and nutritionists increasingly reach for fresh oyster clusters over standard button mushrooms.',
    content: 'While white button mushrooms are mild and high in moisture, **oyster mushrooms** cook faster, crisp up cleanly at the edges, and pack higher beta-glucan and ergothioneine levels. Tear them by hand along the gills instead of slicing for maximum surface texture.',
    date: '2024-04-04',
    author: 'Chef Anjali'
  },
  {
    id: 'b5',
    title: 'Zero-Waste Composting: What to Do After Flush 3',
    category: 'Farming',
    image: 'https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Turn your finished DIY grow block into rich organic fertilizer for balcony herbs and terrace gardens.',
    content: 'Once your grow kit finishes its 2–3 harvests, crumble the mycelium-bound wheat straw into potting soil at a 1:3 ratio. **Spent mushroom substrate** boosts moisture retention and feeds beneficial soil microbes for tomatoes, tulsi, and chillies.',
    date: '2024-04-12',
    author: 'Farm Manager'
  },
  {
    id: 'b6',
    title: 'Crispy Tandoori Oyster Skewers in 20 Minutes',
    category: 'Recipes',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Smoky hung-curd marinade meets meaty oyster clusters—a crowd-pleasing high-protein starter.',
    content: 'Whisk **hung curd, Kashmiri chilli, roasted jeera, kasuri methi, and mustard oil**. Coat torn grey or pink oyster clusters for 10 minutes, thread onto skewers, and roast in an air fryer or tawa at high heat for 8 minutes until charred at the tips.',
    date: '2024-04-19',
    author: 'Chef Anjali'
  }
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'rec1',
    title: 'Crispy Garlic Butter Oyster Mushrooms',
    category: 'Quick Stir-Fry',
    prepTime: '5 mins',
    cookTime: '10 mins',
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
    description: 'Golden-seared oyster clusters tossed in aromatic garlic butter, cracked black pepper, and fresh herbs.',
    productId: '1',
    ingredients: [
      '200g Fresh Grey Oyster Mushrooms, torn into strips',
      '1 tbsp salted butter + 1 tsp olive oil',
      '5 cloves garlic, finely minced',
      '½ tsp freshly cracked black pepper',
      'Salt to taste & chopped fresh coriander'
    ],
    steps: [
      'Heat butter and olive oil in a wide skillet over medium-high heat until shimmering.',
      'Lay torn mushroom strips in a single layer and sear undisturbed for 3 minutes until edges crisp.',
      'Flip, add minced garlic and black pepper, and toss for 2–3 minutes until fragrant.',
      'Season with salt, garnish with coriander, and serve hot on toast or alongside dal-rice.'
    ]
  },
  {
    id: 'rec2',
    title: 'Pune-Style Oyster Mushroom Pepper Fry',
    category: 'Indian Curries',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 3,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=800',
    description: 'A fiery, restaurant-style dry masala roast with curry leaves, shallots, and crushed peppercorns.',
    productId: '1',
    ingredients: [
      '250g Fresh Grey Oyster Mushrooms, torn',
      '2 medium onions, thinly sliced',
      '10–12 fresh curry leaves',
      '1 tbsp ginger-garlic paste',
      '1 tsp freshly crushed black pepper & ½ tsp turmeric',
      '1 tbsp cold-pressed coconut or groundnut oil'
    ],
    steps: [
      'Warm oil in a kadai and temper curry leaves until crisp.',
      'Sauté sliced onions with a pinch of salt until deeply caramelized, then stir in ginger-garlic paste.',
      'Add turmeric and oyster mushrooms; toss on high flame so moisture evaporates quickly.',
      'Finish with freshly crushed black pepper and roast 2 more minutes before serving with chapati or rice.'
    ]
  },
  {
    id: 'rec3',
    title: 'Creamy Garlic Herb Mushroom Pasta',
    category: 'Comfort & Pasta',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1608668383850-24957640e791?auto=format&fit=crop&q=80&w=800',
    description: 'Velvety penne coated in a nutty, umami-rich oyster mushroom cream sauce with parmesan.',
    productId: '1',
    ingredients: [
      '200g Fresh Grey Oyster Mushrooms',
      '200g penne or fettuccine pasta',
      '150ml fresh cream + ¼ cup reserved pasta water',
      '4 cloves garlic & 1 tsp dried oregano',
      '30g grated parmesan cheese'
    ],
    steps: [
      'Boil pasta in salted water until al dente, reserving ¼ cup of starchy cooking water.',
      'Brown oyster mushrooms in butter until deeply golden, then add garlic and oregano.',
      'Lower heat, pour in fresh cream and pasta water, and simmer for 3 minutes until glossy.',
      'Toss pasta with parmesan until evenly coated and serve immediately.'
    ]
  },
  {
    id: 'rec4',
    title: 'Smoky Umami Dried Mushroom Broth',
    category: 'Broths & Snacks',
    prepTime: '20 mins',
    cookTime: '20 mins',
    servings: 3,
    difficulty: 'Medium',
    image: 'https://plus.unsplash.com/premium_photo-1675279612260-a890731f24d2?auto=format&fit=crop&q=80&w=800',
    description: 'Deeply restorative immunity broth infused with rehydrated sun-dried oyster mushrooms, ginger, and star anise.',
    productId: '2',
    ingredients: [
      '40g Dried Oyster Mushrooms',
      '750ml warm water (for soaking & stock)',
      '1-inch fresh ginger, smashed',
      '2 cloves garlic, 1 star anise, 1 tbsp soy sauce',
      'Spring onions & sesame oil to finish'
    ],
    steps: [
      'Soak dried mushrooms in 750ml warm water for 20 minutes; strain and keep both mushrooms and soaking broth.',
      'Simmer the mushroom broth with ginger, garlic, and star anise for 15 minutes.',
      'Slice the rehydrated mushrooms, return them to the pot with soy sauce, and simmer 5 minutes.',
      'Ladle into bowls and finish with chopped spring onions and a few drops of toasted sesame oil.'
    ]
  },
  {
    id: 'rec5',
    title: 'Oyster Mushroom Masala Khichdi & Pickle',
    category: 'Indian Curries',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1574069811442-9908848148b8?auto=format&fit=crop&q=80&w=800',
    description: 'Comforting spiced moong-dal khichdi topped with sautéed mushrooms and a spoonful of Spicy Mushroom Pickle.',
    productId: '4',
    ingredients: [
      '1 cup rice + ½ cup yellow moong dal, washed',
      '150g Fresh Oyster Mushrooms, chopped',
      '1 tsp cumin seeds, ½ tsp turmeric, 1 tbsp ghee',
      '2 tbsp Shroomify Spicy Mushroom Pickle for serving'
    ],
    steps: [
      'Heat ghee in a pressure cooker, crackle cumin seeds, and sauté mushrooms with turmeric for 3 minutes.',
      'Add washed rice, dal, salt, and 3.5 cups water; pressure cook for 3 whistles.',
      'Fluff gently with extra ghee and serve piping hot with Spicy Mushroom Pickle on the side.'
    ]
  },
  {
    id: 'rec6',
    title: 'Post-Workout Cocoa Mushroom Protein Shake',
    category: 'Broths & Snacks',
    prepTime: '5 mins',
    cookTime: '0 mins',
    servings: 1,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1594916844976-59c771746243?auto=format&fit=crop&q=80&w=800',
    description: '20g plant-protein immunity smoothie blending oyster mushroom extract protein with banana, cocoa, and almond milk.',
    productId: '5',
    ingredients: [
      '1 scoop Shroomify Mushroom Protein Powder',
      '250ml chilled almond or oat milk',
      '1 ripe frozen banana',
      '1 tsp unsweetened cocoa & pinch of cinnamon'
    ],
    steps: [
      'Add chilled plant milk, frozen banana, cocoa, cinnamon, and Mushroom Protein Powder to a blender.',
      'Blend on high for 30–40 seconds until smooth and frothy.',
      'Pour into a tall glass and enjoy immediately after training.'
    ]
  },
  {
    id: 'rec7',
    title: 'Smoky Tandoori Pink Oyster Tikka',
    category: 'Indian Curries',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    description: 'Charred yogurt-spiced pink oyster clusters served with mint chutney and pickled onions.',
    productId: '6',
    ingredients: [
      '200g Fresh Pink Oyster Mushrooms, large clusters',
      '½ cup thick hung curd',
      '1 tsp Kashmiri red chilli, ½ tsp garam masala, ½ tsp ajwain',
      '1 tbsp mustard oil & 1 tsp ginger-garlic paste',
      'Lemon juice & chaat masala to finish'
    ],
    steps: [
      'Whisk hung curd, spices, ginger-garlic paste, salt, and mustard oil into a thick tikka marinade.',
      'Gently coat the pink oyster clusters and rest 10 minutes.',
      'Sear on a hot cast-iron tawa or air-fry at 200°C for 8–10 minutes until lightly charred.',
      'Sprinkle chaat masala and lemon juice; serve immediately with mint chutney.'
    ]
  },
  {
    id: 'rec8',
    title: 'Golden Oyster & Herb Butter Risotto',
    category: 'Comfort & Pasta',
    prepTime: '10 mins',
    cookTime: '22 mins',
    servings: 2,
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1504285519393-270f23d24227?auto=format&fit=crop&q=80&w=800',
    description: 'Creamy short-grain risotto crowned with nutty, pan-crisped golden oyster mushrooms.',
    productId: '7',
    ingredients: [
      '200g Golden Oyster Mushrooms',
      '1 cup arborio or ambemohar short-grain rice',
      '3 cups warm vegetable stock',
      '2 tbsp butter, 1 finely diced shallot, fresh thyme'
    ],
    steps: [
      'Pan-sear golden oysters in half the butter with thyme until crisp; set aside.',
      'Sauté shallot, toast rice 2 minutes, and ladle in warm stock gradually while stirring.',
      'When rice is creamy and al dente, fold in remaining butter and top with crisp golden oysters.'
    ]
  },
  {
    id: 'rec9',
    title: 'Crispy Indo-Chinese Mushroom Manchurian',
    category: 'Quick Stir-Fry',
    prepTime: '10 mins',
    cookTime: '12 mins',
    servings: 3,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
    description: 'Crunchy battered oyster bites tossed in a garlicky soy-chilli spring onion glaze.',
    productId: '1',
    ingredients: [
      '250g Fresh Grey Oyster Mushrooms, torn',
      '3 tbsp cornflour + 2 tbsp maida + ½ tsp black pepper',
      '1 tbsp finely chopped garlic, ginger & green chillies',
      '1.5 tbsp soy sauce, 1 tbsp chilli sauce & spring onion greens'
    ],
    steps: [
      'Coat mushrooms in a light batter of cornflour, maida, salt, and pepper; crisp in shallow oil or air fryer.',
      'Flash-fry garlic, ginger, and chillies in a wok for 30 seconds.',
      'Add sauces and a splash of water to glaze, then toss crisp mushrooms and spring onions to coat.'
    ]
  },
  {
    id: 'rec10',
    title: '5-Minute Crunchy Mushroom Chaat Bowl',
    category: 'Broths & Snacks',
    prepTime: '5 mins',
    cookTime: '0 mins',
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&q=80&w=800',
    description: 'Zero-cook evening snack tossing crunchy oyster mushroom chips with pomegranate, onion, and lemon.',
    productId: '8',
    ingredients: [
      '1 pack Shroomify Crispy Oyster Mushroom Chips',
      '¼ cup finely diced red onion & tomato',
      '2 tbsp pomegranate seeds & chopped coriander',
      '½ tsp chaat masala & fresh lime juice'
    ],
    steps: [
      'Empty Crispy Oyster Mushroom Chips into a mixing bowl right before serving.',
      'Toss gently with diced onion, tomato, pomegranate, coriander, chaat masala, and lime juice.',
      'Serve immediately while extra crunchy.'
    ]
  }
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'FRESH10',
    type: 'percent',
    value: 10,
    minTotal: 0,
    label: '10% off your entire order',
  },
  {
    code: 'GROW15',
    type: 'percent',
    value: 15,
    minTotal: 450,
    label: '15% off orders above ₹450',
  },
  {
    code: 'SHROOM50',
    type: 'flat',
    value: 50,
    minTotal: 300,
    label: 'Flat ₹50 off orders above ₹300',
  },
];
