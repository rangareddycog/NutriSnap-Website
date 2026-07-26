import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI
  const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({ apiKey });
  };

  // API endpoint for AI Food Analysis
  app.post("/api/ai/analyze-food", async (req, res) => {
    try {
      const { foodQuery, imageBase64 } = req.body;
      const ai = getAI();

      const prompt = `You are NutriSnap AI, a precision sports nutritionist and dietitian.
Analyze the following food item or meal description: "${foodQuery || "Analyzed from image"}".
Return ONLY a JSON object (no markdown surrounding, no backticks) with the following exact keys:
{
  "name": "string (descriptive short food name)",
  "calories": number (estimated total calories),
  "protein": number (grams of protein),
  "carbs": number (grams of carbohydrates),
  "fat": number (grams of healthy fats),
  "servingSize": "string (e.g., 200g, 1 bowl, 1 slice)",
  "healthScore": number (1-100 rating),
  "summary": "string (2-3 concise sentences on nutritional benefits for fitness/fat-loss)",
  "macroTip": "string (1 actionable tip for workout timing or fitness goal alignment)"
}`;

      let response;
      if (imageBase64) {
        // Strip data header if present
        const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: "image/jpeg",
                    data: cleanBase64,
                  },
                },
              ],
            },
          ],
        });
      } else {
        response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });
      }

      const rawText = response.text || "";
      const cleanJsonStr = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleanJsonStr);
      res.json({ success: true, data: parsed });
    } catch (err: any) {
      console.error("Error in /api/ai/analyze-food:", err);
      res.status(500).json({
        success: false,
        error: err.message || "Failed to analyze food with Gemini AI.",
      });
    }
  });

  // API endpoint for AI Fitness & Nutrition Advice
  app.post("/api/ai/fitness-advice", async (req, res) => {
    try {
      const { userProfile, query } = req.body;
      const ai = getAI();

      const prompt = `You are NutriSnap's Lead Performance Coach & Exercise Physiologist.
User Context:
- Age: ${userProfile?.age || 28}
- Weight: ${userProfile?.weightKg || 75} kg
- Height: ${userProfile?.heightCm || 178} cm
- Gender: ${userProfile?.gender || "male"}
- Goal: ${userProfile?.goal || "fat_loss"}
- TDEE: ${userProfile?.tdee || 2400} kcal/day
- Target Daily Calories: ${userProfile?.targetCalories || 1900} kcal/day

User Question/Need: "${query || "Give me high-impact advice for fat loss and muscle retention."}"

Provide concise, high-performance, science-backed guidance with actionable MET-based exercise tips and meal timing advice. Keep response under 250 words with clear bullet points.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ success: true, advice: response.text });
    } catch (err: any) {
      console.error("Error in /api/ai/fitness-advice:", err);
      res.status(500).json({
        success: false,
        error: err.message || "Failed to generate fitness advice.",
      });
    }
  });

  // Healthcheck API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "NutriSnap" });
  });

  // Vite middleware for dev / static in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[NutriSnap] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
