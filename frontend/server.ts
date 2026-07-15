import express from "express";
import path from "path";
import dns from "dns";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Ensure dns resolution works nicely in this sandboxed context
dns.setDefaultResultOrder("ipv4first");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));

  interface SystemUser {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar: string;
    campaignsCount: number;
    status: "Active" | "Inactive";
  }

  let systemUsers: SystemUser[] = [
    {
      id: "u-1",
      name: "Courtney Vance",
      email: "courtney.vance@relayhq.com",
      role: "Operations Lead",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      campaignsCount: 3,
      status: "Active"
    },
    {
      id: "u-2",
      name: "Sarah Jenkins",
      email: "sarah.jenkins@relayhq.com",
      role: "V.P. Media Strategy",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      campaignsCount: 2,
      status: "Active"
    },
    {
      id: "u-3",
      name: "Marcus Chen",
      email: "marcus.chen@relayhq.com",
      role: "PR Outreach Specialist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      campaignsCount: 2,
      status: "Active"
    },
    {
      id: "u-4",
      name: "Elena Rostova",
      email: "elena.rostova@relayhq.com",
      role: "Content Director",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      campaignsCount: 2,
      status: "Active"
    },
    {
      id: "u-5",
      name: "Dave Miller",
      email: "dave.miller@relayhq.com",
      role: "Environmental Writer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      campaignsCount: 1,
      status: "Active"
    },
    {
      id: "u-6",
      name: "Jennifer Vance",
      email: "jennifer@aetherlabs.com",
      role: "Aether Tech Labs CEO (Client)",
      avatar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150",
      campaignsCount: 1,
      status: "Active"
    }
  ];

  // User list API CRUD
  app.get("/api/users", (req, res) => {
    res.json(systemUsers);
  });

  app.post("/api/users", (req, res) => {
    const newUser = {
      ...req.body,
      id: `u-${Date.now()}`
    };
    systemUsers.unshift(newUser);
    res.status(201).json(newUser);
  });

  app.put("/api/users/:id", (req, res) => {
    const { id } = req.params;
    const index = systemUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      systemUsers[index] = { ...systemUsers[index], ...req.body };
      res.json(systemUsers[index]);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  });

  app.delete("/api/users/:id", (req, res) => {
    const { id } = req.params;
    systemUsers = systemUsers.filter(u => u.id !== id);
    res.json({ success: true });
  });

  // Server-side AI route using @google/genai
  app.post("/api/assistant", async (req, res) => {
    try {
      const { prompt, context, tool } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          text: `**[System Warning: No GEMINI_API_KEY detected]**
I am operating in standby mode. Please configure your \`GEMINI_API_KEY\` in your environment or Settings panel.

Here is a simulated response for your request:
"Based on the campaign goals for *${context?.campaignName || "RelayHQ Product Launch"}*, we suggest prioritizing the Press Kit curation and scheduling a high-level briefing with tech reporters. Key risks identified: potential overlap with major conference cycles. Focus on tailored local stories to drive 30% higher engagement."`
        });
      }

      // Initialize the SDK client inside the handler to prevent boot failures if key is invalid
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Prepare system instructions based on helper modes
      let systemInstruction = "You are RelayHQ AI, an expert PR Operations and Campaign Assistant. Be concise, highly professional, structured, and insightful.";
      if (tool === "draft") {
        systemInstruction += " You specialize in drafting compelling, high-quality press releases, media pitches, and social copy. Use clean AP style.";
      } else if (tool === "risk") {
        systemInstruction += " You specialize in early risk prediction, campaign bottleneck diagnosis, and strategic workflow advice.";
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Context details: ${JSON.stringify(context || {})} \n\nUser Request/Prompt: ${prompt}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "An error occurred while generating the response." });
    }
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RelayHQ Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start RelayHQ server:", err);
});
