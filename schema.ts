import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  boolean,
  integer,
  text,
  real,
  serial,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: varchar("username").unique().notNull(),
  email: varchar("email").unique().notNull(),
  password: varchar("password").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  subscriptionTier: varchar("subscription_tier").default("bronze"), // bronze, silver, gold
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  subscriptionStatus: varchar("subscription_status").default("active"), // active, canceled, past_due
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Fantasy predictions table
export const predictions = pgTable("predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playerId: varchar("player_id").notNull(),
  playerName: varchar("player_name").notNull(),
  position: varchar("position").notNull(),
  team: varchar("team").notNull(),
  week: integer("week").notNull(),
  season: integer("season").notNull(),
  projectedPoints: varchar("projected_points").notNull(),
  aiScore: integer("ai_score").notNull(), // 1-100, not calibrated confidence
  gameDate: timestamp("game_date"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// User favorites/watchlist
export const userWatchlist = pgTable("user_watchlist", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  playerId: varchar("player_id").notNull(),
  playerName: varchar("player_name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// NFL Teams
export const teams = pgTable("teams", {
  id: serial("id").primaryKey(),
  abbreviation: varchar("abbreviation").notNull().unique(),
  name: varchar("name").notNull(),
  city: varchar("city").notNull(),
  conference: varchar("conference").notNull(), // AFC/NFC
  division: varchar("division").notNull(),
  byeWeek: integer("bye_week"),
  logoUrl: varchar("logo_url"),
  primaryColor: varchar("primary_color"),
  secondaryColor: varchar("secondary_color"),
  createdAt: timestamp("created_at").defaultNow(),
});

// NFL Players with comprehensive data
export const nflPlayers = pgTable("nfl_players", {
  id: serial("id").primaryKey(),
  espnId: varchar("espn_id").unique(),
  name: varchar("name").notNull(),
  position: varchar("position").notNull(),
  teamId: integer("team_id").references(() => teams.id),
  jerseyNumber: integer("jersey_number"),
  height: varchar("height"),
  weight: integer("weight"),
  age: integer("age"),
  experience: integer("experience"),
  college: varchar("college"),
  photoUrl: varchar("photo_url"),
  injuryStatus: varchar("injury_status"), // Healthy, Questionable, Doubtful, Out, IR
  injuryDescription: text("injury_description"),
  status: varchar("status").default("Active"), // Active, Inactive, IR, PUP
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Fantasy ADP (Average Draft Position)
export const adp = pgTable("adp", {
  id: serial("id").primaryKey(),
  playerId: integer("player_id").references(() => nflPlayers.id),
  overallAdp: real("overall_adp"),
  positionAdp: real("position_adp"),
  pprAdp: real("ppr_adp"),
  halfPprAdp: real("half_ppr_adp"),
  dynastyAdp: real("dynasty_adp"),
  bestBallAdp: real("best_ball_adp"),
  trending: varchar("trending"), // up, down, steady
  trendValue: real("trend_value"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Player Statistics
export const playerStats = pgTable("player_stats", {
  id: serial("id").primaryKey(),
  playerId: integer("player_id").references(() => nflPlayers.id),
  season: integer("season").notNull(),
  week: integer("week"),
  gameId: varchar("game_id"),
  opponent: varchar("opponent"),
  // Passing stats
  passAttempts: integer("pass_attempts"),
  passCompletions: integer("pass_completions"),
  passingYards: integer("passing_yards"),
  passingTds: integer("passing_tds"),
  interceptions: integer("interceptions"),
  sacks: integer("sacks"),
  // Rushing stats
  rushAttempts: integer("rush_attempts"),
  rushingYards: integer("rushing_yards"),
  rushingTds: integer("rushing_tds"),
  // Receiving stats
  targets: integer("targets"),
  receptions: integer("receptions"),
  receivingYards: integer("receiving_yards"),
  receivingTds: integer("receiving_tds"),
  // Fantasy points
  fantasyPoints: real("fantasy_points"),
  pprPoints: real("ppr_points"),
  halfPprPoints: real("half_ppr_points"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Breaking News
export const breakingNews = pgTable("breaking_news", {
  id: serial("id").primaryKey(),
  playerId: integer("player_id").references(() => nflPlayers.id),
  teamId: integer("team_id").references(() => teams.id),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category").notNull(), // injury, trade, suspension, signing, release
  impact: varchar("impact"), // high, medium, low
  fantasyRelevance: text("fantasy_relevance"),
  source: varchar("source"),
  sourceUrl: varchar("source_url"),
  isBreaking: boolean("is_breaking").default(false),
  publishedAt: timestamp("published_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Players to Watch
export const playersToWatch = pgTable("players_to_watch", {
  id: serial("id").primaryKey(),
  playerId: integer("player_id").references(() => nflPlayers.id),
  reason: text("reason").notNull(),
  category: varchar("category"), // breakout, sleeper, bust, injury_return, rookie
  weeklyRank: integer("weekly_rank"),
  seasonRank: integer("season_rank"),
  targetPrice: real("target_price"), // for DFS
  confidence: real("confidence"),
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertPredictionSchema = createInsertSchema(predictions).pick({
  playerId: true,
  playerName: true,
  position: true,
  team: true,
  week: true,
  season: true,
  projectedPoints: true,
  aiScore: true,
  gameDate: true,
});

export const insertWatchlistSchema = createInsertSchema(userWatchlist).pick({
  userId: true,
  playerId: true,
  playerName: true,
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictions.$inferSelect;
export type InsertWatchlist = z.infer<typeof insertWatchlistSchema>;
export type Watchlist = typeof userWatchlist.$inferSelect;

// New NFL types
export type Team = typeof teams.$inferSelect;
export type InsertTeam = typeof teams.$inferInsert;
export type NFLPlayer = typeof nflPlayers.$inferSelect;
export type InsertNFLPlayer = typeof nflPlayers.$inferInsert;
export type ADP = typeof adp.$inferSelect;
export type InsertADP = typeof adp.$inferInsert;
export type PlayerStat = typeof playerStats.$inferSelect;
export type InsertPlayerStat = typeof playerStats.$inferInsert;
export type BreakingNewsItem = typeof breakingNews.$inferSelect;
export type InsertBreakingNews = typeof breakingNews.$inferInsert;
export type PlayerToWatch = typeof playersToWatch.$inferSelect;
export type InsertPlayerToWatch = typeof playersToWatch.$inferInsert;
