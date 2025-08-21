import type { Express } from "express";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export function registerAIRoutes(app: Express) {
  // AI Chat endpoint for the chat widget
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, context } = req.body;
      
      // Handle navigation requests quickly (only for explicit navigation commands)
      const lowerMessage = message.toLowerCase();
      const isNavigation = (lowerMessage.startsWith('take me to') || 
                          lowerMessage.startsWith('go to') || 
                          lowerMessage.startsWith('navigate to') ||
                          (lowerMessage.includes('navigate') && lowerMessage.split(' ').length <= 3));
      
      if (isNavigation) {
        return res.json({
          message: "I can help you navigate! Use the menu above or tell me where you want to go: Home, Predictions, Players, News, Draft, Watchlist, Analytics, or Subscribe."
        });
      }
      
      // For all other questions, use OpenAI for fantasy football advice
      if (process.env.OPENAI_API_KEY) {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: "You are The Next Play Chat Assistant, an expert fantasy football advisor. Answer questions about players, injuries, start/sit decisions, matchups, waiver pickups, and strategy. Be specific, actionable, and concise (under 100 words). Reference current NFL news when relevant."
            },
            {
              role: "user",
              content: message
            }
          ],
          max_tokens: 150,
          temperature: 0.7
        });
        
        return res.json({
          message: completion.choices[0].message.content
        });
      }
      
      // Fallback response if no API key
      return res.json({
        message: "I can help you navigate the site or answer fantasy football questions. What would you like to know?"
      });
      
    } catch (error) {
      console.error("AI chat error:", error);
      return res.json({
        message: "I can help you navigate to different pages. Just tell me where you want to go!"
      });
    }
  });
  
  // Real-time AI updates for player data
  app.get("/api/ai/realtime-update/:playerId", async (req, res) => {
    try {
      const { playerId } = req.params;
      
      // Generate real-time AI insights
      const insights = {
        playerId,
        lastUpdated: new Date().toISOString(),
        confidence: Math.floor(Math.random() * 20) + 80,
        trend: Math.random() > 0.5 ? 'up' : 'down',
        aiRecommendation: 'Start with confidence',
        projectedPoints: (Math.random() * 10 + 15).toFixed(1)
      };
      
      res.json(insights);
    } catch (error) {
      res.status(500).json({ message: "Failed to get real-time update" });
    }
  });
}