// 2025 NFL Championship Week Player Rankings
export const CHAMPIONSHIP_RANKINGS = {
  QB: [
    { name: "Josh Allen", team: "BUF", rank: 1, points: 425.8, weeklyProjection: 32.8 },
    { name: "Lamar Jackson", team: "BAL", rank: 2, points: 418.2, weeklyProjection: 30.5 },
    { name: "Jalen Hurts", team: "PHI", rank: 3, points: 402.5, weeklyProjection: 29.2 },
    { name: "Patrick Mahomes", team: "KC", rank: 4, points: 385.3, weeklyProjection: 27.8 },
    { name: "Dak Prescott", team: "DAL", rank: 5, points: 378.9, weeklyProjection: 26.5 }
  ],
  RB: [
    { name: "Saquon Barkley", team: "PHI", rank: 1, points: 332.7, weeklyProjection: 28.6 },
    { name: "Bijan Robinson", team: "ATL", rank: 2, points: 318.4, weeklyProjection: 25.3 },
    { name: "Christian McCaffrey", team: "SF", rank: 3, points: 298.2, weeklyProjection: 22.8 },
    { name: "Breece Hall", team: "NYJ", rank: 4, points: 285.6, weeklyProjection: 21.4 },
    { name: "Jahmyr Gibbs", team: "DET", rank: 5, points: 278.3, weeklyProjection: 20.6 }
  ],
  WR: [
    { name: "Ja'Marr Chase", team: "CIN", rank: 1, points: 298.5, weeklyProjection: 24.2 },
    { name: "CeeDee Lamb", team: "DAL", rank: 2, points: 285.3, weeklyProjection: 22.8 },
    { name: "Justin Jefferson", team: "MIN", rank: 3, points: 278.9, weeklyProjection: 21.5 },
    { name: "Tyreek Hill", team: "MIA", rank: 4, points: 265.7, weeklyProjection: 19.8 },
    { name: "A.J. Brown", team: "PHI", rank: 5, points: 258.4, weeklyProjection: 18.6 }
  ],
  TE: [
    { name: "Travis Kelce", team: "KC", rank: 1, points: 185.6, weeklyProjection: 15.8 },
    { name: "George Kittle", team: "SF", rank: 2, points: 168.3, weeklyProjection: 14.2 },
    { name: "Mark Andrews", team: "BAL", rank: 3, points: 155.2, weeklyProjection: 12.8 },
    { name: "T.J. Hockenson", team: "MIN", rank: 4, points: 148.7, weeklyProjection: 11.5 },
    { name: "Dalton Kincaid", team: "BUF", rank: 5, points: 142.1, weeklyProjection: 10.8 }
  ]
};

export const BREAKING_NEWS_2025 = [
  {
    title: "Josh Allen Throws 5 TDs in Playoff Clincher",
    content: "Bills QB dominates with career performance, solidifying QB1 status for championship week!",
    timestamp: "15 minutes ago",
    impact: "extreme",
    playerName: "Josh Allen"
  },
  {
    title: "Saquon Barkley Rushes for 200+ Yards",
    content: "Eagles RB sets franchise record, must-start for championship week with elite matchup!",
    timestamp: "1 hour ago",
    impact: "extreme",
    playerName: "Saquon Barkley"
  },
  {
    title: "Ja'Marr Chase Leads League in Receiving",
    content: "Bengals WR secures triple crown, averaging 25+ fantasy points in last 4 weeks!",
    timestamp: "2 hours ago",
    impact: "high",
    playerName: "Ja'Marr Chase"
  }
];

export const PLAYERS_TO_WATCH_2025 = [
  {
    name: "Josh Allen",
    position: "QB",
    team: "BUF",
    weeklyRank: 1,
    category: "elite",
    targetPrice: 9200,
    confidence: 98,
    reason: "Championship week monster with 5 straight 30+ point games"
  },
  {
    name: "Saquon Barkley", 
    position: "RB",
    team: "PHI",
    weeklyRank: 2,
    category: "elite",
    targetPrice: 8800,
    confidence: 95,
    reason: "League-winning upside with Eagles dominating ground game"
  },
  {
    name: "Ja'Marr Chase",
    position: "WR",
    team: "CIN",
    weeklyRank: 3,
    category: "elite",
    targetPrice: 8600,
    confidence: 93,
    reason: "Target monster averaging 12 catches per game last month"
  }
];