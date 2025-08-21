import { db } from "./db";
import { teams, nflPlayers, adp, playerStats, breakingNews, playersToWatch, predictions } from "@shared/schema";
import { eq } from "drizzle-orm";

// NFL Teams Data (All 32 teams)
const NFL_TEAMS = [
  // AFC East
  { abbreviation: "BUF", name: "Bills", city: "Buffalo", conference: "AFC", division: "East", byeWeek: 13, primaryColor: "#00338D", secondaryColor: "#C60C30" },
  { abbreviation: "MIA", name: "Dolphins", city: "Miami", conference: "AFC", division: "East", byeWeek: 6, primaryColor: "#008E97", secondaryColor: "#FC4C02" },
  { abbreviation: "NE", name: "Patriots", city: "New England", conference: "AFC", division: "East", byeWeek: 14, primaryColor: "#002244", secondaryColor: "#C60C30" },
  { abbreviation: "NYJ", name: "Jets", city: "New York", conference: "AFC", division: "East", byeWeek: 12, primaryColor: "#125740", secondaryColor: "#000000" },
  
  // AFC North
  { abbreviation: "BAL", name: "Ravens", city: "Baltimore", conference: "AFC", division: "North", byeWeek: 14, primaryColor: "#241773", secondaryColor: "#9E7C0C" },
  { abbreviation: "CIN", name: "Bengals", city: "Cincinnati", conference: "AFC", division: "North", byeWeek: 12, primaryColor: "#FB4F14", secondaryColor: "#000000" },
  { abbreviation: "CLE", name: "Browns", city: "Cleveland", conference: "AFC", division: "North", byeWeek: 10, primaryColor: "#311D00", secondaryColor: "#FF3C00" },
  { abbreviation: "PIT", name: "Steelers", city: "Pittsburgh", conference: "AFC", division: "North", byeWeek: 9, primaryColor: "#FFB612", secondaryColor: "#101820" },
  
  // AFC South
  { abbreviation: "HOU", name: "Texans", city: "Houston", conference: "AFC", division: "South", byeWeek: 14, primaryColor: "#03202F", secondaryColor: "#A71930" },
  { abbreviation: "IND", name: "Colts", city: "Indianapolis", conference: "AFC", division: "South", byeWeek: 14, primaryColor: "#002C5F", secondaryColor: "#A2AAAD" },
  { abbreviation: "JAX", name: "Jaguars", city: "Jacksonville", conference: "AFC", division: "South", byeWeek: 12, primaryColor: "#006778", secondaryColor: "#D7A22A" },
  { abbreviation: "TEN", name: "Titans", city: "Tennessee", conference: "AFC", division: "South", byeWeek: 5, primaryColor: "#0C2340", secondaryColor: "#4B92DB" },
  
  // AFC West
  { abbreviation: "DEN", name: "Broncos", city: "Denver", conference: "AFC", division: "West", byeWeek: 14, primaryColor: "#FB4F14", secondaryColor: "#002244" },
  { abbreviation: "KC", name: "Chiefs", city: "Kansas City", conference: "AFC", division: "West", byeWeek: 6, primaryColor: "#E31837", secondaryColor: "#FFB81C" },
  { abbreviation: "LV", name: "Raiders", city: "Las Vegas", conference: "AFC", division: "West", byeWeek: 10, primaryColor: "#000000", secondaryColor: "#A5ACAF" },
  { abbreviation: "LAC", name: "Chargers", city: "Los Angeles", conference: "AFC", division: "West", byeWeek: 5, primaryColor: "#0080C6", secondaryColor: "#FFC20E" },
  
  // NFC East
  { abbreviation: "DAL", name: "Cowboys", city: "Dallas", conference: "NFC", division: "East", byeWeek: 7, primaryColor: "#003594", secondaryColor: "#869397" },
  { abbreviation: "NYG", name: "Giants", city: "New York", conference: "NFC", division: "East", byeWeek: 11, primaryColor: "#0B2265", secondaryColor: "#A71930" },
  { abbreviation: "PHI", name: "Eagles", city: "Philadelphia", conference: "NFC", division: "East", byeWeek: 5, primaryColor: "#004C54", secondaryColor: "#A5ACAF" },
  { abbreviation: "WAS", name: "Commanders", city: "Washington", conference: "NFC", division: "East", byeWeek: 14, primaryColor: "#5A1414", secondaryColor: "#FFB612" },
  
  // NFC North
  { abbreviation: "CHI", name: "Bears", city: "Chicago", conference: "NFC", division: "North", byeWeek: 7, primaryColor: "#0B162A", secondaryColor: "#C83803" },
  { abbreviation: "DET", name: "Lions", city: "Detroit", conference: "NFC", division: "North", byeWeek: 5, primaryColor: "#0076B6", secondaryColor: "#B0B7BC" },
  { abbreviation: "GB", name: "Packers", city: "Green Bay", conference: "NFC", division: "North", byeWeek: 10, primaryColor: "#203731", secondaryColor: "#FFB612" },
  { abbreviation: "MIN", name: "Vikings", city: "Minnesota", conference: "NFC", division: "North", byeWeek: 6, primaryColor: "#4F2683", secondaryColor: "#FFC62F" },
  
  // NFC South
  { abbreviation: "ATL", name: "Falcons", city: "Atlanta", conference: "NFC", division: "South", byeWeek: 12, primaryColor: "#A71930", secondaryColor: "#000000" },
  { abbreviation: "CAR", name: "Panthers", city: "Carolina", conference: "NFC", division: "South", byeWeek: 11, primaryColor: "#0085CA", secondaryColor: "#101820" },
  { abbreviation: "NO", name: "Saints", city: "New Orleans", conference: "NFC", division: "South", byeWeek: 12, primaryColor: "#D3BC8D", secondaryColor: "#101820" },
  { abbreviation: "TB", name: "Buccaneers", city: "Tampa Bay", conference: "NFC", division: "South", byeWeek: 11, primaryColor: "#D50A0A", secondaryColor: "#34302B" },
  
  // NFC West
  { abbreviation: "ARI", name: "Cardinals", city: "Arizona", conference: "NFC", division: "West", byeWeek: 11, primaryColor: "#97233F", secondaryColor: "#000000" },
  { abbreviation: "LAR", name: "Rams", city: "Los Angeles", conference: "NFC", division: "West", byeWeek: 6, primaryColor: "#003594", secondaryColor: "#FFA300" },
  { abbreviation: "SF", name: "49ers", city: "San Francisco", conference: "NFC", division: "West", byeWeek: 9, primaryColor: "#AA0000", secondaryColor: "#B3995D" },
  { abbreviation: "SEA", name: "Seahawks", city: "Seattle", conference: "NFC", division: "West", byeWeek: 10, primaryColor: "#002244", secondaryColor: "#69BE28" },
];

