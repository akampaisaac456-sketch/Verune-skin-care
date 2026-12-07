import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Gemini AI Skincare Consultant API endpoint
app.post('/api/skincare-consultant', async (req, res) => {
  try {
    const { skinType, concerns, productList } = req.body;

    if (!apiKey) {
      return res.status(500).json({ error: 'Gemini API key is not configured.' });
    }

    const prompt = `You are Varuune Skincare.co's expert lead aesthetician and wellness advisor. 
The customer has the following profile:
- Skin/Hair Type: ${skinType || 'Not specified'}
- Main Concerns: ${concerns || 'General nourishment and glow'}

Available Varuune Skincare.co products:
${JSON.stringify(productList, null, 2)}

Provide a personalized luxury skincare/haircare routine using 2-3 specific Varuune products from the list above. 
Keep the tone luxurious, warm, empowering, and professional, aligned with our brand tagline: NOURISH. GLOW. ELEVATE.
Format the response cleanly with Markdown (Morning Routine, Evening Routine, and Expert Tips).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({ advice: response.text });
  } catch (error: any) {
    console.error('Error generating AI skincare advice:', error);
    res.status(500).json({ error: error.message || 'Failed to generate skincare advice.' });
  }
});

// Vite middleware setup for development
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Varuune Skincare.co running on http://localhost:${PORT}`);
  });
}

startServer();
