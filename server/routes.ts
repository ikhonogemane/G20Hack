import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import OpenAI from "openai";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertVillageSchema, insertEntrepreneurSchema, insertProductSchema } from "@shared/schema";

// Initialize external services
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-07-30.basil",
});

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || ""
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Village routes
  app.get('/api/villages', async (req, res) => {
    try {
      const category = req.query.category as string;
      const villages = await storage.getVillages(category);
      res.json(villages);
    } catch (error) {
      console.error("Error fetching villages:", error);
      res.status(500).json({ message: "Failed to fetch villages" });
    }
  });

  app.get('/api/villages/:id', async (req, res) => {
    try {
      const village = await storage.getVillage(req.params.id);
      if (!village) {
        return res.status(404).json({ message: "Village not found" });
      }
      
      // Update visit count
      await storage.updateVillageVisits(req.params.id);
      
      res.json(village);
    } catch (error) {
      console.error("Error fetching village:", error);
      res.status(500).json({ message: "Failed to fetch village" });
    }
  });

  app.post('/api/villages', isAuthenticated, async (req, res) => {
    try {
      const validated = insertVillageSchema.parse(req.body);
      const village = await storage.createVillage(validated);
      res.status(201).json(village);
    } catch (error) {
      console.error("Error creating village:", error);
      res.status(400).json({ message: "Invalid village data" });
    }
  });

  // Entrepreneur routes
  app.get('/api/entrepreneurs', async (req, res) => {
    try {
      const villageId = req.query.villageId as string;
      const entrepreneurs = await storage.getEntrepreneurs(villageId);
      res.json(entrepreneurs);
    } catch (error) {
      console.error("Error fetching entrepreneurs:", error);
      res.status(500).json({ message: "Failed to fetch entrepreneurs" });
    }
  });

  app.get('/api/entrepreneurs/:id', async (req, res) => {
    try {
      const entrepreneur = await storage.getEntrepreneur(req.params.id);
      if (!entrepreneur) {
        return res.status(404).json({ message: "Entrepreneur not found" });
      }
      res.json(entrepreneur);
    } catch (error) {
      console.error("Error fetching entrepreneur:", error);
      res.status(500).json({ message: "Failed to fetch entrepreneur" });
    }
  });

  app.post('/api/entrepreneurs', isAuthenticated, async (req, res) => {
    try {
      const validated = insertEntrepreneurSchema.parse(req.body);
      const entrepreneur = await storage.createEntrepreneur(validated);
      res.status(201).json(entrepreneur);
    } catch (error) {
      console.error("Error creating entrepreneur:", error);
      res.status(400).json({ message: "Invalid entrepreneur data" });
    }
  });

  // Product routes
  app.get('/api/products', async (req, res) => {
    try {
      const category = req.query.category as string;
      const entrepreneurId = req.query.entrepreneurId as string;
      const products = await storage.getProducts(category, entrepreneurId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post('/api/products', isAuthenticated, async (req, res) => {
    try {
      const validated = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(400).json({ message: "Invalid product data" });
    }
  });

  // AI Storytelling routes
  app.post('/api/villages/:id/story', async (req, res) => {
    try {
      const villageId = req.params.id;
      const village = await storage.getVillage(villageId);
      
      if (!village) {
        return res.status(404).json({ message: "Village not found" });
      }

      const { interests, emotions } = req.body;
      const userId = req.user?.claims?.sub;

      // Generate AI story using OpenAI
      const prompt = `Create an engaging cultural story about ${village.name} in ${village.country}. 
        The village is known for ${village.description}. 
        Focus on these interests: ${interests?.join(', ') || 'general culture'}.
        Make it ${emotions?.includes('curious') ? 'detailed and informative' : 'engaging and accessible'}.
        Include local history, traditions, and personal stories from community members.
        Respond with JSON in this format: { "title": "string", "content": "string", "category": "cultural|historical|personal" }`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are a master storyteller specializing in cultural narratives and local traditions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const storyData = JSON.parse(response.choices[0].message.content || '{}');
      
      // Save the generated story
      const story = await storage.createAiStory({
        villageId,
        userId: userId || null,
        title: storyData.title,
        content: storyData.content,
        category: storyData.category || 'cultural',
        personalizedFor: interests || [],
      });

      res.json(story);
    } catch (error) {
      console.error("Error generating AI story:", error);
      res.status(500).json({ message: "Failed to generate story" });
    }
  });

  app.get('/api/villages/:id/stories', async (req, res) => {
    try {
      const villageId = req.params.id;
      const userId = req.user?.claims?.sub;
      const stories = await storage.getAiStoriesForVillage(villageId, userId);
      res.json(stories);
    } catch (error) {
      console.error("Error fetching stories:", error);
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  // Training routes
  app.get('/api/training/modules', async (req, res) => {
    try {
      const category = req.query.category as string;
      const modules = await storage.getTrainingModules(category);
      res.json(modules);
    } catch (error) {
      console.error("Error fetching training modules:", error);
      res.status(500).json({ message: "Failed to fetch training modules" });
    }
  });

  app.get('/api/training/progress', isAuthenticated, async (req, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserTrainingProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching training progress:", error);
      res.status(500).json({ message: "Failed to fetch training progress" });
    }
  });

  app.post('/api/training/progress', isAuthenticated, async (req, res) => {
    try {
      const userId = req.user.claims.sub;
      const { moduleId, progress, completed } = req.body;
      
      const updatedProgress = await storage.updateTrainingProgress({
        userId,
        moduleId,
        progress: progress || 0,
        completed: completed || false,
        completedAt: completed ? new Date() : null,
      });
      
      res.json(updatedProgress);
    } catch (error) {
      console.error("Error updating training progress:", error);
      res.status(500).json({ message: "Failed to update training progress" });
    }
  });

  // Analytics routes
  app.get('/api/impact/metrics', async (req, res) => {
    try {
      const metrics = await storage.getImpactMetrics();
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching impact metrics:", error);
      res.status(500).json({ message: "Failed to fetch impact metrics" });
    }
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res
        .status(500)
        .json({ message: "Error creating payment intent: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
