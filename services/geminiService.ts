import { GoogleGenAI } from '@google/genai';

export interface AIResponse {
  text: string;
  source: 'gemini' | 'curated';
}

const CURATED_RECIPES: Record<string, string[]> = {
  Fresh: [
    `### Crispy Garlic Butter Oyster Mushrooms\n**Prep:** 5 mins • **Cook:** 10 mins\n\n- Tear **200g fresh oyster mushrooms** into bite-sized strips.\n- Heat **1 tbsp butter + 1 tsp oil** in a wide pan until sizzling.\n- Sear mushrooms undisturbed for 3 mins until golden-brown edges form.\n- Toss with **5 cloves minced garlic**, cracked black pepper, pinch of salt, and fresh coriander.`,
    `### South Indian Mushroom Pepper Fry\n**Prep:** 10 mins • **Cook:** 12 mins\n\n- Sauté **1 sliced onion**, curry leaves, and ginger-garlic paste in coconut oil.\n- Add **250g torn oyster mushrooms**, ½ tsp turmeric, and 1 tsp freshly crushed black pepper.\n- Roast on high flame for 6–7 mins until dry and aromatic. Serve hot with parotta or steamed rice.`,
  ],
  Dried: [
    `### Smoky Umami Mushroom Rasam / Broth\n**Prep:** 20 mins (soak) • **Cook:** 15 mins\n\n- Rehydrate **30g dried oyster mushrooms** in warm water for 20 mins; reserve the aromatic soaking liquid.\n- Simmer the broth with crushed tomatoes, cumin, black pepper, garlic, and tamarind.\n- Slice the rehydrated mushrooms, add to the pot, and finish with a mustard-curry leaf tadka.`,
  ],
  Kits: [
    `### Chef Tip for Your First Harvest\nOnce your DIY Grow Kit produces its first flush in 7–10 days:\n\n- Harvest clusters by twisting gently at the base before the cap edges flatten.\n- Pan-sear fresh clusters in **ghee and cumin** for a 5-minute protein-rich side dish.`,
  ],
  Pantry: [
    `### Spiced Mushroom Masala Bowl\n**Prep:** 5 mins\n\n- Pair your Shroomify pantry favorite with warm rotis, curd, or jeera rice.\n- Drizzle with melted ghee and toasted sesame seeds for a quick weeknight umami upgrade.`,
  ],
  Health: [
    `### Spiced Cocoa & Mushroom Protein Smoothie\n**Prep:** 3 mins\n\n- Blend **1 scoop Mushroom Protein Powder**, 1 frozen banana, 250ml almond or oat milk, 1 tsp unsweetened cocoa, and a pinch of cinnamon.\n- Enjoy chilled post-workout for 20g plant protein + immunity support.`,
  ],
};

function getValidApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!raw) return null;
  const trimmed = raw.trim();
  if (
    !trimmed ||
    trimmed === 'undefined' ||
    trimmed === 'PLACEHOLDER_API_KEY' ||
    trimmed === 'your_gemini_api_key_here'
  ) {
    return null;
  }
  return trimmed;
}

function buildCuratedRecipeFallback(
  productName: string,
  category: string,
  pantryItems?: string,
  variantIndex = 0
): string {
  const pool = CURATED_RECIPES[category] || CURATED_RECIPES.Fresh;
  const base = pool[variantIndex % pool.length];
  if (pantryItems && pantryItems.trim()) {
    return `### Custom Kitchen Pairing: ${productName}\nUsing your pantry items (**${pantryItems.trim()}**):\n\n- **Prep:** Tear or prep **${productName}** into even pieces.\n- **Base:** Sauté aromatics along with **${pantryItems.trim()}** in butter or oil over medium-high heat.\n- **Finish:** Fold in the mushrooms for 4–5 minutes so they absorb flavors without turning soggy, season with salt, pepper, and lemon juice.\n\n---\n${base}`;
  }
  return base;
}

function buildCuratedGrowReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('fuzz') || q.includes('white') || q.includes('mold')) {
    return `**White fuzzy growth is usually healthy oyster mycelium!**\n\n- **Healthy mycelium:** Cottony bright-white threads smelling pleasantly earthy.\n- **Watch out for:** Bright green, black, or sour-smelling patches (which indicate mold—isolate the block if seen).\n- Keep misting lightly 3× daily and ensure gentle room airflow.`;
  }
  if (q.includes('dry') || q.includes('yellow') || q.includes('crack')) {
    return `**Dry or yellowing cap edges point to low humidity or direct airflow:**\n\n- Move the kit away from ceiling fans, AC vents, or harsh sunlight.\n- Increase misting to **4× daily** around the cut area and drape the humidity tent loosely over the block.`;
  }
  if (q.includes('flush') || q.includes('second') || q.includes('again')) {
    return `**Starting Flush 2 is easy:**\n\n1. After harvesting Flush 1, **rest the block for 5 days** without misting.\n2. Seal the old X-cut with tape.\n3. Cut a fresh 2-inch X on the opposite side of the bag and resume misting 3× daily.`;
  }
  if (q.includes('stem') || q.includes('long') || q.includes('small cap')) {
    return `**Long stems with small caps mean your mushrooms want more fresh air & indirect light:**\n\n- Move the block out of enclosed cabinets onto a shaded kitchen counter or balcony.\n- Ensure gentle ambient air circulation and bright indirect daylight.`;
  }
  return `**General Grow Kit Care (Days 1–14):**\n\n- **Temperature:** Keep between **20°C and 26°C** in indirect light.\n- **Misting:** Mist 3–4 fine sprays over the X-cut daily.\n- **Harvest:** Twist-pull the cluster once caps reach 2–3 inches wide and edges just start to flatten.`;
}

export async function generateMushroomRecipe(
  productName: string,
  category: string,
  pantryItems?: string,
  variantIndex = 0
): Promise<AIResponse> {
  const apiKey = getValidApiKey();
  if (!apiKey) {
    return {
      text: buildCuratedRecipeFallback(productName, category, pantryItems, variantIndex),
      source: 'curated',
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const pantryClause =
      pantryItems && pantryItems.trim()
        ? `Incorporate these ingredients the user already has at home: ${pantryItems.trim()}.`
        : 'Use common Indian kitchen pantry staples.';

    const prompt = `You are Chef Anjali at Shroomify India (Pune). Create one concise, appetizing Indian or fusion recipe featuring "${productName}" (category: ${category}). ${pantryClause} Format cleanly in Markdown with a title (###), prep/cook time line, bulleted Ingredients, and numbered Steps (under 180 words).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) {
      throw new Error('Empty response from Gemini');
    }
    return { text, source: 'gemini' };
  } catch {
    return {
      text: buildCuratedRecipeFallback(productName, category, pantryItems, variantIndex),
      source: 'curated',
    };
  }
}

export async function askGrowCoach(question: string): Promise<AIResponse> {
  const apiKey = getValidApiKey();
  if (!apiKey) {
    return {
      text: buildCuratedGrowReply(question),
      source: 'curated',
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are an expert Oyster Mushroom cultivation coach at Shroomify India (Pune). Answer this home DIY grow-kit question concisely in Markdown bullet points (under 140 words), tailored for Indian home climates: "${question}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) {
      throw new Error('Empty response from Gemini');
    }
    return { text, source: 'gemini' };
  } catch {
    return {
      text: buildCuratedGrowReply(question),
      source: 'curated',
    };
  }
}