// Top NFL Players by Position with 2025 projections
const TOP_PLAYERS_DATA = [
  // Quarterbacks
  { name: "Josh Allen", position: "QB", team: "BUF", jerseyNumber: 17, age: 28, experience: 7, college: "Wyoming", height: "6-5", weight: 237, injuryStatus: "Healthy" },
  { name: "Lamar Jackson", position: "QB", team: "BAL", jerseyNumber: 8, age: 27, experience: 7, college: "Louisville", height: "6-2", weight: 211, injuryStatus: "Healthy" },
  { name: "Dak Prescott", position: "QB", team: "DAL", jerseyNumber: 4, age: 31, experience: 9, college: "Mississippi State", height: "6-2", weight: 229, injuryStatus: "Healthy" },
  { name: "Patrick Mahomes", position: "QB", team: "KC", jerseyNumber: 15, age: 29, experience: 8, college: "Texas Tech", height: "6-3", weight: 230, injuryStatus: "Healthy" },
  { name: "Jalen Hurts", position: "QB", team: "PHI", jerseyNumber: 1, age: 26, experience: 5, college: "Oklahoma", height: "6-1", weight: 223, injuryStatus: "Healthy" },
  { name: "Joe Burrow", position: "QB", team: "CIN", jerseyNumber: 9, age: 28, experience: 5, college: "LSU", height: "6-4", weight: 221, injuryStatus: "Questionable" },
  { name: "Justin Herbert", position: "QB", team: "LAC", jerseyNumber: 10, age: 26, experience: 5, college: "Oregon", height: "6-6", weight: 236, injuryStatus: "Healthy" },
  { name: "Tua Tagovailoa", position: "QB", team: "MIA", jerseyNumber: 1, age: 26, experience: 5, college: "Alabama", height: "6-1", weight: 217, injuryStatus: "Healthy" },
  { name: "C.J. Stroud", position: "QB", team: "HOU", jerseyNumber: 7, age: 23, experience: 2, college: "Ohio State", height: "6-3", weight: 214, injuryStatus: "Healthy" },
  { name: "Jordan Love", position: "QB", team: "GB", jerseyNumber: 10, age: 26, experience: 5, college: "Utah State", height: "6-4", weight: 219, injuryStatus: "Healthy" },
  
  // More Quarterbacks
  { name: "Trevor Lawrence", position: "QB", team: "JAX", jerseyNumber: 16, age: 25, experience: 4, college: "Clemson", height: "6-6", weight: 220, injuryStatus: "Healthy" },
  { name: "Jared Goff", position: "QB", team: "DET", jerseyNumber: 16, age: 30, experience: 9, college: "California", height: "6-4", weight: 222, injuryStatus: "Healthy" },
  { name: "Kirk Cousins", position: "QB", team: "ATL", jerseyNumber: 18, age: 36, experience: 13, college: "Michigan State", height: "6-3", weight: 202, injuryStatus: "Healthy" },
  { name: "Brock Purdy", position: "QB", team: "SF", jerseyNumber: 13, age: 25, experience: 3, college: "Iowa State", height: "6-1", weight: 220, injuryStatus: "Healthy" },
  { name: "Anthony Richardson", position: "QB", team: "IND", jerseyNumber: 5, age: 22, experience: 2, college: "Florida", height: "6-4", weight: 244, injuryStatus: "Healthy" },
  { name: "Caleb Williams", position: "QB", team: "CHI", jerseyNumber: 18, age: 22, experience: 1, college: "USC", height: "6-1", weight: 214, injuryStatus: "Healthy" },
  { name: "Jayden Daniels", position: "QB", team: "WAS", jerseyNumber: 5, age: 23, experience: 1, college: "LSU", height: "6-4", weight: 210, injuryStatus: "Healthy" },
  { name: "Will Levis", position: "QB", team: "TEN", jerseyNumber: 8, age: 25, experience: 2, college: "Kentucky", height: "6-4", weight: 229, injuryStatus: "Healthy" },
  { name: "Bryce Young", position: "QB", team: "CAR", jerseyNumber: 9, age: 23, experience: 2, college: "Alabama", height: "5-10", weight: 204, injuryStatus: "Healthy" },
  { name: "Kyler Murray", position: "QB", team: "ARI", jerseyNumber: 1, age: 27, experience: 6, college: "Oklahoma", height: "5-10", weight: 207, injuryStatus: "Healthy" },
  { name: "Deshaun Watson", position: "QB", team: "CLE", jerseyNumber: 4, age: 29, experience: 8, college: "Clemson", height: "6-2", weight: 215, injuryStatus: "Questionable" },
  { name: "Geno Smith", position: "QB", team: "SEA", jerseyNumber: 7, age: 34, experience: 12, college: "West Virginia", height: "6-3", weight: 221, injuryStatus: "Healthy" },
  { name: "Derek Carr", position: "QB", team: "NO", jerseyNumber: 4, age: 33, experience: 11, college: "Fresno State", height: "6-3", weight: 215, injuryStatus: "Healthy" },
  { name: "Baker Mayfield", position: "QB", team: "TB", jerseyNumber: 6, age: 29, experience: 7, college: "Oklahoma", height: "6-1", weight: 215, injuryStatus: "Healthy" },
  { name: "Russell Wilson", position: "QB", team: "PIT", jerseyNumber: 3, age: 36, experience: 13, college: "Wisconsin", height: "5-11", weight: 215, injuryStatus: "Healthy" },
  { name: "Aaron Rodgers", position: "QB", team: "NYJ", jerseyNumber: 8, age: 41, experience: 20, college: "California", height: "6-2", weight: 225, injuryStatus: "Questionable" },
  { name: "Matthew Stafford", position: "QB", team: "LAR", jerseyNumber: 9, age: 36, experience: 16, college: "Georgia", height: "6-3", weight: 220, injuryStatus: "Healthy" },
  { name: "Sam Howell", position: "QB", team: "SEA", jerseyNumber: 14, age: 24, experience: 3, college: "North Carolina", height: "6-1", weight: 220, injuryStatus: "Healthy" },
  { name: "Mac Jones", position: "QB", team: "JAX", jerseyNumber: 10, age: 26, experience: 4, college: "Alabama", height: "6-3", weight: 214, injuryStatus: "Healthy" },
  
  // Running Backs
  { name: "Christian McCaffrey", position: "RB", team: "SF", jerseyNumber: 23, age: 28, experience: 8, college: "Stanford", height: "5-11", weight: 205, injuryStatus: "Questionable" },
  { name: "Bijan Robinson", position: "RB", team: "ATL", jerseyNumber: 7, age: 22, experience: 2, college: "Texas", height: "5-11", weight: 215, injuryStatus: "Healthy" },
  { name: "Breece Hall", position: "RB", team: "NYJ", jerseyNumber: 20, age: 23, experience: 3, college: "Iowa State", height: "5-11", weight: 217, injuryStatus: "Healthy" },
  { name: "Jonathan Taylor", position: "RB", team: "IND", jerseyNumber: 28, age: 25, experience: 5, college: "Wisconsin", height: "5-10", weight: 226, injuryStatus: "Healthy" },
  { name: "Saquon Barkley", position: "RB", team: "PHI", jerseyNumber: 26, age: 27, experience: 7, college: "Penn State", height: "6-0", weight: 232, injuryStatus: "Healthy" },
  { name: "Travis Etienne Jr.", position: "RB", team: "JAX", jerseyNumber: 1, age: 25, experience: 4, college: "Clemson", height: "5-10", weight: 210, injuryStatus: "Healthy" },
  { name: "Jahmyr Gibbs", position: "RB", team: "DET", jerseyNumber: 26, age: 22, experience: 2, college: "Alabama", height: "5-9", weight: 199, injuryStatus: "Healthy" },
  { name: "Kenneth Walker III", position: "RB", team: "SEA", jerseyNumber: 9, age: 24, experience: 3, college: "Michigan State", height: "5-9", weight: 211, injuryStatus: "Healthy" },
  { name: "Derrick Henry", position: "RB", team: "BAL", jerseyNumber: 22, age: 30, experience: 9, college: "Alabama", height: "6-3", weight: 247, injuryStatus: "Healthy" },
  { name: "Tony Pollard", position: "RB", team: "TEN", jerseyNumber: 20, age: 27, experience: 6, college: "Memphis", height: "6-0", weight: 209, injuryStatus: "Healthy" },
  
  // More Running Backs
  { name: "Josh Jacobs", position: "RB", team: "GB", jerseyNumber: 8, age: 26, experience: 6, college: "Alabama", height: "5-10", weight: 223, injuryStatus: "Healthy" },
  { name: "Isiah Pacheco", position: "RB", team: "KC", jerseyNumber: 10, age: 25, experience: 3, college: "Rutgers", height: "5-10", weight: 215, injuryStatus: "Healthy" },
  { name: "De'Von Achane", position: "RB", team: "MIA", jerseyNumber: 28, age: 22, experience: 2, college: "Texas A&M", height: "5-9", weight: 188, injuryStatus: "Healthy" },
  { name: "James Cook", position: "RB", team: "BUF", jerseyNumber: 4, age: 25, experience: 3, college: "Georgia", height: "5-11", weight: 199, injuryStatus: "Healthy" },
  { name: "Rachaad White", position: "RB", team: "TB", jerseyNumber: 29, age: 25, experience: 3, college: "Arizona State", height: "6-0", weight: 214, injuryStatus: "Healthy" },
  { name: "Joe Mixon", position: "RB", team: "HOU", jerseyNumber: 28, age: 28, experience: 8, college: "Oklahoma", height: "6-1", weight: 220, injuryStatus: "Healthy" },
  { name: "Alvin Kamara", position: "RB", team: "NO", jerseyNumber: 41, age: 29, experience: 8, college: "Tennessee", height: "5-10", weight: 215, injuryStatus: "Healthy" },
  { name: "Aaron Jones", position: "RB", team: "MIN", jerseyNumber: 33, age: 30, experience: 8, college: "UTEP", height: "5-9", weight: 208, injuryStatus: "Healthy" },
  { name: "Najee Harris", position: "RB", team: "PIT", jerseyNumber: 22, age: 26, experience: 4, college: "Alabama", height: "6-1", weight: 232, injuryStatus: "Healthy" },
  { name: "Rhamondre Stevenson", position: "RB", team: "NE", jerseyNumber: 38, age: 26, experience: 4, college: "Oklahoma", height: "6-0", weight: 227, injuryStatus: "Healthy" },
  { name: "David Montgomery", position: "RB", team: "DET", jerseyNumber: 5, age: 27, experience: 6, college: "Iowa State", height: "5-10", weight: 224, injuryStatus: "Healthy" },
  { name: "Brian Robinson Jr.", position: "RB", team: "WAS", jerseyNumber: 8, age: 25, experience: 3, college: "Alabama", height: "6-1", weight: 228, injuryStatus: "Healthy" },
  { name: "Kyren Williams", position: "RB", team: "LAR", jerseyNumber: 23, age: 24, experience: 3, college: "Notre Dame", height: "5-9", weight: 194, injuryStatus: "Healthy" },
  { name: "Javonte Williams", position: "RB", team: "DEN", jerseyNumber: 33, age: 24, experience: 4, college: "North Carolina", height: "5-10", weight: 220, injuryStatus: "Healthy" },
  { name: "D'Andre Swift", position: "RB", team: "CHI", jerseyNumber: 4, age: 25, experience: 5, college: "Georgia", height: "5-8", weight: 212, injuryStatus: "Healthy" },
  { name: "James Conner", position: "RB", team: "ARI", jerseyNumber: 6, age: 29, experience: 8, college: "Pittsburgh", height: "6-1", weight: 233, injuryStatus: "Healthy" },
  { name: "Nick Chubb", position: "RB", team: "CLE", jerseyNumber: 24, age: 29, experience: 7, college: "Georgia", height: "5-11", weight: 227, injuryStatus: "Injured Reserve" },
  { name: "Zack Moss", position: "RB", team: "CIN", jerseyNumber: 31, age: 27, experience: 5, college: "Utah", height: "5-9", weight: 205, injuryStatus: "Healthy" },
  { name: "Jaylen Warren", position: "RB", team: "PIT", jerseyNumber: 30, age: 26, experience: 3, college: "Oklahoma State", height: "5-8", weight: 215, injuryStatus: "Healthy" },
  { name: "Tyjae Spears", position: "RB", team: "TEN", jerseyNumber: 2, age: 23, experience: 2, college: "Tulane", height: "5-10", weight: 201, injuryStatus: "Healthy" },
  
  // Wide Receivers
  { name: "CeeDee Lamb", position: "WR", team: "DAL", jerseyNumber: 88, age: 25, experience: 5, college: "Oklahoma", height: "6-2", weight: 198, injuryStatus: "Healthy" },
  { name: "Tyreek Hill", position: "WR", team: "MIA", jerseyNumber: 10, age: 30, experience: 9, college: "West Alabama", height: "5-10", weight: 185, injuryStatus: "Healthy" },
  { name: "Ja'Marr Chase", position: "WR", team: "CIN", jerseyNumber: 1, age: 24, experience: 4, college: "LSU", height: "6-0", weight: 201, injuryStatus: "Healthy" },
  { name: "Justin Jefferson", position: "WR", team: "MIN", jerseyNumber: 18, age: 25, experience: 5, college: "LSU", height: "6-1", weight: 195, injuryStatus: "Healthy" },
  { name: "A.J. Brown", position: "WR", team: "PHI", jerseyNumber: 11, age: 27, experience: 6, college: "Ole Miss", height: "6-0", weight: 226, injuryStatus: "Healthy" },
  { name: "Amon-Ra St. Brown", position: "WR", team: "DET", jerseyNumber: 14, age: 25, experience: 4, college: "USC", height: "5-11", weight: 197, injuryStatus: "Healthy" },
  { name: "Puka Nacua", position: "WR", team: "LAR", jerseyNumber: 17, age: 23, experience: 2, college: "BYU", height: "6-2", weight: 212, injuryStatus: "Healthy" },
  { name: "Garrett Wilson", position: "WR", team: "NYJ", jerseyNumber: 17, age: 24, experience: 3, college: "Ohio State", height: "5-11", weight: 183, injuryStatus: "Healthy" },
  { name: "Chris Olave", position: "WR", team: "NO", jerseyNumber: 12, age: 24, experience: 3, college: "Ohio State", height: "6-0", weight: 187, injuryStatus: "Questionable" },
  { name: "Davante Adams", position: "WR", team: "NYJ", jerseyNumber: 17, age: 32, experience: 11, college: "Fresno State", height: "6-1", weight: 215, injuryStatus: "Healthy" },
  
  // More Wide Receivers
  { name: "Mike Evans", position: "WR", team: "TB", jerseyNumber: 13, age: 31, experience: 11, college: "Texas A&M", height: "6-5", weight: 231, injuryStatus: "Healthy" },
  { name: "DK Metcalf", position: "WR", team: "SEA", jerseyNumber: 14, age: 27, experience: 6, college: "Ole Miss", height: "6-4", weight: 235, injuryStatus: "Healthy" },
  { name: "Brandon Aiyuk", position: "WR", team: "SF", jerseyNumber: 11, age: 26, experience: 5, college: "Arizona State", height: "6-0", weight: 200, injuryStatus: "Healthy" },
  { name: "Deebo Samuel", position: "WR", team: "SF", jerseyNumber: 19, age: 28, experience: 6, college: "South Carolina", height: "6-0", weight: 215, injuryStatus: "Healthy" },
  { name: "DJ Moore", position: "WR", team: "CHI", jerseyNumber: 2, age: 27, experience: 7, college: "Maryland", height: "5-11", weight: 210, injuryStatus: "Healthy" },
  { name: "Cooper Kupp", position: "WR", team: "LAR", jerseyNumber: 10, age: 31, experience: 8, college: "Eastern Washington", height: "6-2", weight: 208, injuryStatus: "Questionable" },
  { name: "Stefon Diggs", position: "WR", team: "HOU", jerseyNumber: 1, age: 31, experience: 10, college: "Maryland", height: "6-0", weight: 191, injuryStatus: "Healthy" },
  { name: "Calvin Ridley", position: "WR", team: "TEN", jerseyNumber: 0, age: 30, experience: 7, college: "Alabama", height: "6-1", weight: 190, injuryStatus: "Healthy" },
  { name: "DeVonta Smith", position: "WR", team: "PHI", jerseyNumber: 6, age: 26, experience: 4, college: "Alabama", height: "6-0", weight: 170, injuryStatus: "Healthy" },
  { name: "Michael Pittman Jr.", position: "WR", team: "IND", jerseyNumber: 11, age: 27, experience: 5, college: "USC", height: "6-4", weight: 223, injuryStatus: "Healthy" },
  { name: "Jaylen Waddle", position: "WR", team: "MIA", jerseyNumber: 17, age: 26, experience: 4, college: "Alabama", height: "5-10", weight: 182, injuryStatus: "Healthy" },
  { name: "Keenan Allen", position: "WR", team: "CHI", jerseyNumber: 13, age: 32, experience: 12, college: "California", height: "6-2", weight: 211, injuryStatus: "Healthy" },
  { name: "Amari Cooper", position: "WR", team: "BUF", jerseyNumber: 18, age: 30, experience: 10, college: "Alabama", height: "6-1", weight: 210, injuryStatus: "Healthy" },
  { name: "Tee Higgins", position: "WR", team: "CIN", jerseyNumber: 5, age: 25, experience: 5, college: "Clemson", height: "6-4", weight: 219, injuryStatus: "Questionable" },
  { name: "Terry McLaurin", position: "WR", team: "WAS", jerseyNumber: 17, age: 29, experience: 6, college: "Ohio State", height: "6-0", weight: 210, injuryStatus: "Healthy" },
  { name: "Drake London", position: "WR", team: "ATL", jerseyNumber: 5, age: 23, experience: 3, college: "USC", height: "6-4", weight: 213, injuryStatus: "Healthy" },
  { name: "Jordan Addison", position: "WR", team: "MIN", jerseyNumber: 3, age: 22, experience: 2, college: "USC", height: "5-11", weight: 173, injuryStatus: "Healthy" },
  { name: "Zay Flowers", position: "WR", team: "BAL", jerseyNumber: 4, age: 24, experience: 2, college: "Boston College", height: "5-9", weight: 182, injuryStatus: "Healthy" },
  { name: "Christian Watson", position: "WR", team: "GB", jerseyNumber: 9, age: 25, experience: 3, college: "North Dakota State", height: "6-4", weight: 208, injuryStatus: "Questionable" },
  { name: "Romeo Doubs", position: "WR", team: "GB", jerseyNumber: 87, age: 24, experience: 3, college: "Nevada", height: "6-2", weight: 204, injuryStatus: "Healthy" },
  { name: "George Pickens", position: "WR", team: "PIT", jerseyNumber: 14, age: 23, experience: 3, college: "Georgia", height: "6-3", weight: 195, injuryStatus: "Healthy" },
  { name: "Christian Kirk", position: "WR", team: "JAX", jerseyNumber: 13, age: 28, experience: 7, college: "Texas A&M", height: "5-11", weight: 200, injuryStatus: "Healthy" },
  { name: "Tyler Lockett", position: "WR", team: "SEA", jerseyNumber: 16, age: 32, experience: 10, college: "Kansas State", height: "5-10", weight: 182, injuryStatus: "Healthy" },
  { name: "Diontae Johnson", position: "WR", team: "BAL", jerseyNumber: 5, age: 28, experience: 6, college: "Toledo", height: "5-10", weight: 183, injuryStatus: "Healthy" },
  { name: "Marquise Brown", position: "WR", team: "KC", jerseyNumber: 5, age: 27, experience: 6, college: "Oklahoma", height: "5-9", weight: 170, injuryStatus: "Healthy" },
  
  // Tight Ends
  { name: "Travis Kelce", position: "TE", team: "KC", jerseyNumber: 87, age: 35, experience: 12, college: "Cincinnati", height: "6-5", weight: 260, injuryStatus: "Healthy" },
  { name: "Sam LaPorta", position: "TE", team: "DET", jerseyNumber: 87, age: 23, experience: 2, college: "Iowa", height: "6-4", weight: 245, injuryStatus: "Healthy" },
  { name: "Mark Andrews", position: "TE", team: "BAL", jerseyNumber: 89, age: 29, experience: 7, college: "Oklahoma", height: "6-5", weight: 256, injuryStatus: "Healthy" },
  { name: "Trey McBride", position: "TE", team: "ARI", jerseyNumber: 85, age: 25, experience: 3, college: "Colorado State", height: "6-4", weight: 246, injuryStatus: "Healthy" },
  { name: "George Kittle", position: "TE", team: "SF", jerseyNumber: 85, age: 31, experience: 8, college: "Iowa", height: "6-4", weight: 250, injuryStatus: "Healthy" },
  { name: "Dalton Kincaid", position: "TE", team: "BUF", jerseyNumber: 86, age: 25, experience: 2, college: "Utah", height: "6-4", weight: 240, injuryStatus: "Healthy" },
  { name: "T.J. Hockenson", position: "TE", team: "MIN", jerseyNumber: 87, age: 27, experience: 6, college: "Iowa", height: "6-5", weight: 251, injuryStatus: "Questionable" },
  { name: "Kyle Pitts", position: "TE", team: "ATL", jerseyNumber: 8, age: 24, experience: 4, college: "Florida", height: "6-6", weight: 245, injuryStatus: "Healthy" },
  { name: "Dallas Goedert", position: "TE", team: "PHI", jerseyNumber: 88, age: 29, experience: 7, college: "South Dakota State", height: "6-5", weight: 256, injuryStatus: "Healthy" },
  { name: "Evan Engram", position: "TE", team: "JAX", jerseyNumber: 17, age: 30, experience: 8, college: "Ole Miss", height: "6-3", weight: 234, injuryStatus: "Healthy" },
  
  // More Tight Ends
  { name: "David Njoku", position: "TE", team: "CLE", jerseyNumber: 85, age: 28, experience: 8, college: "Miami", height: "6-4", weight: 246, injuryStatus: "Healthy" },
  { name: "Jake Ferguson", position: "TE", team: "DAL", jerseyNumber: 87, age: 25, experience: 3, college: "Wisconsin", height: "6-5", weight: 244, injuryStatus: "Healthy" },
  { name: "Brock Bowers", position: "TE", team: "LV", jerseyNumber: 89, age: 21, experience: 1, college: "Georgia", height: "6-3", weight: 243, injuryStatus: "Healthy" },
  { name: "Dalton Schultz", position: "TE", team: "HOU", jerseyNumber: 86, age: 28, experience: 7, college: "Stanford", height: "6-5", weight: 244, injuryStatus: "Healthy" },
  { name: "Cole Kmet", position: "TE", team: "CHI", jerseyNumber: 85, age: 25, experience: 5, college: "Notre Dame", height: "6-6", weight: 260, injuryStatus: "Healthy" },
  { name: "Pat Freiermuth", position: "TE", team: "PIT", jerseyNumber: 88, age: 26, experience: 4, college: "Penn State", height: "6-5", weight: 251, injuryStatus: "Healthy" },
  { name: "Tucker Kraft", position: "TE", team: "GB", jerseyNumber: 85, age: 24, experience: 2, college: "South Dakota State", height: "6-5", weight: 254, injuryStatus: "Healthy" },
  { name: "Isaiah Likely", position: "TE", team: "BAL", jerseyNumber: 80, age: 24, experience: 3, college: "Coastal Carolina", height: "6-4", weight: 241, injuryStatus: "Healthy" },
  { name: "Chigoziem Okonkwo", position: "TE", team: "TEN", jerseyNumber: 85, age: 25, experience: 3, college: "Maryland", height: "6-3", weight: 238, injuryStatus: "Healthy" },
  { name: "Tyler Higbee", position: "TE", team: "LAR", jerseyNumber: 89, age: 31, experience: 9, college: "Western Kentucky", height: "6-6", weight: 255, injuryStatus: "Questionable" },
  
  // Kickers
  { name: "Justin Tucker", position: "K", team: "BAL", jerseyNumber: 9, age: 35, experience: 13, college: "Texas", height: "6-1", weight: 188, injuryStatus: "Healthy" },
  { name: "Harrison Butker", position: "K", team: "KC", jerseyNumber: 7, age: 29, experience: 8, college: "Georgia Tech", height: "6-4", weight: 196, injuryStatus: "Healthy" },
  { name: "Jake Elliott", position: "K", team: "PHI", jerseyNumber: 4, age: 29, experience: 8, college: "Memphis", height: "5-9", weight: 167, injuryStatus: "Healthy" },
  { name: "Brandon Aubrey", position: "K", team: "DAL", jerseyNumber: 17, age: 29, experience: 2, college: "Notre Dame", height: "5-10", weight: 183, injuryStatus: "Healthy" },
  { name: "Younghoe Koo", position: "K", team: "ATL", jerseyNumber: 7, age: 30, experience: 7, college: "Georgia Southern", height: "5-9", weight: 184, injuryStatus: "Healthy" },
  { name: "Cameron Dicker", position: "K", team: "LAC", jerseyNumber: 11, age: 24, experience: 3, college: "Texas", height: "6-1", weight: 223, injuryStatus: "Healthy" },
  { name: "Tyler Bass", position: "K", team: "BUF", jerseyNumber: 2, age: 27, experience: 5, college: "Georgia Southern", height: "5-10", weight: 183, injuryStatus: "Healthy" },
  { name: "Jake Moody", position: "K", team: "SF", jerseyNumber: 4, age: 25, experience: 2, college: "Michigan", height: "6-1", weight: 210, injuryStatus: "Healthy" },
  { name: "Jason Myers", position: "K", team: "SEA", jerseyNumber: 5, age: 33, experience: 10, college: "Marist", height: "5-10", weight: 190, injuryStatus: "Healthy" },
  { name: "Evan McPherson", position: "K", team: "CIN", jerseyNumber: 2, age: 25, experience: 4, college: "Florida", height: "5-11", weight: 185, injuryStatus: "Healthy" },
  { name: "Matt Gay", position: "K", team: "IND", jerseyNumber: 7, age: 30, experience: 6, college: "Utah", height: "6-0", weight: 232, injuryStatus: "Healthy" },
  { name: "Cairo Santos", position: "K", team: "CHI", jerseyNumber: 8, age: 33, experience: 11, college: "Tulane", height: "5-8", weight: 175, injuryStatus: "Healthy" },
  { name: "Greg Zuerlein", position: "K", team: "NYJ", jerseyNumber: 9, age: 37, experience: 13, college: "Missouri Western", height: "6-0", weight: 191, injuryStatus: "Healthy" },
  { name: "Daniel Carlson", position: "K", team: "LV", jerseyNumber: 2, age: 29, experience: 7, college: "Auburn", height: "6-5", weight: 215, injuryStatus: "Healthy" },
  { name: "Ka'imi Fairbairn", position: "K", team: "HOU", jerseyNumber: 15, age: 30, experience: 9, college: "UCLA", height: "6-0", weight: 183, injuryStatus: "Healthy" },
  
  // More Depth Players and Rookies
  // Additional QBs - Backups and Starters
  { name: "Daniel Jones", position: "QB", team: "NYG", jerseyNumber: 8, age: 27, experience: 6, college: "Duke", height: "6-5", weight: 221, injuryStatus: "Healthy" },
  { name: "Kenny Pickett", position: "QB", team: "PHI", jerseyNumber: 7, age: 26, experience: 3, college: "Pittsburgh", height: "6-3", weight: 220, injuryStatus: "Healthy" },
  { name: "Desmond Ridder", position: "QB", team: "ARI", jerseyNumber: 9, age: 25, experience: 3, college: "Cincinnati", height: "6-3", weight: 211, injuryStatus: "Healthy" },
  { name: "Gardner Minshew", position: "QB", team: "LV", jerseyNumber: 15, age: 28, experience: 6, college: "Washington State", height: "6-1", weight: 225, injuryStatus: "Healthy" },
  { name: "Jimmy Garoppolo", position: "QB", team: "LAR", jerseyNumber: 11, age: 33, experience: 11, college: "Eastern Illinois", height: "6-2", weight: 225, injuryStatus: "Healthy" },
  { name: "Aidan O'Connell", position: "QB", team: "LV", jerseyNumber: 12, age: 26, experience: 2, college: "Purdue", height: "6-3", weight: 210, injuryStatus: "Healthy" },
  { name: "Malik Willis", position: "QB", team: "GB", jerseyNumber: 2, age: 25, experience: 3, college: "Liberty", height: "6-0", weight: 219, injuryStatus: "Healthy" },
  { name: "Tyler Huntley", position: "QB", team: "MIA", jerseyNumber: 18, age: 26, experience: 4, college: "Utah", height: "6-1", weight: 205, injuryStatus: "Healthy" },
  { name: "Hendon Hooker", position: "QB", team: "DET", jerseyNumber: 2, age: 26, experience: 2, college: "Tennessee", height: "6-3", weight: 217, injuryStatus: "Healthy" },
  { name: "Tommy DeVito", position: "QB", team: "NYG", jerseyNumber: 15, age: 26, experience: 2, college: "Syracuse", height: "6-2", weight: 210, injuryStatus: "Healthy" },
  
  // Additional RBs - Handcuffs and Depth
  { name: "Elijah Mitchell", position: "RB", team: "SF", jerseyNumber: 25, age: 26, experience: 4, college: "Louisiana", height: "5-10", weight: 200, injuryStatus: "Healthy" },
  { name: "Khalil Herbert", position: "RB", team: "CHI", jerseyNumber: 24, age: 26, experience: 4, college: "Virginia Tech", height: "5-9", weight: 212, injuryStatus: "Healthy" },
  { name: "Rico Dowdle", position: "RB", team: "DAL", jerseyNumber: 23, age: 26, experience: 4, college: "South Carolina", height: "6-0", weight: 215, injuryStatus: "Healthy" },
  { name: "Zach Charbonnet", position: "RB", team: "SEA", jerseyNumber: 26, age: 23, experience: 2, college: "UCLA", height: "6-1", weight: 214, injuryStatus: "Healthy" },
  { name: "Chase Brown", position: "RB", team: "CIN", jerseyNumber: 30, age: 24, experience: 2, college: "Illinois", height: "5-9", weight: 205, injuryStatus: "Healthy" },
  { name: "Tank Bigsby", position: "RB", team: "JAX", jerseyNumber: 4, age: 23, experience: 2, college: "Auburn", height: "6-0", weight: 213, injuryStatus: "Healthy" },
  { name: "Roschon Johnson", position: "RB", team: "CHI", jerseyNumber: 23, age: 23, experience: 2, college: "Texas", height: "6-0", weight: 219, injuryStatus: "Healthy" },
  { name: "Kendre Miller", position: "RB", team: "NO", jerseyNumber: 25, age: 22, experience: 2, college: "TCU", height: "5-11", weight: 215, injuryStatus: "Questionable" },
  { name: "Dameon Pierce", position: "RB", team: "HOU", jerseyNumber: 31, age: 24, experience: 3, college: "Florida", height: "5-10", weight: 218, injuryStatus: "Healthy" },
  { name: "Zamir White", position: "RB", team: "LV", jerseyNumber: 35, age: 25, experience: 3, college: "Georgia", height: "6-0", weight: 214, injuryStatus: "Healthy" },
  { name: "Tyler Allgeier", position: "RB", team: "ATL", jerseyNumber: 25, age: 24, experience: 3, college: "BYU", height: "5-11", weight: 224, injuryStatus: "Healthy" },
  { name: "Samaje Perine", position: "RB", team: "DEN", jerseyNumber: 25, age: 29, experience: 8, college: "Oklahoma", height: "5-11", weight: 240, injuryStatus: "Healthy" },
  { name: "Chuba Hubbard", position: "RB", team: "CAR", jerseyNumber: 30, age: 25, experience: 4, college: "Oklahoma State", height: "6-0", weight: 210, injuryStatus: "Healthy" },
  { name: "Miles Sanders", position: "RB", team: "CAR", jerseyNumber: 6, age: 27, experience: 6, college: "Penn State", height: "5-11", weight: 211, injuryStatus: "Healthy" },
  { name: "AJ Dillon", position: "RB", team: "GB", jerseyNumber: 28, age: 26, experience: 5, college: "Boston College", height: "6-0", weight: 247, injuryStatus: "Healthy" },
  { name: "Antonio Gibson", position: "RB", team: "NE", jerseyNumber: 28, age: 26, experience: 5, college: "Memphis", height: "6-0", weight: 228, injuryStatus: "Healthy" },
  { name: "Gus Edwards", position: "RB", team: "LAC", jerseyNumber: 4, age: 29, experience: 7, college: "Rutgers", height: "6-1", weight: 238, injuryStatus: "Healthy" },
  { name: "Devin Singletary", position: "RB", team: "NYG", jerseyNumber: 26, age: 27, experience: 6, college: "Florida Atlantic", height: "5-7", weight: 203, injuryStatus: "Healthy" },
  { name: "Jerome Ford", position: "RB", team: "CLE", jerseyNumber: 34, age: 25, experience: 3, college: "Cincinnati", height: "5-10", weight: 210, injuryStatus: "Healthy" },
  { name: "Ezekiel Elliott", position: "RB", team: "DAL", jerseyNumber: 21, age: 29, experience: 9, college: "Ohio State", height: "6-0", weight: 228, injuryStatus: "Healthy" },
  
  // Additional WRs - WR2s, WR3s, and Rookies
  { name: "Rashee Rice", position: "WR", team: "KC", jerseyNumber: 4, age: 24, experience: 2, college: "SMU", height: "6-1", weight: 204, injuryStatus: "Healthy" },
  { name: "Tank Dell", position: "WR", team: "HOU", jerseyNumber: 3, age: 25, experience: 2, college: "Houston", height: "5-8", weight: 165, injuryStatus: "Healthy" },
  { name: "Jaxon Smith-Njigba", position: "WR", team: "SEA", jerseyNumber: 11, age: 22, experience: 2, college: "Ohio State", height: "6-0", weight: 196, injuryStatus: "Healthy" },
  { name: "Quentin Johnston", position: "WR", team: "LAC", jerseyNumber: 1, age: 23, experience: 2, college: "TCU", height: "6-3", weight: 208, injuryStatus: "Healthy" },
  { name: "Marvin Harrison Jr.", position: "WR", team: "ARI", jerseyNumber: 18, age: 22, experience: 1, college: "Ohio State", height: "6-3", weight: 209, injuryStatus: "Healthy" },
  { name: "Rome Odunze", position: "WR", team: "CHI", jerseyNumber: 15, age: 22, experience: 1, college: "Washington", height: "6-3", weight: 212, injuryStatus: "Healthy" },
  { name: "Malik Nabers", position: "WR", team: "NYG", jerseyNumber: 9, age: 21, experience: 1, college: "LSU", height: "6-0", weight: 200, injuryStatus: "Healthy" },
  { name: "Brian Thomas Jr.", position: "WR", team: "JAX", jerseyNumber: 3, age: 21, experience: 1, college: "LSU", height: "6-3", weight: 209, injuryStatus: "Healthy" },
  { name: "Xavier Worthy", position: "WR", team: "KC", jerseyNumber: 1, age: 21, experience: 1, college: "Texas", height: "5-11", weight: 165, injuryStatus: "Healthy" },
  { name: "Ladd McConkey", position: "WR", team: "LAC", jerseyNumber: 15, age: 22, experience: 1, college: "Georgia", height: "6-0", weight: 186, injuryStatus: "Healthy" },
  { name: "Josh Downs", position: "WR", team: "IND", jerseyNumber: 1, age: 23, experience: 2, college: "North Carolina", height: "5-10", weight: 171, injuryStatus: "Healthy" },
  { name: "Jameson Williams", position: "WR", team: "DET", jerseyNumber: 9, age: 23, experience: 3, college: "Alabama", height: "6-1", weight: 179, injuryStatus: "Healthy" },
  { name: "Treylon Burks", position: "WR", team: "TEN", jerseyNumber: 16, age: 24, experience: 3, college: "Arkansas", height: "6-2", weight: 225, injuryStatus: "Healthy" },
  { name: "Jahan Dotson", position: "WR", team: "PHI", jerseyNumber: 3, age: 24, experience: 3, college: "Penn State", height: "5-11", weight: 182, injuryStatus: "Healthy" },
  { name: "Khalil Shakir", position: "WR", team: "BUF", jerseyNumber: 10, age: 24, experience: 3, college: "Boise State", height: "6-0", weight: 190, injuryStatus: "Healthy" },
  { name: "Rashid Shaheed", position: "WR", team: "NO", jerseyNumber: 22, age: 26, experience: 3, college: "Weber State", height: "6-0", weight: 180, injuryStatus: "Healthy" },
  { name: "Wan'Dale Robinson", position: "WR", team: "NYG", jerseyNumber: 17, age: 23, experience: 3, college: "Kentucky", height: "5-8", weight: 185, injuryStatus: "Healthy" },
  { name: "Rondale Moore", position: "WR", team: "ARI", jerseyNumber: 4, age: 24, experience: 4, college: "Purdue", height: "5-7", weight: 180, injuryStatus: "Healthy" },
  { name: "Elijah Moore", position: "WR", team: "CLE", jerseyNumber: 8, age: 24, experience: 4, college: "Ole Miss", height: "5-9", weight: 178, injuryStatus: "Healthy" },
  { name: "Curtis Samuel", position: "WR", team: "BUF", jerseyNumber: 4, age: 28, experience: 8, college: "Ohio State", height: "5-11", weight: 195, injuryStatus: "Healthy" },
  { name: "Darius Slayton", position: "WR", team: "NYG", jerseyNumber: 86, age: 27, experience: 6, college: "Auburn", height: "6-1", weight: 190, injuryStatus: "Healthy" },
  { name: "Jakobi Meyers", position: "WR", team: "LV", jerseyNumber: 16, age: 28, experience: 6, college: "NC State", height: "6-2", weight: 200, injuryStatus: "Healthy" },
  { name: "Courtland Sutton", position: "WR", team: "DEN", jerseyNumber: 14, age: 29, experience: 7, college: "SMU", height: "6-4", weight: 216, injuryStatus: "Healthy" },
  { name: "Jerry Jeudy", position: "WR", team: "CLE", jerseyNumber: 3, age: 25, experience: 5, college: "Alabama", height: "6-1", weight: 193, injuryStatus: "Healthy" },
  { name: "Adam Thielen", position: "WR", team: "CAR", jerseyNumber: 19, age: 34, experience: 11, college: "Minnesota State", height: "6-2", weight: 200, injuryStatus: "Healthy" },
  
  // Additional TEs - TE2s and Rookies
  { name: "Luke Musgrave", position: "TE", team: "GB", jerseyNumber: 88, age: 24, experience: 2, college: "Oregon State", height: "6-6", weight: 253, injuryStatus: "Healthy" },
  { name: "Michael Mayer", position: "TE", team: "LV", jerseyNumber: 87, age: 23, experience: 2, college: "Notre Dame", height: "6-4", weight: 265, injuryStatus: "Healthy" },
  { name: "Darnell Washington", position: "TE", team: "PIT", jerseyNumber: 84, age: 23, experience: 2, college: "Georgia", height: "6-7", weight: 264, injuryStatus: "Healthy" },
  { name: "Cade Otton", position: "TE", team: "TB", jerseyNumber: 88, age: 25, experience: 3, college: "Washington", height: "6-5", weight: 247, injuryStatus: "Healthy" },
  { name: "Greg Dulcich", position: "TE", team: "DEN", jerseyNumber: 80, age: 24, experience: 3, college: "UCLA", height: "6-4", weight: 243, injuryStatus: "Questionable" },
  { name: "Juwan Johnson", position: "TE", team: "NO", jerseyNumber: 83, age: 28, experience: 5, college: "Oregon", height: "6-4", weight: 231, injuryStatus: "Healthy" },
  { name: "Hunter Henry", position: "TE", team: "NE", jerseyNumber: 85, age: 30, experience: 9, college: "Arkansas", height: "6-5", weight: 250, injuryStatus: "Healthy" },
  { name: "Taysom Hill", position: "TE", team: "NO", jerseyNumber: 7, age: 34, experience: 8, college: "BYU", height: "6-2", weight: 221, injuryStatus: "Healthy" },
  { name: "Noah Fant", position: "TE", team: "SEA", jerseyNumber: 87, age: 27, experience: 6, college: "Iowa", height: "6-4", weight: 249, injuryStatus: "Healthy" },
  { name: "Jonnu Smith", position: "TE", team: "MIA", jerseyNumber: 9, age: 29, experience: 8, college: "Florida International", height: "6-3", weight: 248, injuryStatus: "Healthy" },
  
  // Additional Defense/Special Teams Units
  { name: "Ravens DST", position: "DST", team: "BAL", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "49ers DST", position: "DST", team: "SF", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Cowboys DST", position: "DST", team: "DAL", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Bills DST", position: "DST", team: "BUF", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Browns DST", position: "DST", team: "CLE", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Jets DST", position: "DST", team: "NYJ", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Chiefs DST", position: "DST", team: "KC", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Steelers DST", position: "DST", team: "PIT", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Dolphins DST", position: "DST", team: "MIA", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Eagles DST", position: "DST", team: "PHI", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Packers DST", position: "DST", team: "GB", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Saints DST", position: "DST", team: "NO", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Texans DST", position: "DST", team: "HOU", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Vikings DST", position: "DST", team: "MIN", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Bengals DST", position: "DST", team: "CIN", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" },
  { name: "Lions DST", position: "DST", team: "DET", jerseyNumber: 0, age: 0, experience: 0, college: "N/A", height: "N/A", weight: 0, injuryStatus: "Healthy" }
];

