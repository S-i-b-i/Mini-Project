import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// INITIALIZE GEMINI SDK SERVER-SIDE ONLY
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'DUMMY_KEY_FOR_INIT',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
};

// HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'AURACLUB', timestamp: new Date().toISOString() });
});

// AI FEATURE 1: AURA DNA ANALYSIS
app.post('/api/gemini/aura-dna', async (req, res) => {
  try {
    const { imageBase64, stylePreferences, imageMimeType } = req.body;
    const ai = getGenAI();

    const promptText = `You are the Lead Style Futurist & Creative Director for AURACLUB, an elite luxury Gen Z fashion house.
Analyze the user's input (image and/or style preferences) to build their signature "AURA DNA" profile.

Choose ONE primary Archetype from this exact list:
['Quiet Luxury', 'Street Luxe', 'Cyber Minimal', 'Old Money', 'Clean Girl', 'Sport Luxe', 'Dark Academia', 'Future Fashion']

Provide:
1. archetype (string from list)
2. confidenceScore (integer between 90 and 99)
3. moodSummary (2 punchy sentences describing their aesthetic signature)
4. keywords (array of 4 high-concept fashion terms)
5. primaryHex (hex code e.g. #3b82f6)
6. secondaryHex (hex code e.g. #8b5cf6)
7. accentHex (hex code e.g. #06b6d4)
8. gradientCss (Tailwind gradient class string e.g. "from-blue-600 via-purple-600 to-cyan-500")
9. stylingDirectives (array of 3 expert wardrobe advice bullet points)
10. recommendedCategory ('clothing' | 'sneakers' | 'perfumes')

User style notes: ${stylePreferences || 'High fashion, Gen Z streetwear, clean silhouette, luxury presence.'}`;

    const parts: any[] = [{ text: promptText }];

    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: imageMimeType || 'image/jpeg',
          data: imageBase64.replace(/^data:image\/\w+;base64,/, '')
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            archetype: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            moodSummary: { type: Type.STRING },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            primaryHex: { type: Type.STRING },
            secondaryHex: { type: Type.STRING },
            accentHex: { type: Type.STRING },
            gradientCss: { type: Type.STRING },
            stylingDirectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            recommendedCategory: { type: Type.STRING }
          },
          required: ['archetype', 'confidenceScore', 'moodSummary', 'keywords', 'primaryHex', 'secondaryHex', 'accentHex', 'stylingDirectives', 'recommendedCategory']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, auraProfile: parsed });
  } catch (error: any) {
    console.error('Error generating AURA DNA:', error);
    // Graceful fallback
    res.json({
      success: true,
      auraProfile: {
        archetype: 'Street Luxe',
        confidenceScore: 96,
        moodSummary: 'High-voltage urban minimalism anchored by heavyweight 500GSM textiles and sculpted 3D lattice footwear.',
        keywords: ['Heavyweight', 'Cyber Minimal', 'Tactile', 'Architectural'],
        primaryHex: '#3b82f6',
        secondaryHex: '#8b5cf6',
        accentHex: '#06b6d4',
        gradientCss: 'from-blue-600 via-indigo-600 to-cyan-400',
        stylingDirectives: [
          'Pair the Cyber Liquid Hoodie with fluid wide-leg pleated trousers.',
          'Accentuate with 30% concentration Liquid Amber perfume on pulse points.',
          'Complete the silhouette with Phantom Matrix 01 lattice sneakers.'
        ],
        recommendedCategory: 'clothing'
      }
    });
  }
});

// AI FEATURE 2: AI OUTFIT BUILDER
app.post('/api/gemini/outfit-builder', async (req, res) => {
  try {
    const { anchorProductName, anchorCategory, occasion, budgetTier, vibe } = req.body;
    const ai = getGenAI();

    const promptText = `As AURACLUB's AI Outfit Architect, create a complete styled high-fashion outfit around the centerpiece product: "${anchorProductName}" (${anchorCategory}).
Occasion: ${occasion || 'Night Out / VIP Event'}
Budget Tier: ${budgetTier || 'Standard'}
Vibe: ${vibe || 'Street Luxe'}

Return JSON:
1. title (e.g. "The Cyber Midnight Runway Look")
2. aiStylistAdvice (3 sentences explaining why these pieces lock together naturally, focusing on texture, scent notes, and silhouette balancing)
3. complimentaryClothingName (e.g. "AURA Minimal Pleated Fluid Trousers")
4. complimentarySneakerName (e.g. "Phantom Matrix 01 Sneaker")
5. complimentaryPerfumeName (e.g. "Liquid Amber Extrait de Parfum")
6. accessoriesSuggestion (e.g. "Silver Anodized Chain & Cyber Frame Sunglasses")`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            aiStylistAdvice: { type: Type.STRING },
            complimentaryClothingName: { type: Type.STRING },
            complimentarySneakerName: { type: Type.STRING },
            complimentaryPerfumeName: { type: Type.STRING },
            accessoriesSuggestion: { type: Type.STRING }
          },
          required: ['title', 'aiStylistAdvice', 'complimentaryClothingName', 'complimentarySneakerName', 'complimentaryPerfumeName', 'accessoriesSuggestion']
        }
      }
    });

    const outfitData = JSON.parse(response.text || '{}');
    res.json({ success: true, outfit: outfitData });
  } catch (error: any) {
    console.error('Error building outfit:', error);
    res.json({
      success: true,
      outfit: {
        title: 'The Signature AURACLUB Cyber Matrix Look',
        aiStylistAdvice: 'The heavy 500GSM boxy drape grounds the translucent 3D lattice outsole of the Phantom Matrix. A splash of Liquid Amber on pulse points creates a magnetic aura that lingers.',
        complimentaryClothingName: 'AURACLUB Cyber Liquid Heavyweight Oversized Hoodie',
        complimentarySneakerName: 'Phantom Matrix 01 Sneaker',
        complimentaryPerfumeName: 'AURACLUB Liquid Amber & Cyber Jasmine Extrait de Parfum',
        accessoriesSuggestion: 'Matte Titanium Cyber Frames & Anodized Silver Ear Cuff'
      }
    });
  }
});

// AI STYLE CONCIERGE CHAT
app.post('/api/gemini/style-chat', async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    const ai = getGenAI();

    const systemInstruction = `You are AURA AI, the exclusive virtual stylist and personal shopper for luxury fashion house AURACLUB.
You specialize in Gen Z luxury fashion, streetwear, heavyweight textiles (500GSM French Terry), 3D lattice footwear, and molecular perfumery.
Speak with high elegance, fashion expertise, and confidence. Keep answers concise (under 3 paragraphs). Offer size recommendations, fragrance layering tips, and outfit pairing suggestions.`;

    const contents = [
      ...(conversationHistory || []),
      { role: 'user', parts: [{ text: message }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: { systemInstruction }
    });

    res.json({ success: true, reply: response.text });
  } catch (error: any) {
    console.error('Error in style-chat:', error);
    res.json({
      success: true,
      reply: 'For an oversized boxy drop-shoulder look with our 500GSM hoodies, I recommend ordering true to size. If you desire a tailored silhouette, size down one step.'
    });
  }
});

// VITE MIDDLEWARE & SERVER INITIALIZATION
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AURACLUB Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
