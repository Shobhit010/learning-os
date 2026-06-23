import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Essential express configurations
app.use(express.json({ limit: "5mb" }));

// Initialize the standard Gemini client
const apiKey = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

/**
 * API: Fetch smart learning insights and advice using Gemini API
 */
app.post("/api/gemini/insights", async (req, res) => {
  try {
    if (!ai) {
      return res.status(403).json({
        error: "GEMINI_API_KEY not configured. Please set the key in Settings > Secrets.",
      });
    }

    const { skills, courses, books, projects, goals, currentStreak } = req.body;

    // Summarize the payload state into a clear compact profile
    const profileSummary = `
Active Skills: ${JSON.stringify(skills?.map((s: any) => ({ name: s.name, level: s.level, hours: s.totalHours })))}
Active Courses: ${JSON.stringify(courses?.map((c: any) => ({ title: c.title, progress: c.progress, status: c.status })))}
Books Stack: ${JSON.stringify(books?.map((b: any) => ({ title: b.title, progress: b.progress, status: b.status })))}
Current Projects: ${JSON.stringify(projects?.map((p: any) => ({ title: p.title, status: p.status, stack: p.techStack })))}
Goals Set: ${JSON.stringify(goals?.map((g: any) => ({ title: g.title, target: g.targetValue, current: g.currentValue, unit: g.unit })))}
Learning Streak: ${currentStreak || 0} days
    `;

    const prompt = `You are the Learning OS AI Coach, a world-class cognitive architect and learning experience designer. Analyze the user's active learning states and habits to generate a beautifully structured set of premium recommendations.

User Snapshot:
${profileSummary}

Provide a clean JSON response that aligns precisely with this TypeScript structure:
{
  "summary": "1-2 sentence motivating executive summary statement.",
  "achievementsQuote": "A personalized motivational quote referencing their metrics or streak.",
  "insights": [
    {
      "title": "Short catchy insight name",
      "metric": "e.g., '+30% Retention' or 'Goal Progress'",
      "description": "Explanatory analytical text stating how to optimize their style",
      "type": "retention" | "focus" | "pace" | "action"
    }
  ],
  "recommendations": [
    {
      "title": "e.g., Learn TypeScript Advanced Patterns",
      "medium": "Course" | "Book" | "Project" | "Skill",
      "reason": "Clear explanation of why this specific item is the logical next step based on dependencies.",
      "difficulty": "Beginner" | "Intermediate" | "Advanced"
    }
  ]
}

Response MUST be pure JSON matching the schema, with no markdown code fences other than standard JSON text, and do not enclose in \`\`\`json. Keep descriptions highly descriptive, human, and professional (avoid robotic generic lists).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const responseText = response.text || "";
    const responseJson = JSON.parse(responseText.trim());
    return res.json(responseJson);

  } catch (error: any) {
    console.error("Gemini insights generation error:", error);
    return res.status(500).json({
      error: "Failed to generate learning insights: " + (error?.message || error),
    });
  }
});

/**
 * API: Chat session with the AI Learning Coach
 */
app.post("/api/gemini/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(403).json({
        error: "GEMINI_API_KEY not configured. Please set the key in Settings > Secrets.",
      });
    }

    const { messages, context } = req.body;
    
    // Format messages for standard chat
    const formattedHistory = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const systemInstruction = `You are the official Learning OS Academic Coach & Executive Advisor.
The user is maintaining a strict curriculum across: ${context ? JSON.stringify(context) : "various domains"}.
Your goal is to answer learning questions, design curriculum, suggest smart side projects, and maintain high standards of intellectual depth.
Keep answers structured and highly readable. You may write Markdown, bullet points, and code fragments if requested.
Be encouraging, brilliant, and crisp. Provide real engineering advice (no generic handwaving).`;

    // Start chat with user history
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
      },
    });

    // Feed prior conversations except the very last message in the body
    const lastMsg = formattedHistory[formattedHistory.length - 1];
    
    // We can query Gemini directly or send chat message
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...formattedHistory
      ],
      config: {
        systemInstruction,
      }
    });

    const botMessage = response.text || "I was unable to process that response. Can you try again?";
    return res.json({ response: botMessage });

  } catch (error: any) {
    console.error("Gemini coach chat error:", error);
    return res.status(500).json({
      error: "Failed to speak with advisor: " + (error?.message || error),
    });
  }
});

// Serve frontend assets in dual development/production modes
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting development mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    app.use(vite.middlewares);
  } else {
    console.log("Starting production mode (serving built files)...");
    const distPath = path.join(process.cwd(), "dist");
    
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Learning OS is running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