// ADP Data for top players (2025 projections)
const ADP_DATA = [
  { playerName: "Christian McCaffrey", overallAdp: 1.2, positionAdp: 1, pprAdp: 1.1, halfPprAdp: 1.2, dynastyAdp: 2.5, bestBallAdp: 1.3, trending: "steady" },
  { playerName: "CeeDee Lamb", overallAdp: 2.1, positionAdp: 1, pprAdp: 1.8, halfPprAdp: 2.0, dynastyAdp: 1.5, bestBallAdp: 2.0, trending: "up" },
  { playerName: "Tyreek Hill", overallAdp: 3.5, positionAdp: 2, pprAdp: 2.9, halfPprAdp: 3.2, dynastyAdp: 8.5, bestBallAdp: 3.1, trending: "down" },
  { playerName: "Ja'Marr Chase", overallAdp: 4.2, positionAdp: 3, pprAdp: 3.8, halfPprAdp: 4.0, dynastyAdp: 1.2, bestBallAdp: 3.9, trending: "up" },
  { playerName: "Justin Jefferson", overallAdp: 4.8, positionAdp: 4, pprAdp: 4.2, halfPprAdp: 4.5, dynastyAdp: 1.0, bestBallAdp: 4.5, trending: "steady" },
  { playerName: "Bijan Robinson", overallAdp: 5.5, positionAdp: 2, pprAdp: 5.8, halfPprAdp: 5.6, dynastyAdp: 3.0, bestBallAdp: 5.2, trending: "up" },
  { playerName: "Breece Hall", overallAdp: 6.3, positionAdp: 3, pprAdp: 6.5, halfPprAdp: 6.4, dynastyAdp: 4.5, bestBallAdp: 6.0, trending: "steady" },
  { playerName: "A.J. Brown", overallAdp: 7.8, positionAdp: 5, pprAdp: 7.2, halfPprAdp: 7.5, dynastyAdp: 10.5, bestBallAdp: 7.5, trending: "steady" },
  { playerName: "Jonathan Taylor", overallAdp: 9.2, positionAdp: 4, pprAdp: 10.5, halfPprAdp: 9.8, dynastyAdp: 12.0, bestBallAdp: 8.9, trending: "down" },
  { playerName: "Amon-Ra St. Brown", overallAdp: 10.5, positionAdp: 6, pprAdp: 8.9, halfPprAdp: 9.5, dynastyAdp: 7.5, bestBallAdp: 10.2, trending: "up" },
  { playerName: "Josh Allen", overallAdp: 15.5, positionAdp: 1, pprAdp: 16.2, halfPprAdp: 15.8, dynastyAdp: 25.0, bestBallAdp: 14.5, trending: "steady" },
  { playerName: "Saquon Barkley", overallAdp: 11.8, positionAdp: 5, pprAdp: 12.5, halfPprAdp: 12.0, dynastyAdp: 18.5, bestBallAdp: 11.5, trending: "up" },
  { playerName: "Puka Nacua", overallAdp: 13.2, positionAdp: 7, pprAdp: 11.8, halfPprAdp: 12.5, dynastyAdp: 6.0, bestBallAdp: 12.8, trending: "up" },
  { playerName: "Travis Etienne Jr.", overallAdp: 14.5, positionAdp: 6, pprAdp: 15.2, halfPprAdp: 14.8, dynastyAdp: 15.5, bestBallAdp: 14.0, trending: "steady" },
  { playerName: "Garrett Wilson", overallAdp: 16.8, positionAdp: 8, pprAdp: 14.5, halfPprAdp: 15.5, dynastyAdp: 5.5, bestBallAdp: 16.2, trending: "up" },
  { playerName: "Lamar Jackson", overallAdp: 18.5, positionAdp: 2, pprAdp: 19.8, halfPprAdp: 19.0, dynastyAdp: 28.0, bestBallAdp: 17.5, trending: "steady" },
  { playerName: "Chris Olave", overallAdp: 19.2, positionAdp: 9, pprAdp: 17.5, halfPprAdp: 18.2, dynastyAdp: 11.0, bestBallAdp: 18.8, trending: "down" },
  { playerName: "Jahmyr Gibbs", overallAdp: 20.5, positionAdp: 7, pprAdp: 18.9, halfPprAdp: 19.5, dynastyAdp: 9.0, bestBallAdp: 20.0, trending: "up" },
  { playerName: "Travis Kelce", overallAdp: 22.5, positionAdp: 1, pprAdp: 20.2, halfPprAdp: 21.0, dynastyAdp: 45.0, bestBallAdp: 23.5, trending: "down" },
  { playerName: "Davante Adams", overallAdp: 24.8, positionAdp: 10, pprAdp: 22.5, halfPprAdp: 23.5, dynastyAdp: 55.0, bestBallAdp: 25.2, trending: "down" },
];

