import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Enable JSON body parsing with reasonable size limits for image uploads
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Lazy initialize the Gemini API client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set. Please add it via Settings > Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API endpoint for AI Scan functionality
app.post('/api/ai-scan', async (req, res) => {
  try {
    const { mode, textInput, imageBase64, mimeType, currentProducts } = req.body;

    const ai = getGeminiClient();
    const model = 'gemini-3.6-flash';

    let prompt = '';
    const systemInstruction = `You are the lead AI Style Director and Brand Connexion Concierge at ATELIER Maison (Maison de Haute Mode). 
Your task is to scan the user's uploaded visual style or style brief, and provide a bespoke, highly personalized styling analysis that connects them deeply with the brand.
Deliver a structured JSON response containing:
1. "analysis": A paragraph describing the user's scanned vibe, physical archetype, or fashion profile.
2. "styleVibe": A short luxurious title for their aesthetic (e.g., "Classic Mayfair Minimalism", "Contemporary Brutalist Streetwear").
3. "recommendations": An array of objects. Each recommendation should include:
   - "title": Name of the recommended ATELIER category or product style (e.g., "Cashmere Double-Breasted Trenchcoat", "Vibram Court Sneakers").
   - "justification": Why this aligns perfectly with their scanned look/needs.
   - "tips": 1-2 luxury styling tips for wearing it.
4. "connectivityMessage": A warm, high-end message inviting them to connect with our actual retail artisans (e.g. visiting our Mayfair boutique, scheduling a virtual fitting with a personal shopper, or bespoke tailoring) with standard simulated contact details.

Use sophisticated, elegant language. Do not use generic AI buzzwords. Respond strictly in valid JSON format.`;

    if (mode === 'visual') {
      if (!imageBase64) {
        return res.status(400).json({ error: 'Please upload an image to scan.' });
      }

      prompt = `Here is a scanned style profile or item of clothing/avatar uploaded by the user. 
Analyze this visual representation. The user also notes: "${textInput || 'Curate my bespoke luxury style.'}".
Compare this style with ATELIER's core offerings (Clothing, Sneakers, Perfumes, Accessories) and curate a customized outfit recommendation.`;

      const imagePart = {
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: imageBase64,
        },
      };

      const textPart = { text: prompt };

      const response = await ai.models.generateContent({
        model,
        contents: { parts: [imagePart, textPart] },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const responseText = response.text || '{}';
      return res.json(JSON.parse(responseText));
    } else {
      // Diagnostic scan
      prompt = `Below is a style diagnostic brief containing the user's preferences:
${JSON.stringify(textInput || {})}
Perform a virtual style diagnostic scan. Select items from our key product areas (Clothing, Sneakers, Perfumes, Accessories) that would match this profile and elevate their look. Ensure highly tailored justification and couture advice.`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const responseText = response.text || '{}';
      return res.json(JSON.parse(responseText));
    }
  } catch (error: any) {
    console.error('AI Scan Error:', error);
    res.status(500).json({
      error: error.message || 'An error occurred during your ATELIER Style Scan.',
    });
  }
});

// Setup Vite Dev Server / Static Asset Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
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
    console.log(`ATELIER full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
