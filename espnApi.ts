import { Request, Response } from 'express';

// ESPN Free API endpoints (no key required)
const ESPN_BASE_URL = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl';

// Cache for ESPN data
interface ESPNCacheEntry {
  data: any;
  timestamp: number;
  expiresAt: number;
}

const espnCache = new Map<string, ESPNCacheEntry>();

// Cache durations
const ESPN_CACHE_DURATIONS = {
  scoreboard: 1 * 60 * 1000,     // 1 minute for live scores
  standings: 60 * 60 * 1000,     // 1 hour for standings
  teams: 24 * 60 * 60 * 1000,    // 24 hours for team info
  news: 15 * 60 * 1000,           // 15 minutes for news
};

// Get from cache or fetch
async function getESPNCachedOrFetch(
  key: string,
  fetchFn: () => Promise<any>,
  duration: number
): Promise<any> {
  const cached = espnCache.get(key);
  const now = Date.now();
  
  if (cached && cached.expiresAt > now) {
    console.log(`[ESPN] Cache hit for ${key}`);
    return cached.data;
  }
  
  console.log(`[ESPN] Fetching fresh data for ${key}`);
  try {
    const data = await fetchFn();
    espnCache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + duration
    });
    return data;
  } catch (error) {
    if (cached) {
      console.log(`[ESPN] Using stale cache for ${key} due to error`);
      return cached.data;
    }
    throw error;
  }
}

// Get NFL scoreboard
export async function getNFLScoreboard() {
  return getESPNCachedOrFetch(
    'nfl_scoreboard',
    async () => {
      const response = await fetch(`${ESPN_BASE_URL}/scoreboard`);
      if (!response.ok) throw new Error(`ESPN API error: ${response.status}`);
      return response.json();
    },
    ESPN_CACHE_DURATIONS.scoreboard
  );
}

// Get NFL standings
export async function getNFLStandings() {
  return getESPNCachedOrFetch(
    'nfl_standings',
    async () => {
      const response = await fetch(`${ESPN_BASE_URL}/standings`);
      if (!response.ok) throw new Error(`ESPN API error: ${response.status}`);
      return response.json();
    },
    ESPN_CACHE_DURATIONS.standings
  );
}

// Get NFL teams
export async function getNFLTeams() {
  return getESPNCachedOrFetch(
    'nfl_teams',
    async () => {
      const response = await fetch(`${ESPN_BASE_URL}/teams`);
      if (!response.ok) throw new Error(`ESPN API error: ${response.status}`);
      return response.json();
    },
    ESPN_CACHE_DURATIONS.teams
  );
}

// Get NFL news
export async function getNFLNews() {
  return getESPNCachedOrFetch(
    'nfl_news',
    async () => {
      const response = await fetch(`${ESPN_BASE_URL}/news`);
      if (!response.ok) throw new Error(`ESPN API error: ${response.status}`);
      return response.json();
    },
    ESPN_CACHE_DURATIONS.news
  );
}

// Transform ESPN scoreboard to our format
export function transformESPNScoreboard(data: any) {
  const games = data.events?.map((event: any) => {
    const competition = event.competitions?.[0];
    const homeTeam = competition?.competitors?.find((c: any) => c.homeAway === 'home');
    const awayTeam = competition?.competitors?.find((c: any) => c.homeAway === 'away');
    
    return {
      id: event.id,
      name: event.name,
      date: event.date,
      status: competition?.status?.type?.description,
      homeTeam: {
        id: homeTeam?.team?.id,
        name: homeTeam?.team?.displayName,
        abbreviation: homeTeam?.team?.abbreviation,
        score: parseInt(homeTeam?.score || '0'),
        logo: homeTeam?.team?.logo,
        record: homeTeam?.records?.[0]?.summary
      },
      awayTeam: {
        id: awayTeam?.team?.id,
        name: awayTeam?.team?.displayName,
        abbreviation: awayTeam?.team?.abbreviation,
        score: parseInt(awayTeam?.score || '0'),
        logo: awayTeam?.team?.logo,
        record: awayTeam?.records?.[0]?.summary
      },
      venue: competition?.venue?.fullName,
      odds: competition?.odds?.[0]
    };
  }) || [];
  
  return {
    week: data.week?.number,
    season: data.season?.year,
    games,
    lastUpdated: new Date().toISOString()
  };
}