// Breaking News Data
const BREAKING_NEWS_DATA = [
  {
    title: "Joe Burrow Limited in Practice with Wrist Injury",
    description: "Bengals QB Joe Burrow was limited in Thursday's practice with a lingering wrist issue. Coach Zac Taylor says he expects Burrow to play Sunday.",
    category: "injury",
    impact: "medium",
    fantasyRelevance: "Monitor Burrow's status heading into Sunday. Consider Jake Browning as a backup option if Burrow is ruled out.",
    source: "ESPN",
    isBreaking: true,
    playerName: "Joe Burrow"
  },
  {
    title: "Christian McCaffrey Questionable for Week 18",
    description: "49ers RB Christian McCaffrey is dealing with a calf strain and is listed as questionable for Sunday's game against the Cardinals.",
    category: "injury",
    impact: "high",
    fantasyRelevance: "CMC managers should grab Elijah Mitchell immediately. If McCaffrey sits, Mitchell becomes a must-start RB1.",
    source: "NFL Network",
    isBreaking: true,
    playerName: "Christian McCaffrey"
  },
  {
    title: "Calvin Ridley Traded to Titans",
    description: "The Tennessee Titans have acquired WR Calvin Ridley from the Jacksonville Jaguars in exchange for a 2025 second-round pick.",
    category: "trade",
    impact: "high",
    fantasyRelevance: "Ridley's value increases significantly moving to Tennessee. Will Levis gets a true WR1. Downgrade all Jaguars pass catchers.",
    source: "Adam Schefter",
    isBreaking: true,
    playerName: "Calvin Ridley"
  },
  {
    title: "T.J. Hockenson Activated from IR",
    description: "Vikings TE T.J. Hockenson has been activated from injured reserve and will play Sunday against the Packers.",
    category: "injury",
    impact: "high",
    fantasyRelevance: "Hockenson immediately returns to TE1 status. Fire him up in all formats, especially in playoff matchups.",
    source: "Vikings Official",
    isBreaking: false,
    playerName: "T.J. Hockenson"
  },
  {
    title: "Chris Olave Ruled Out for Sunday",
    description: "Saints WR Chris Olave has been ruled out for Sunday's game with a concussion. This is his second concussion this season.",
    category: "injury",
    impact: "high",
    fantasyRelevance: "Rashid Shaheed becomes a must-start WR2. Alvin Kamara should see increased targets in the passing game.",
    source: "Saints Beat Reporter",
    isBreaking: true,
    playerName: "Chris Olave"
  }
];

