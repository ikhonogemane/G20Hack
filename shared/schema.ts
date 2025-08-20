import { sql, relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Villages table
export const villages = pgTable("villages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  country: varchar("country").notNull(),
  region: varchar("region").notNull(),
  category: varchar("category").notNull(), // crafts, music, food, rituals
  imageUrl: varchar("image_url").notNull(),
  vrImages: text("vr_images").array(), // Array of 360 image URLs
  rating: decimal("rating", { precision: 3, scale: 2 }).default('0'),
  visitCount: integer("visit_count").default(0),
  experienceDuration: integer("experience_duration").notNull(), // in minutes
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Entrepreneurs table
export const entrepreneurs = pgTable("entrepreneurs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").unique(),
  location: varchar("location").notNull(),
  biography: text("biography"),
  profileImageUrl: varchar("profile_image_url"),
  villageId: varchar("village_id").references(() => villages.id),
  specialties: text("specialties").array(),
  monthlyIncome: decimal("monthly_income", { precision: 10, scale: 2 }),
  familiesSupported: integer("families_supported"),
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Products/Services table
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: varchar("category").notNull(), // handcrafts, food, textiles, experiences
  imageUrl: varchar("image_url").notNull(),
  entrepreneurId: varchar("entrepreneur_id").references(() => entrepreneurs.id).notNull(),
  isExperience: boolean("is_experience").default(false),
  duration: integer("duration"), // for experiences, in minutes
  availability: integer("availability"), // stock count
  tags: text("tags").array(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AI Stories table
export const aiStories = pgTable("ai_stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  villageId: varchar("village_id").references(() => villages.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  title: varchar("title").notNull(),
  content: text("content").notNull(),
  category: varchar("category").notNull(), // historical, cultural, personal
  personalizedFor: text("personalized_for").array(), // interests that influenced the story
  generatedAt: timestamp("generated_at").defaultNow(),
});

// Training Modules table
export const trainingModules = pgTable("training_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category").notNull(), // digital-literacy, ecommerce, marketing
  difficulty: varchar("difficulty").notNull(), // beginner, intermediate, advanced
  duration: integer("duration").notNull(), // in minutes
  videoUrl: varchar("video_url"),
  materialUrls: text("material_urls").array(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User Training Progress table
export const userTrainingProgress = pgTable("user_training_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  moduleId: varchar("module_id").references(() => trainingModules.id).notNull(),
  progress: integer("progress").default(0), // percentage 0-100
  completed: boolean("completed").default(false),
  completedAt: timestamp("completed_at"),
  startedAt: timestamp("started_at").defaultNow(),
});

// Relations
export const villagesRelations = relations(villages, ({ many }) => ({
  entrepreneurs: many(entrepreneurs),
  aiStories: many(aiStories),
}));

export const entrepreneursRelations = relations(entrepreneurs, ({ one, many }) => ({
  village: one(villages, {
    fields: [entrepreneurs.villageId],
    references: [villages.id],
  }),
  products: many(products),
}));

export const productsRelations = relations(products, ({ one }) => ({
  entrepreneur: one(entrepreneurs, {
    fields: [products.entrepreneurId],
    references: [entrepreneurs.id],
  }),
}));

export const aiStoriesRelations = relations(aiStories, ({ one }) => ({
  village: one(villages, {
    fields: [aiStories.villageId],
    references: [villages.id],
  }),
  user: one(users, {
    fields: [aiStories.userId],
    references: [users.id],
  }),
}));

export const userTrainingProgressRelations = relations(userTrainingProgress, ({ one }) => ({
  user: one(users, {
    fields: [userTrainingProgress.userId],
    references: [users.id],
  }),
  module: one(trainingModules, {
    fields: [userTrainingProgress.moduleId],
    references: [trainingModules.id],
  }),
}));

// Schema exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export const insertVillageSchema = createInsertSchema(villages).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertVillage = z.infer<typeof insertVillageSchema>;
export type Village = typeof villages.$inferSelect;

export const insertEntrepreneurSchema = createInsertSchema(entrepreneurs).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertEntrepreneur = z.infer<typeof insertEntrepreneurSchema>;
export type Entrepreneur = typeof entrepreneurs.$inferSelect;

export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export const insertAiStorySchema = createInsertSchema(aiStories).omit({ id: true, generatedAt: true });
export type InsertAiStory = z.infer<typeof insertAiStorySchema>;
export type AiStory = typeof aiStories.$inferSelect;

export const insertTrainingModuleSchema = createInsertSchema(trainingModules).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertTrainingModule = z.infer<typeof insertTrainingModuleSchema>;
export type TrainingModule = typeof trainingModules.$inferSelect;

export const insertUserTrainingProgressSchema = createInsertSchema(userTrainingProgress).omit({ id: true, startedAt: true });
export type InsertUserTrainingProgress = z.infer<typeof insertUserTrainingProgressSchema>;
export type UserTrainingProgress = typeof userTrainingProgress.$inferSelect;
