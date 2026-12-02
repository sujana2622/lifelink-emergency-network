import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Check your .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(express.json({ limit: "1mb" }));

// Serve the existing LifeLink website
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "emergrncy.html"));
});

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "LifeLink backend is running",
  });
});

// Gemini AI connection test
app.get("/api/ai-test", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Reply with exactly: LifeLink AI connection successful.",
    });

    res.json({
      status: "success",
      message: response.text,
    });
  } catch (error) {
    console.error("Gemini API error:", error.message);

    res.status(500).json({
      status: "error",
      message: "Gemini connection failed. Check server logs.",
    });
  }
});

// AI Donor Recommendation Endpoint
app.post("/api/recommend-donors", async (req, res) => {
  try {
    const { patient, candidates } = req.body;

    if (!patient || !patient.blood || !Array.isArray(candidates)) {
      return res.status(400).json({
        status: "error",
        message: "Patient blood group and candidate list are required.",
      });
    }

    if (candidates.length === 0) {
      return res.json({
        status: "success",
        recommendation:
          "No potential candidates were provided for recommendation.",
      });
    }

    const prompt = `
You are the AI assistance component of LifeLink, an emergency donor coordination platform.

The application's predefined rules have already filtered these potential blood donor candidates.

Patient blood group: ${patient.blood}
Patient location: ${patient.location || "Not provided"}

Potential candidates:
${JSON.stringify(candidates, null, 2)}

Your task:
1. Rank the provided candidates using only their stated location and availability.
2. Explain briefly why each candidate is listed.
3. Mention missing location or availability information when relevant.
4. Do not add candidates or invent information.
5. Do not determine or confirm medical compatibility.
6. Clearly state that a hospital blood bank and qualified medical professionals must verify compatibility and suitability before any transfusion.

Return a short, clear recommendation suitable for the LifeLink website.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    res.json({
      status: "success",
      recommendation: response.text,
    });
  } catch (error) {
    console.error("AI donor recommendation error:", error.message);

    res.status(500).json({
      status: "error",
      message: "Unable to generate AI recommendations right now.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`LifeLink server running at http://localhost:${PORT}`);
});