// Players to Watch Data
const PLAYERS_TO_WATCH_DATA = [
  {
    playerName: "Jaylen Warren",
    reason: "With Najee Harris dealing with knee issues, Warren could see 15+ touches and becomes an instant RB2 with upside.",
    category: "breakout",
    weeklyRank: 5,
    seasonRank: 28,
    targetPrice: 5200,
    confidence: 0.85
  },
  {
    playerName: "Tank Dell",
    reason: "With Nico Collins out, Dell is the clear WR1 for C.J. Stroud. Expecting 10+ targets and WR2 numbers.",
    category: "sleeper",
    weeklyRank: 12,
    seasonRank: 35,
    targetPrice: 5500,
    confidence: 0.78
  },
  {
    playerName: "Trey McBride",
    reason: "Seeing elite target share (28%) over last 4 weeks. Set and forget TE1 with massive ceiling in PPR formats.",
    category: "breakout",
    weeklyRank: 3,
    seasonRank: 4,
    targetPrice: 6200,
    confidence: 0.92
  },
  {
    playerName: "Jordan Addison",
    reason: "With Jefferson drawing double coverage, Addison is averaging 8 targets per game. Smash play in DFS tournaments.",
    category: "sleeper",
    weeklyRank: 18,
    seasonRank: 42,
    targetPrice: 5000,
    confidence: 0.75
  },
  {
    playerName: "James Cook",
    reason: "Buffalo's bell cow back with 20+ touches in 3 straight games. Elite matchup against Miami's 28th ranked run defense.",
    category: "breakout",
    weeklyRank: 8,
    seasonRank: 15,
    targetPrice: 6800,
    confidence: 0.88
  }
];

