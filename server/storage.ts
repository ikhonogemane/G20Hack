import {
  users,
  villages,
  entrepreneurs,
  products,
  aiStories,
  trainingModules,
  userTrainingProgress,
  type User,
  type UpsertUser,
  type Village,
  type InsertVillage,
  type Entrepreneur,
  type InsertEntrepreneur,
  type Product,
  type InsertProduct,
  type AiStory,
  type InsertAiStory,
  type TrainingModule,
  type InsertTrainingModule,
  type UserTrainingProgress,
  type InsertUserTrainingProgress,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, customerId: string, subscriptionId: string): Promise<User>;
  
  // Village operations
  getVillages(category?: string): Promise<Village[]>;
  getVillage(id: string): Promise<Village | undefined>;
  createVillage(village: InsertVillage): Promise<Village>;
  updateVillageVisits(villageId: string): Promise<void>;
  
  // Entrepreneur operations
  getEntrepreneurs(villageId?: string): Promise<Entrepreneur[]>;
  getEntrepreneur(id: string): Promise<Entrepreneur | undefined>;
  createEntrepreneur(entrepreneur: InsertEntrepreneur): Promise<Entrepreneur>;
  
  // Product operations
  getProducts(category?: string, entrepreneurId?: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // AI Story operations
  getAiStoriesForVillage(villageId: string, userId?: string): Promise<AiStory[]>;
  createAiStory(story: InsertAiStory): Promise<AiStory>;
  
  // Training operations
  getTrainingModules(category?: string): Promise<TrainingModule[]>;
  getUserTrainingProgress(userId: string): Promise<UserTrainingProgress[]>;
  updateTrainingProgress(progress: InsertUserTrainingProgress): Promise<UserTrainingProgress>;
  
  // Analytics
  getImpactMetrics(): Promise<{
    villageCount: number;
    entrepreneurCount: number;
    totalRevenue: number;
    jobsCreated: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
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

  async updateUserStripeInfo(userId: string, customerId: string, subscriptionId: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Village operations
  async getVillages(category?: string): Promise<Village[]> {
    const conditions = [eq(villages.isActive, true)];
    
    if (category && category !== 'all') {
      conditions.push(eq(villages.category, category));
    }
    
    return await db
      .select()
      .from(villages)
      .where(and(...conditions))
      .orderBy(desc(villages.rating));
  }

  async getVillage(id: string): Promise<Village | undefined> {
    const [village] = await db
      .select()
      .from(villages)
      .where(and(eq(villages.id, id), eq(villages.isActive, true)));
    return village;
  }

  async createVillage(village: InsertVillage): Promise<Village> {
    const [newVillage] = await db.insert(villages).values(village).returning();
    return newVillage;
  }

  async updateVillageVisits(villageId: string): Promise<void> {
    await db
      .update(villages)
      .set({
        visitCount: sql`${villages.visitCount} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(villages.id, villageId));
  }

  // Entrepreneur operations
  async getEntrepreneurs(villageId?: string): Promise<Entrepreneur[]> {
    const conditions = [eq(entrepreneurs.isActive, true)];
    
    if (villageId) {
      conditions.push(eq(entrepreneurs.villageId, villageId));
    }
    
    return await db
      .select()
      .from(entrepreneurs)
      .where(and(...conditions))
      .orderBy(desc(entrepreneurs.monthlyIncome));
  }

  async getEntrepreneur(id: string): Promise<Entrepreneur | undefined> {
    const [entrepreneur] = await db
      .select()
      .from(entrepreneurs)
      .where(and(eq(entrepreneurs.id, id), eq(entrepreneurs.isActive, true)));
    return entrepreneur;
  }

  async createEntrepreneur(entrepreneur: InsertEntrepreneur): Promise<Entrepreneur> {
    const [newEntrepreneur] = await db.insert(entrepreneurs).values(entrepreneur).returning();
    return newEntrepreneur;
  }

  // Product operations
  async getProducts(category?: string, entrepreneurId?: string): Promise<Product[]> {
    const conditions = [eq(products.isActive, true)];
    
    if (category && category !== 'all') {
      conditions.push(eq(products.category, category));
    }
    
    if (entrepreneurId) {
      conditions.push(eq(products.entrepreneurId, entrepreneurId));
    }
    
    return await db
      .select()
      .from(products)
      .where(and(...conditions))
      .orderBy(desc(products.createdAt));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db
      .select()
      .from(products)
      .where(and(eq(products.id, id), eq(products.isActive, true)));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  // AI Story operations
  async getAiStoriesForVillage(villageId: string, userId?: string): Promise<AiStory[]> {
    const conditions = [eq(aiStories.villageId, villageId)];
    
    if (userId) {
      conditions.push(eq(aiStories.userId, userId));
    }
    
    return await db
      .select()
      .from(aiStories)
      .where(and(...conditions))
      .orderBy(desc(aiStories.generatedAt))
      .limit(10);
  }

  async createAiStory(story: InsertAiStory): Promise<AiStory> {
    const [newStory] = await db.insert(aiStories).values(story).returning();
    return newStory;
  }

  // Training operations
  async getTrainingModules(category?: string): Promise<TrainingModule[]> {
    const conditions = [eq(trainingModules.isActive, true)];
    
    if (category) {
      conditions.push(eq(trainingModules.category, category));
    }
    
    return await db
      .select()
      .from(trainingModules)
      .where(and(...conditions))
      .orderBy(trainingModules.difficulty, trainingModules.title);
  }

  async getUserTrainingProgress(userId: string): Promise<UserTrainingProgress[]> {
    return await db
      .select()
      .from(userTrainingProgress)
      .where(eq(userTrainingProgress.userId, userId))
      .orderBy(desc(userTrainingProgress.startedAt));
  }

  async updateTrainingProgress(progress: InsertUserTrainingProgress): Promise<UserTrainingProgress> {
    const [updatedProgress] = await db
      .insert(userTrainingProgress)
      .values(progress)
      .onConflictDoUpdate({
        target: [userTrainingProgress.userId, userTrainingProgress.moduleId],
        set: {
          progress: progress.progress,
          completed: progress.completed,
          completedAt: progress.completedAt,
        },
      })
      .returning();
    return updatedProgress;
  }

  // Analytics
  async getImpactMetrics(): Promise<{
    villageCount: number;
    entrepreneurCount: number;
    totalRevenue: number;
    jobsCreated: number;
  }> {
    const [villageCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(villages)
      .where(eq(villages.isActive, true));

    const [entrepreneurCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(entrepreneurs)
      .where(eq(entrepreneurs.isActive, true));

    const [revenueSum] = await db
      .select({ total: sql<number>`COALESCE(SUM(monthly_income), 0)` })
      .from(entrepreneurs)
      .where(eq(entrepreneurs.isActive, true));

    const [jobsSum] = await db
      .select({ total: sql<number>`COALESCE(SUM(families_supported), 0)` })
      .from(entrepreneurs)
      .where(eq(entrepreneurs.isActive, true));

    return {
      villageCount: Number(villageCount.count) || 0,
      entrepreneurCount: Number(entrepreneurCount.count) || 0,
      totalRevenue: Number(revenueSum.total) || 0,
      jobsCreated: Number(jobsSum.total) || 0,
    };
  }
}

export const storage = new DatabaseStorage();
