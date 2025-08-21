import { Request, Response } from "express";

const SPORTSDATA_API_KEY = process.env.SPORTSDATA_API_KEY;
const BASE_URL = "https://api.sportsdata.io/v3/nfl";

if (!SPORTSDATA_API_KEY) {
  console.warn("SPORTSDATA_API_KEY not configured - SportsData.io endpoints will not work");
}

// Cache for API responses (5 minutes)
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCachedData(key: string) {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
}

function setCachedData(key: string, data: any) {
  cache.set(key, { data, timestamp: Date.now() });
}

async function makeApiRequest(endpoint: string) {
  if (!SPORTSDATA_API_KEY) {
    throw new Error("SportsData.io API key not configured");
  }

  const cacheKey = endpoint;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  const url = `${BASE_URL}${endpoint}?key=${SPORTSDATA_API_KEY}`;
  console.log(`SportsData.io API call: ${endpoint}`);

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`SportsData.io API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  setCachedData(cacheKey, data);
  return data;
}

// Get current season year
function getCurrentSeason(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-based
  
  // NFL season typically starts in September and ends in February
  // If it's January-February, we're still in the previous year's season
  if (month <= 1) {
    return (year - 1).toString();
  }
  return year.toString();
}

export async function getStandings(req: Request, res: Response) {
  try {
    const season = req.params.season || getCurrentSeason();
    const rawStandings = await makeApiRequest(`/scores/json/Standings/${season}REG`);
    
    // Sort standings chronologically: Conference > Division > Win % (best first)
    const standings = rawStandings.sort((a: any, b: any) => {
      if (a.Conference !== b.Conference) {
        return a.Conference.localeCompare(b.Conference);
      }
      if (a.Division !== b.Division) {
        return a.Division.localeCompare(b.Division);
      }
      return b.WinPercentage - a.WinPercentage;
    });
    
    res.json({
      season,
      standings,
      cached: getCachedData(`/scores/json/Standings/${season}REG`) !== null
    });
  } catch (error) {
    console.error("Error fetching standings:", error);
    res.status(500).json({ 
      error: "Failed to fetch standings",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getPlayerRedZoneStats(req: Request, res: Response) {
  try {
    const season = req.params.season || getCurrentSeason();
    const zone = req.params.zone || "redzone"; // "redzone", "inside10", "inside5"
    
    let endpoint: string;
    switch (zone) {
      case "inside5":
        endpoint = `/stats/json/PlayerSeasonRedZoneStatsInsideFive/${season}REG`;
        break;
      case "inside10":
        endpoint = `/stats/json/PlayerSeasonRedZoneStatsInsideTen/${season}REG`;
        break;
      default:
        endpoint = `/stats/json/PlayerSeasonRedZoneStats/${season}REG`;
    }

    const rawStats = await makeApiRequest(endpoint);
    
    // Sort red zone stats by total touchdowns (highest first) for better ranking
    const stats = rawStats.sort((a: any, b: any) => {
      const aTouchdowns = (a.ReceivingTouchdowns || 0) + (a.RushingTouchdowns || 0);
      const bTouchdowns = (b.ReceivingTouchdowns || 0) + (b.RushingTouchdowns || 0);
      return bTouchdowns - aTouchdowns;
    });
    
    res.json({
      season,
      zone,
      stats,
      cached: getCachedData(endpoint) !== null
    });
  } catch (error) {
    console.error("Error fetching red zone stats:", error);
    res.status(500).json({ 
      error: "Failed to fetch red zone stats",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getPlayerGameStatsByWeek(req: Request, res: Response) {
  try {
    const season = req.params.season || getCurrentSeason();
    const week = req.params.week || "1";
    
    const endpoint = `/stats/json/PlayerGameStatsByWeek/${season}REG/${week}`;
    const rawStats = await makeApiRequest(endpoint);
    
    // Sort game stats by fantasy points (highest first) for proper ranking
    const stats = rawStats.sort((a: any, b: any) => {
      return (b.FantasyPoints || 0) - (a.FantasyPoints || 0);
    });
    
    res.json({
      season,
      week,
      stats,
      cached: getCachedData(endpoint) !== null
    });
  } catch (error) {
    console.error("Error fetching player game stats:", error);
    res.status(500).json({ 
      error: "Failed to fetch player game stats",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getTeamProfiles(req: Request, res: Response) {
  try {
    const teams = await makeApiRequest('/scores/json/Teams');
    
    res.json({
      teams,
      cached: getCachedData('/scores/json/Teams') !== null
    });
  } catch (error) {
    console.error("Error fetching team profiles:", error);
    res.status(500).json({ 
      error: "Failed to fetch team profiles",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getCurrentWeek(req: Request, res: Response) {
  try {
    const currentWeek = await makeApiRequest('/scores/json/CurrentWeek');
    
    res.json({
      currentWeek,
      cached: getCachedData('/scores/json/CurrentWeek') !== null
    });
  } catch (error) {
    console.error("Error fetching current week:", error);
    res.status(500).json({ 
      error: "Failed to fetch current week",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getPlayerProfiles(req: Request, res: Response) {
  try {
    const team = req.params.team;
    const endpoint = team 
      ? `/scores/json/PlayersBasic/${team}`
      : '/scores/json/PlayersByAvailable';
    
    const players = await makeApiRequest(endpoint);
    
    res.json({
      team: team || 'all',
      players,
      cached: getCachedData(endpoint) !== null
    });
  } catch (error) {
    console.error("Error fetching player profiles:", error);
    res.status(500).json({ 
      error: "Failed to fetch player profiles",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function getApiStatus(req: Request, res: Response) {
  try {
    const hasApiKey = !!SPORTSDATA_API_KEY;
    
    if (!hasApiKey) {
      return res.json({
        status: 'not_configured',
        hasApiKey: false,
        message: 'SportsData.io API key not configured'
      });
    }

    // Test API with a simple call
    try {
      await makeApiRequest('/scores/json/CurrentWeek');
      res.json({
        status: 'active',
        hasApiKey: true,
        cacheSize: cache.size,
        message: 'SportsData.io API is working'
      });
    } catch (apiError) {
      res.json({
        status: 'error',
        hasApiKey: true,
        error: apiError instanceof Error ? apiError.message : 'Unknown API error',
        message: 'SportsData.io API key configured but API call failed'
      });
    }
  } catch (error) {
    console.error("Error checking API status:", error);
    res.status(500).json({ 
      error: "Failed to check API status",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

// Clear cache function for manual cache management
export function clearCache() {
  cache.clear();
  console.log("SportsData.io cache cleared");
}