export class NFLDataService {
  // Initialize all NFL data
  async initializeNFLData() {
    try {
      // Insert teams
      await this.insertTeams();
      
      // Insert players
      await this.insertPlayers();
      
      // Insert ADP data
      await this.insertADPData();
      
      // Insert breaking news
      await this.insertBreakingNews();
      
      // Insert players to watch
      await this.insertPlayersToWatch();
      
      // Generate initial predictions
      await this.generatePredictions();
      
      console.log("NFL data initialization complete!");
    } catch (error) {
      console.error("Error initializing NFL data:", error);
    }
  }
  
  private async insertTeams() {
    for (const team of NFL_TEAMS) {
      try {
        await db.insert(teams)
          .values(team)
          .onConflictDoNothing();
      } catch (error) {
        console.error(`Error inserting team ${team.abbreviation}:`, error);
      }
    }
  }
  
  private async insertPlayers() {
    for (const playerData of TOP_PLAYERS_DATA) {
      try {
        // Find team ID
        const [team] = await db.select().from(teams).where(eq(teams.abbreviation, playerData.team));
        if (team) {
          await db.insert(nflPlayers)
            .values({
              ...playerData,
              teamId: team.id,
              espnId: `espn_${playerData.name.toLowerCase().replace(/ /g, '_')}`
            })
            .onConflictDoNothing();
        }
      } catch (error) {
        console.error(`Error inserting player ${playerData.name}:`, error);
      }
    }
  }
  
