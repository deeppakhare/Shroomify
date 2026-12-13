import { Product, SubscriptionPlan, BlogPost, Recipe } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Grey Oyster Mushrooms',
    price: 180,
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
        date: '2023-10-15'
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: 'Priya S.',
        rating: 4,
        comment: 'Delivery was on time. The recipe AI helped me make a great curry!',
        date: '2023-10-20'
      }
    ]
  },
  {
    id: '2',
    name: 'Dried Oyster Mushrooms (100g)',
    price: 250,
    category: 'Dried',
    image: 'https://plus.unsplash.com/premium_photo-1675279612260-a890731f24d2?auto=format&fit=crop&q=80&w=800',
    description: 'Sun-dried premium mushrooms with intense umami flavor. Rehydrate for 20 mins before use.',
    nutrition: 'Concentrated nutrients, long shelf life.',
    stock: 200,
    shelfLife: '12 Months',
    storage: 'Airtight container, cool dry place',
    rating: 4.6,
    reviews: 89,
    reviewsList: []
  },
  {
    id: '3',
    name: 'DIY Mushroom Grow Kit',
    price: 499,
    category: 'Kits',
    image: 'https://images.unsplash.com/photo-1629206670838-89bd2416b9b1?auto=format&fit=crop&q=80&w=800',
    description: 'Grow your own delicious mushrooms at home! Includes substrate block and spray bottle.',
    nutrition: 'Educational and edible!',
    stock: 30,
    shelfLife: 'Use within 2 weeks',
    storage: 'Keep away from direct sunlight',
    rating: 4.9,
    reviews: 210,
    reviewsList: []
  },
  {
    id: '4',
    name: 'Spicy Mushroom Pickle',
    price: 320,
    category: 'Pantry',
    image: 'https://images.unsplash.com/photo-1574069811442-9908848148b8?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional Indian style pickle made with oyster mushrooms and aromatic spices.',
    nutrition: 'Probiotic goodness.',
    stock: 15,
    shelfLife: '6 Months',
    storage: 'Refrigerate after opening',
    rating: 4.5,
    reviews: 56,
    reviewsList: []
  },
  {
    id: '5',
    name: 'Mushroom Protein Powder',
    price: 850,
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1594916844976-59c771746243?auto=format&fit=crop&q=80&w=800',
    description: 'Vegan protein supplement fortified with oyster mushroom extract for immunity.',
    nutrition: '20g Protein per serving.',
    stock: 100,
    shelfLife: '18 Months',
    storage: 'Cool dry place',
    rating: 4.7,
    reviews: 42,
    reviewsList: []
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
  }
];
