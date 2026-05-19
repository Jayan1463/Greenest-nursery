import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import appConfig from "./app-config.json";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini API Setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "GreenNest Nursery API is running" });
});

// Admin Seeding Placeholder
app.post("/api/admin/seed", async (req, res) => {
  try {
    res.json({ message: "Seed endpoint ready" });
  } catch (error) {
    res.status(500).json({ error: "Seed failed" });
  }
});

// Notification Simulation
app.post("/api/notify", async (req, res) => {
  const { orderId, email, phone, total, customerName } = req.body;
  
  console.log(`[SIMULATION] Sending Email to ${email}...`);
  console.log(`Subject: Your GreenNest Order #${orderId} confirmed!`);
  console.log(`Body: Hello ${customerName}, your plants are being prepared. Total: $${total}`);
  
  console.log(`[SIMULATION] Sending SMS to ${phone}...`);
  console.log(`Message: GreenNest: Order #${orderId} received! We'll text you when it's out for delivery.`);

  // Artificial delay to simulate real network request
  await new Promise(r => setTimeout(r, 1000));
  
  res.json({ 
    success: true, 
    message: "Notifications dispatched to cloud providers (simulated)",
    delivery: { email: "sent", sms: "sent" }
  });
});

// AI Plant Disease Detection
app.post("/api/ai/detect-disease", async (req, res) => {
  try {
    const { image } = req.body; // base64 image
    if (!image) return res.status(400).json({ error: "Image is required" });

    const prompt = "Analyze this plant image and detect any diseases. Provide the disease name, symptoms, and care instructions in a structured markdown format.";
    
    const imagePart = {
      inlineData: {
        data: image.split(",")[1] || image,
        mimeType: "image/jpeg",
      },
    };
    
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || appConfig.ai.model,
      contents: { parts: [{ text: prompt }, imagePart] },
    });

    res.json({ analysis: response.text });
  } catch (error) {
    console.error("AI Analysis Error:", error);
    res.status(500).json({ error: "Failed to analyze plant" });
  }
});

// Vite Middleware Setup
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Configured app domain: ${process.env.APP_URL || process.env.VITE_APP_DOMAIN || appConfig.app.domain}`);
  });
}

setupVite();