  private async insertADPData() {
    for (const adpItem of ADP_DATA) {
      try {
        // Find player ID
        const [player] = await db.select().from(nflPlayers).where(eq(nflPlayers.name, adpItem.playerName));
        if (player) {
          await db.insert(adp)
            .values({
              playerId: player.id,
              ...adpItem,
              trendValue: adpItem.trending === "up" ? 2.5 : adpItem.trending === "down" ? -2.5 : 0
            });
        }
      } catch (error) {
        console.error(`Error inserting ADP for ${adpItem.playerName}:`, error);
      }
    }
  }
  
  private async insertBreakingNews() {
    for (const news of BREAKING_NEWS_DATA) {
      try {
        // Find player ID if applicable
        let playerId = null;
        if (news.playerName) {
          const [player] = await db.select().from(nflPlayers).where(eq(nflPlayers.name, news.playerName));
          if (player) playerId = player.id;
        }
        
        await db.insert(breakingNews)
          .values({
            ...news,
            playerId,
            teamId: null, // Would need to add team-specific news
            publishedAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000) // Random time in last 24 hours
          });
      } catch (error) {
        console.error(`Error inserting breaking news:`, error);
      }
    }
  }
  
  private async insertPlayersToWatch() {
    for (const watchItem of PLAYERS_TO_WATCH_DATA) {
      try {
        // Find player ID
        const [player] = await db.select().from(nflPlayers).where(eq(nflPlayers.name, watchItem.playerName));
        if (player) {
          await db.insert(playersToWatch)
            .values({
              playerId: player.id,
              ...watchItem,
              validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Valid for 1 week
            });
        }
      } catch (error) {
        console.error(`Error inserting player to watch:`, error);
      }
    }
  }
  
  private async generatePredictions() {
    const allPlayers = await db.select().from(nflPlayers);
    const currentWeek = 18; // Adjust based on actual week
    const season = 2025;
    
    for (const player of allPlayers) {
      try {
        // Generate realistic fantasy points based on position
        let projectedPoints = 0;
        let confidence = 0;
        
        switch (player.position) {
          case "QB":
            projectedPoints = 18 + Math.random() * 12; // 18-30 points
            confidence = 0.7 + Math.random() * 0.25;
            break;
          case "RB":
            projectedPoints = 10 + Math.random() * 15; // 10-25 points
            confidence = 0.65 + Math.random() * 0.3;
            break;
          case "WR":
            projectedPoints = 8 + Math.random() * 14; // 8-22 points
            confidence = 0.6 + Math.random() * 0.35;
            break;
          case "TE":
            projectedPoints = 6 + Math.random() * 10; // 6-16 points
            confidence = 0.65 + Math.random() * 0.3;
            break;
          default:
            projectedPoints = 5 + Math.random() * 5;
            confidence = 0.5 + Math.random() * 0.3;
        }
        
        // Adjust for injury status
        if (player.injuryStatus === "Questionable") {
          projectedPoints *= 0.85;
          confidence *= 0.8;
        } else if (player.injuryStatus === "Doubtful") {
          projectedPoints *= 0.3;
          confidence *= 0.4;
        }
        
        const [team] = await db.select().from(teams).where(eq(teams.id, player.teamId!));
        
        await db.insert(predictions)
          .values({
            playerId: player.id.toString(),
            playerName: player.name,
            position: player.position,
            team: team?.abbreviation || "FA",
            week: currentWeek,
            season,
            projectedPoints: projectedPoints.toFixed(1),
            confidence: Math.floor(confidence * 100),
            gameDate: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000)
          });
      } catch (error) {
        console.error(`Error generating prediction for ${player.name}:`, error);
      }
    }
  }
  
  // Fetch data based on user tier
  async getDataForTier(tier: string, dataType: string) {
    const now = new Date();
    
    switch (tier) {
      case "gold":
        // Gold tier gets live data - fetch fresh from API or return latest from DB
        return await this.getLiveData(dataType);
        
      case "silver":
        // Silver tier gets weekly updates
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return await this.getDataSince(dataType, weekAgo);
        
      case "bronze":
      default:
        // Bronze tier gets season-start data only
        const seasonStart = new Date(2025, 8, 1); // September 1, 2025
        return await this.getDataSince(dataType, seasonStart);
    }
  }
  
  private async getLiveData(dataType: string) {
    // In production, this would fetch from ESPN API
    // For now, return latest from DB
    switch (dataType) {
      case "predictions":
        return await db.select().from(predictions).orderBy(predictions.createdAt);
      case "news":
        return await db.select().from(breakingNews).orderBy(breakingNews.publishedAt);
      case "playersToWatch":
        return await db.select().from(playersToWatch).orderBy(playersToWatch.updatedAt);
      default:
        return [];
    }
  }
  
  private async getDataSince(dataType: string, since: Date) {
    // Return data updated since the given date
    switch (dataType) {
      case "predictions":
        return await db.select().from(predictions).where(eq(predictions.isActive, true));
      case "news":
        return await db.select().from(breakingNews);
      case "playersToWatch":
        return await db.select().from(playersToWatch);
      default:
        return [];
    }
  }
}

// Export singleton instance
export const nflDataService = new NFLDataService();