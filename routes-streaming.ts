import { Router } from "express";
import { isAuthenticated } from "./middleware";
import { generateStreamingAnalytics } from "./openai";

const router = Router();

// Get live game data
router.get("/api/streaming/games", async (req, res) => {
  try {
    // Mock live game data - in production, this would connect to a sports API
    const liveGames = [
      {
        id: 1,
        home: { team: "BUF", score: 31, logo: "🦬", name: "Bills" },
        away: { team: "MIA", score: 21, logo: "🐬", name: "Dolphins" },
        quarter: "4th",
        time: "2:47",
        possession: "BUF",
        redzone: true,
        channel: "CBS",
        streamUrl: null // Would contain actual stream URL if available
      },
      {
        id: 2,
        home: { team: "PHI", score: 28, logo: "🦅", name: "Eagles" },
        away: { team: "DAL", score: 24, logo: "⭐", name: "Cowboys" },
        quarter: "3rd",
        time: "8:15",
        possession: "DAL",
        redzone: false,
        channel: "FOX",
        streamUrl: null
      },
      {
        id: 3,
        home: { team: "KC", score: 35, logo: "🏈", name: "Chiefs" },
        away: { team: "LV", score: 17, logo: "☠️", name: "Raiders" },
        quarter: "4th",
        time: "5:22",
        possession: "KC",
        redzone: false,
        channel: "NBC",
        streamUrl: null
      }
    ];

    res.json({ games: liveGames, lastUpdated: new Date().toISOString() });
  } catch (error) {
    console.error("Error fetching live games:", error);
    res.status(500).json({ message: "Failed to fetch live games" });
  }
});

// Get play-by-play updates for a specific game
router.get("/api/streaming/play-by-play/:gameId", async (req, res) => {
  try {
    const { gameId } = req.params;
    
    // Mock play-by-play data
    const plays = [
      {
        id: 1,
        gameId,
        time: new Date().toISOString(),
        quarter: "4th",
        timeRemaining: "2:47",
        down: 2,
        distance: 8,
        fieldPosition: "BUF 35",
        play: "Josh Allen pass complete to Stefon Diggs for 15 yards",
        result: "First down",
        fantasyImpact: {
          players: [
            { name: "Josh Allen", points: 1.5, action: "15 passing yards" },
            { name: "Stefon Diggs", points: 2.5, action: "15 receiving yards" }
          ]
        }
      },
      {
        id: 2,
        gameId,
        time: new Date(Date.now() - 30000).toISOString(),
        quarter: "4th",
        timeRemaining: "3:15",
        down: 1,
        distance: 10,
        fieldPosition: "BUF 20",
        play: "James Cook rush for 5 yards",
        result: "2nd and 5",
        fantasyImpact: {
          players: [
            { name: "James Cook", points: 0.5, action: "5 rushing yards" }
          ]
        }
      }
    ];

    res.json({ gameId, plays, lastUpdated: new Date().toISOString() });
  } catch (error) {
    console.error("Error fetching play-by-play:", error);
    res.status(500).json({ message: "Failed to fetch play-by-play" });
  }
});

// Get streaming sources
router.get("/api/streaming/sources", isAuthenticated, async (req, res) => {
  try {
    const sources = {
      youtube: [
        {
          id: "fantasy-footballers",
          name: "The Fantasy Footballers",
          channelId: "UC7MdPes02lXq1cdhRNHH-BQ",
          description: "Award-winning fantasy football advice",
          subscribers: "825K",
          isLive: Math.random() > 0.5, // Random for demo
          streamUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" // Example URL
        },
        {
          id: "espn-fantasy",
          name: "ESPN Fantasy Sports",
          channelId: "UCiWLfSweyRNmLpgEHekhoAg",
          description: "Official ESPN fantasy analysis",
          subscribers: "12.8M",
          isLive: Math.random() > 0.5
        }
      ],
      twitch: [
        {
          id: "fantasypros",
          name: "FantasyPros",
          channelName: "fantasypros",
          description: "Live fantasy football advice",
          viewers: Math.floor(Math.random() * 5000),
          isLive: Math.random() > 0.5
        }
      ],
      services: [
        {
          name: "NFL Game Pass",
          icon: "🏈",
          description: "Watch every NFL game live and on-demand",
          price: "$99/season",
          link: "https://www.nfl.com/game-pass",
          features: ["All games live", "RedZone", "NFL Network", "Replays"]
        },
        {
          name: "YouTube TV",
          icon: "📺",
          description: "NFL Network, RedZone, and local games",
          price: "$72.99/mo",
          link: "https://tv.youtube.com",
          features: ["CBS", "FOX", "NBC", "ESPN", "NFL Network"]
        }
      ]
    };

    res.json(sources);
  } catch (error) {
    console.error("Error fetching streaming sources:", error);
    res.status(500).json({ message: "Failed to fetch streaming sources" });
  }
});

// Get AI-powered game predictions for streaming overlay
router.post("/api/streaming/ai-predictions", isAuthenticated, async (req, res) => {
  try {
    const { gameId, teams } = req.body;
    
    // Use OpenAI to generate real-time game predictions
    const predictions = await generateStreamingAnalytics({
      gameId,
      teams,
      requestType: 'game-prediction'
    });

    res.json(predictions);
  } catch (error) {
    console.error("Error generating AI predictions:", error);
    res.status(500).json({ message: "Failed to generate predictions" });
  }
});

// WebSocket-like endpoint for real-time updates (polling fallback)
router.get("/api/streaming/updates", isAuthenticated, async (req, res) => {
  try {
    const { lastUpdate } = req.query;
    
    // Check for new updates since lastUpdate timestamp
    const updates = {
      scores: [
        { gameId: 1, home: 31, away: 21 },
        { gameId: 2, home: 28, away: 24 }
      ],
      redzone: [
        { gameId: 1, inRedzone: true, team: "BUF" }
      ],
      injuries: [],
      touchdowns: [],
      timestamp: new Date().toISOString()
    };

    res.json(updates);
  } catch (error) {
    console.error("Error fetching updates:", error);
    res.status(500).json({ message: "Failed to fetch updates" });
  }
});

export default router;