// Transform ESPN teams data
export function transformESPNTeams(data: any) {
  return data.sports?.[0]?.leagues?.[0]?.teams?.map((teamData: any) => {
    const team = teamData.team;
    return {
      id: team.id,
      name: team.displayName,
      abbreviation: team.abbreviation,
      location: team.location,
      logo: team.logos?.[0]?.href,
      color: team.color,
      alternateColor: team.alternateColor,
      conference: team.groups?.find((g: any) => g.parent?.name === 'AFC' || g.parent?.name === 'NFC')?.parent?.name,
      division: team.groups?.find((g: any) => g.name?.includes('Division'))?.name,
      venue: {
        name: team.venue?.fullName,
        city: team.venue?.address?.city,
        state: team.venue?.address?.state,
        capacity: team.venue?.capacity
      }
    };
  }) || [];
}

// Transform ESPN standings
export function transformESPNStandings(data: any) {
  const standings: any[] = [];
  
  data.children?.forEach((conference: any) => {
    conference.standings?.entries?.forEach((entry: any) => {
      standings.push({
        team: {
          id: entry.team.id,
          name: entry.team.displayName,
          abbreviation: entry.team.abbreviation,
          logo: entry.team.logos?.[0]?.href
        },
        stats: entry.stats?.reduce((acc: any, stat: any) => {
          acc[stat.type] = stat.value;
          return acc;
        }, {}),
        conference: conference.name,
        division: entry.team.groups?.find((g: any) => g.name?.includes('Division'))?.name
      });
    });
  });
  
  return standings;
}

// Express route handlers
export async function handleGetScoreboard(req: Request, res: Response) {
  try {
    const data = await getNFLScoreboard();
    const transformed = transformESPNScoreboard(data);
    res.json(transformed);
  } catch (error) {
    console.error('[ESPN] Error fetching scoreboard:', error);
    
    const cached = espnCache.get('nfl_scoreboard');
    if (cached) {
      const transformed = transformESPNScoreboard(cached.data);
      return res.json({ ...transformed, isStale: true });
    }
    
    res.status(500).json({ error: 'Failed to fetch scoreboard' });
  }
}

export async function handleGetTeams(req: Request, res: Response) {
  try {
    const data = await getNFLTeams();
    const transformed = transformESPNTeams(data);
    res.json(transformed);
  } catch (error) {
    console.error('[ESPN] Error fetching teams:', error);
    
    const cached = espnCache.get('nfl_teams');
    if (cached) {
      const transformed = transformESPNTeams(cached.data);
      return res.json({ teams: transformed, isStale: true });
    }
    
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
}

export async function handleGetStandings(req: Request, res: Response) {
  try {
    const data = await getNFLStandings();
    const transformed = transformESPNStandings(data);
    res.json({ standings: transformed });
  } catch (error) {
    console.error('[ESPN] Error fetching standings:', error);
    
    const cached = espnCache.get('nfl_standings');
    if (cached) {
      const transformed = transformESPNStandings(cached.data);
      return res.json({ standings: transformed, isStale: true });
    }
    
    res.status(500).json({ error: 'Failed to fetch standings' });
  }
}

export async function handleGetNews(req: Request, res: Response) {
  try {
    const data = await getNFLNews();
    res.json(data);
  } catch (error) {
    console.error('[ESPN] Error fetching news:', error);
    
    const cached = espnCache.get('nfl_news');
    if (cached) {
      return res.json({ ...cached.data, isStale: true });
    }
    
    res.status(500).json({ error: 'Failed to fetch news' });
  }
}