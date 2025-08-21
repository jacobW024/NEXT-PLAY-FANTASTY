import {
  users,
  predictions,
  userWatchlist,
  teams,
  nflPlayers,
  adp,
  playerStats,
  breakingNews,
  playersToWatch,
  type User,
  type UpsertUser,
  type Prediction,
  type InsertPrediction,
  type Watchlist,
  type InsertWatchlist,
  type Team,
  type NFLPlayer,
  type ADP,
  type PlayerStat,
  type BreakingNewsItem,
  type PlayerToWatch,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, gte, lte, sql, or } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByUsernameOrEmail(usernameOrEmail: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Prediction operations
  getPredictions(week?: number, season?: number): Promise<Prediction[]>;
  getPlayerPredictions(playerId: string): Promise<Prediction[]>;
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;
  
  // Watchlist operations
  getUserWatchlist(userId: string): Promise<Watchlist[]>;
  addToWatchlist(watchlist: InsertWatchlist): Promise<Watchlist>;
  removeFromWatchlist(userId: string, playerId: string): Promise<void>;
  
  // Subscription operations
  updateUserSubscriptionTier(userId: string, tier: string): Promise<void>;
  updateUserStripeCustomer(userId: string, customerId: string): Promise<void>;
  updateUser(userId: string, updates: Partial<User>): Promise<User>;
  getUserByStripeCustomerId(customerId: string): Promise<User | undefined>;
  updateUserSubscription(userId: string, tier: string, status: string): Promise<void>;
  
  // NFL Data operations
  getTeams(): Promise<Team[]>;
  getPlayers(position?: string): Promise<NFLPlayer[]>;
  getPlayerById(id: number): Promise<NFLPlayer | undefined>;
  getADPData(): Promise<ADP[]>;
  getPlayerStats(playerId: number, season?: number): Promise<PlayerStat[]>;
  getBreakingNews(limit?: number): Promise<BreakingNewsItem[]>;
  getPlayersToWatch(userTier: string): Promise<PlayerToWatch[]>;
  getTierBasedPredictions(userTier: string, week?: number): Promise<Prediction[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByUsernameOrEmail(usernameOrEmail: string): Promise<User | undefined> {
    const [user] = await db.select().from(users)
      .where(
        or(
          eq(users.username, usernameOrEmail),
          eq(users.email, usernameOrEmail)
        )
      );
    return user;
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Prediction operations
  async getPredictions(week?: number, season?: number): Promise<Prediction[]> {
    const conditions = [eq(predictions.isActive, true)];
    
    if (week && season) {
      conditions.push(eq(predictions.week, week));
      conditions.push(eq(predictions.season, season));
    }
    
    return await db
      .select()
      .from(predictions)
      .where(and(...conditions))
      .orderBy(desc(predictions.aiScore))
      .limit(50);
  }

  async getPlayerPredictions(playerId: string): Promise<Prediction[]> {
    return await db
      .select()
      .from(predictions)
      .where(and(eq(predictions.playerId, playerId), eq(predictions.isActive, true)))
      .orderBy(desc(predictions.createdAt));
  }

  async createPrediction(prediction: InsertPrediction): Promise<Prediction> {
    const [newPrediction] = await db
      .insert(predictions)
      .values(prediction)
      .returning();
    return newPrediction;
  }

  // Watchlist operations
  async getUserWatchlist(userId: string): Promise<Watchlist[]> {
    return await db
      .select()
      .from(userWatchlist)
      .where(eq(userWatchlist.userId, userId))
      .orderBy(desc(userWatchlist.createdAt));
  }

  async addToWatchlist(watchlist: InsertWatchlist): Promise<Watchlist> {
    const [newWatchlist] = await db
      .insert(userWatchlist)
      .values(watchlist)
      .returning();
    return newWatchlist;
  }

  async removeFromWatchlist(userId: string, playerId: string): Promise<void> {
    await db
      .delete(userWatchlist)
      .where(
        and(
          eq(userWatchlist.userId, userId),
          eq(userWatchlist.playerId, playerId)
        )
      );
  }

  // Subscription operations
  async updateUserSubscriptionTier(userId: string, tier: string): Promise<void> {
    await db
      .update(users)
      .set({ 
        subscriptionTier: tier,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async updateUserStripeCustomer(userId: string, customerId: string): Promise<void> {
    await db
      .update(users)
      .set({ 
        stripeCustomerId: customerId,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async updateUserSubscription(userId: string, tier: string, status: string): Promise<void> {
    await db
      .update(users)
      .set({ 
        subscriptionTier: tier,
        subscriptionStatus: status,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        ...updates,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  async getUserByStripeCustomerId(customerId: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.stripeCustomerId, customerId));
    return user;
  }
  
  // NFL Data operations
  async getTeams(): Promise<Team[]> {
    return await db.select().from(teams).orderBy(teams.city);
  }
  
  async getPlayers(position?: string): Promise<NFLPlayer[]> {
    if (position) {
      return await db
        .select()
        .from(nflPlayers)
        .where(eq(nflPlayers.position, position))
        .orderBy(nflPlayers.name);
    }
    return await db.select().from(nflPlayers).orderBy(nflPlayers.name);
  }
  
  async getPlayerById(id: number): Promise<NFLPlayer | undefined> {
    const [player] = await db
      .select()
      .from(nflPlayers)
      .where(eq(nflPlayers.id, id));
    return player;
  }
  
  async getADPData(): Promise<ADP[]> {
    return await db
      .select()
      .from(adp)
      .orderBy(adp.overallAdp);
  }
  
  async getPlayerStats(playerId: number, season?: number): Promise<PlayerStat[]> {
    const conditions = [eq(playerStats.playerId, playerId)];
    if (season) {
      conditions.push(eq(playerStats.season, season));
    }
    
    return await db
      .select()
      .from(playerStats)
      .where(and(...conditions))
      .orderBy(desc(playerStats.season), desc(playerStats.week));
  }
  
  async getBreakingNews(limit: number = 10): Promise<BreakingNewsItem[]> {
    return await db
      .select({
        id: breakingNews.id,
        playerId: breakingNews.playerId,
        teamId: sql<number | null>`NULL`,
        title: breakingNews.title,
        description: breakingNews.description,
        category: breakingNews.category,
        impact: breakingNews.impact,
        fantasyRelevance: breakingNews.fantasyRelevance,
        source: breakingNews.source,
        sourceUrl: breakingNews.sourceUrl,
        isBreaking: breakingNews.isBreaking,
        publishedAt: breakingNews.publishedAt,
        createdAt: breakingNews.createdAt,
      })
      .from(breakingNews)
      .orderBy(desc(breakingNews.publishedAt))
      .limit(limit);
  }
  
  async getPlayersToWatch(userTier: string): Promise<PlayerToWatch[]> {
    const now = new Date();
    
    // Bronze tier gets limited data
    if (userTier === 'bronze' || userTier === 'free') {
      return await db
        .select({
          id: playersToWatch.id,
          playerId: playersToWatch.playerId,
          reason: playersToWatch.reason,
          category: sql<string | null>`'breakout'`,
          weeklyRank: playersToWatch.weeklyRank,
          seasonRank: playersToWatch.seasonRank,
          targetPrice: playersToWatch.targetPrice,
          confidence: playersToWatch.confidence,
          validUntil: playersToWatch.validUntil,
          createdAt: playersToWatch.createdAt,
          updatedAt: playersToWatch.updatedAt,
        })
        .from(playersToWatch)
        .where(gte(playersToWatch.validUntil, now))
        .orderBy(playersToWatch.weeklyRank)
        .limit(3);
    }
    
    // Silver and Gold get all players to watch
    return await db
      .select({
        id: playersToWatch.id,
        playerId: playersToWatch.playerId,
        reason: playersToWatch.reason,
        category: sql<string | null>`'breakout'`,
        weeklyRank: playersToWatch.weeklyRank,
        seasonRank: playersToWatch.seasonRank,
        targetPrice: playersToWatch.targetPrice,
        confidence: playersToWatch.confidence,
        validUntil: playersToWatch.validUntil,
        createdAt: playersToWatch.createdAt,
        updatedAt: playersToWatch.updatedAt,
      })
      .from(playersToWatch)
      .where(gte(playersToWatch.validUntil, now))
      .orderBy(playersToWatch.weeklyRank);
  }
  
  async getTierBasedPredictions(userTier: string, week?: number): Promise<Prediction[]> {
    const now = new Date();
    const conditions = [eq(predictions.isActive, true)];
    
    if (week) {
      conditions.push(eq(predictions.week, week));
    }
    
    // Gold tier gets all predictions with live updates
    if (userTier === 'gold') {
      return await db
        .select()
        .from(predictions)
        .where(and(...conditions))
        .orderBy(desc(predictions.aiScore))
        .limit(100);
    }
    
    // Silver tier gets weekly updated predictions
    if (userTier === 'silver') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      conditions.push(gte(predictions.createdAt, weekAgo));
      
      return await db
        .select()
        .from(predictions)
        .where(and(...conditions))
        .orderBy(desc(predictions.aiScore))
        .limit(50);
    }
    
    // Bronze/Free tier gets limited season-start predictions
    const seasonStart = new Date(2025, 8, 1); // September 1, 2025
    conditions.push(lte(predictions.createdAt, seasonStart));
    
    return await db
      .select()
      .from(predictions)
      .where(and(...conditions))
      .orderBy(desc(predictions.aiScore))
      .limit(20);
  }


}

export const storage = new DatabaseStorage();
