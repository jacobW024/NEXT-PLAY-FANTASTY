import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable is not set");
}

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface PlayerAnalysis {
  player: string;
  position: string;
  projectedPoints: number;
  confidence: number;
  recommendation: string;
  reasoning: string;
  upside: string;
  downside: string;
  weeklyRank: number;
}

export interface AIChat {
  message: string;
  response?: string;
  recommendations: string[];
  confidence: number;
}

// Generate AI-powered player predictions
export async function generatePlayerPredictions(
  playerData: any[],
  week: number,
  leagueType: string = "PPR"
): Promise<PlayerAnalysis[]> {
  try {
    const prompt = `As a fantasy football expert AI, analyze these ${playerData.length} players for Week ${week} in ${leagueType} format. Consider recent performance, matchups, injuries, weather, and game script.

Players: ${playerData.map(p => `${p.name} (${p.position}, ${p.teamAbbr})`).join(", ")}

Provide predictions in JSON format with this structure for each player:
{
  "player": "Player Name",
  "position": "QB/RB/WR/TE",
  "projectedPoints": 18.5,
  "confidence": 0.85,
  "recommendation": "Strong Start/Start/Sit/Avoid",
  "reasoning": "Brief explanation of projection",
  "upside": "Best case scenario",
  "downside": "Worst case scenario", 
  "weeklyRank": 12
}

Respond with valid JSON array only.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an elite fantasy football analyst with 95% prediction accuracy. Provide precise, data-driven analysis."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.predictions || [];
  } catch (error) {
    console.error("Error generating AI predictions:", error);
    throw new Error("Failed to generate AI predictions");
  }
}

// Generate streaming analytics for live games
export async function generateStreamingAnalytics(data: {
  gameId: string;
  teams: any;
  requestType: string;
}): Promise<any> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      prediction: "AI predictions unavailable",
      confidence: 0,
      keyPlayers: []
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a fantasy football expert providing real-time game predictions and analysis. Respond with JSON format."
        },
        {
          role: "user",
          content: `Generate live game predictions for gameId: ${data.gameId}, teams: ${JSON.stringify(data.teams)}. Include winner prediction, key fantasy players to watch, and scoring projections.`
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 300
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  } catch (error) {
    console.error("Error generating streaming analytics:", error);
    return {
      prediction: "Analysis unavailable",
      confidence: 0,
      keyPlayers: []
    };
  }
}

// AI Chat Assistant for personalized advice
export async function chatWithAI(
  message: string,
  userContext: {
    subscriptionTier?: string;
    leagueSettings?: any;
    roster?: any[];
    week?: number;
  }
): Promise<AIChat> {
  try {
    const systemPrompt = `You are Gridiron Oracle's AI fantasy football assistant. You provide expert advice with 94.7% accuracy.

User Context:
- Subscription: ${userContext.subscriptionTier || 'free'}
- Week: ${userContext.week || 'current'}
- League: ${userContext.leagueSettings ? JSON.stringify(userContext.leagueSettings) : 'standard PPR'}

Provide actionable advice with specific player recommendations and confidence levels.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: message
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.4
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      response: result.response || "I can help you with fantasy football strategy and player analysis.",
      recommendations: result.recommendations || [],
      confidence: result.confidence || 0.8
    };
  } catch (error) {
    console.error("Error in AI chat:", error);
    throw new Error("Failed to process AI chat request");
  }
}

// Generate breaking news analysis
export async function analyzeBreakingNews(newsItems: any[]): Promise<any[]> {
  try {
    const prompt = `Analyze these NFL news items for fantasy football impact:

${newsItems.map(item => `- ${item.title}: ${item.description}`).join('\n')}

For each news item, provide fantasy impact analysis in JSON format:
{
  "newsId": "id",
  "fantasyImpact": "High/Medium/Low",
  "affectedPlayers": ["Player 1", "Player 2"],
  "recommendation": "Action to take",
  "reasoning": "Why this matters for fantasy"
}

Respond with JSON array only.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a fantasy football news analyst. Focus on actionable fantasy implications."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.analysis || [];
  } catch (error) {
    console.error("Error analyzing breaking news:", error);
    return [];
  }
}

// Generate trade analysis
export async function analyzeTradeProposal(
  tradeDetails: {
    give: string[];
    receive: string[];
    leagueSettings: any;
  }
): Promise<{
  verdict: string;
  rating: number;
  analysis: string;
  recommendations: string[];
}> {
  try {
    const prompt = `Analyze this fantasy football trade proposal:

GIVING: ${tradeDetails.give.join(", ")}
RECEIVING: ${tradeDetails.receive.join(", ")}

League Settings: ${JSON.stringify(tradeDetails.leagueSettings)}

Provide analysis in JSON format:
{
  "verdict": "Accept/Decline/Consider",
  "rating": 7.5,
  "analysis": "Detailed trade analysis",
  "recommendations": ["Specific advice"]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert fantasy football trade analyzer. Be objective and data-driven."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return {
      verdict: result.verdict || "Consider",
      rating: result.rating || 5.0,
      analysis: result.analysis || "Trade analysis unavailable",
      recommendations: result.recommendations || []
    };
  } catch (error) {
    console.error("Error analyzing trade:", error);
    throw new Error("Failed to analyze trade proposal");
  }
}