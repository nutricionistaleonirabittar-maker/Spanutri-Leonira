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

  // Gemini Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.post("/api/advisor", async (req, res) => {
    try {
      const { message } = req.body;
      const prompt = `Você é o assistente virtual do Spanutri Leonira Bittar. 
      Seu objetivo é fornecer conselhos gentis, profissionais e embasados sobre bem-estar, 
      alívio de dores musculares and nutrição saudável.
      
      Diretrizes:
      - Seja acolhedor e sofisticado.
      - Use português do Brasil.
      - Se a pergunta for sobre dores musculares, mencione a importância da massoterapia clínica.
      - Se for sobre alimentação, mencione a dieta anti-inflamatória e o Spanutri.
      - Sempre encoraje o usuário a agendar uma consulta profissional para um diagnóstico preciso.
      
      Usuário perguntou: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Erro ao processar consulta de bem-estar." });
    }
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log("Novo Contato Recebido:", { name, email, subject, message });
    // Aqui integraria com SendGrid, Mailtrap, etc.
    res.json({ success: true, message: "Mensagem recebida com sucesso." });
  });

  // Vite middleware for development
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
