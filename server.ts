import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe lazy initializer for Gemini API
  let ai: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is not defined in environment variables. Running chatbot in offline fallback mode.");
        return null;
      }
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API Route for the AI Chatbot helper
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const client = getGeminiClient();

      if (!client) {
        // Fallback response when API key is not configured yet
        return res.json({
          text: "Hello! I am your Aqenix AI Assistant. I am running in offline help mode.\n\nHere are some quick guides for you:\n• Prepare your Aadhaar and PAN card for seamless KYC.\n• Ensure you allow Camera permission to scan KYC document scans and face verification.\n• All data processed is fully encrypted and stored securely.\n\nHow else can I assist you with your loan application today?"
        });
      }

      // System instruction for the loan onboarding guide
      const systemInstruction = `You are the Premium AI Lending Assistant for Aqenix, a secure, elite digital lending platform.
Your goal is to guide users through the digital onboarding, document submission, consent, and KYC process.
Be professional, warm, transparent, and security-minded.

Key facts about the onboarding:
1. Information we collect:
   - Personal Info: Full Name, Mobile, Email, DOB, Address (for identity verification and account creation)
   - Device verification: Device ID, SIM verification, Security status (for fraud prevention)
   - Aadhaar & Identity: Aadhaar Number, PAN Card, Selfie, Face Verification (for instant KYC and regulatory compliance)
   - Permissions: Camera (document scans, OCR, video KYC), Microphone (audio during video KYC), Photo Gallery (user-selected document upload)
   - Google Sign-In: Secure, fast signup
   - Notifications & Communications: WhatsApp, SMS, Email for transaction alerts, EMI reminders, status updates
2. Politically Exposed Person (PEP): A PEP is an individual who holds or held a prominent public function (head of state, minister, senior official, etc.). PEPs are subject to enhanced KYC checks.
3. Security & Privacy: We use industry-standard encryption (AES-256) in transit and storage, complying with privacy laws. Your data is strictly secure and never sold.
4. FAQs & Support: Instant digital loans are approved in minutes; interest rates range from 8.9% to 24.9% APR depending on profile; repayment tenure is 3 to 36 months; no hidden charges.

Respond concisely (under 120 words) to help the onboarding user in their current task. Use bullet points where appropriate. Keep formatting clean.`;

      // Build chat-like structure or single prompt with context
      let promptWithHistory = "Here is the conversation history:\n";
      if (history && Array.isArray(history)) {
        history.forEach((turn: any) => {
          const roleName = turn.role === "user" ? "User" : "Assistant";
          promptWithHistory += `${roleName}: ${turn.content}\n`;
        });
      }
      promptWithHistory += `User: ${message}\nAssistant:`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptWithHistory,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Something went wrong while communicating with the AI. Please try again." });
    }
  });

  // Serve static assets in production, use Vite middleware in dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express Server running on port ${PORT}`);
  });
}

startServer();
