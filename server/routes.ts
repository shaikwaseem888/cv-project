import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCVProfileSchema } from "@shared/schema";
import { setupAuth } from "./auth";
import { ObjectStorageService } from "./objectStorage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth middleware
  const isAuthenticated = (req: any, res: any, next: any) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  };

  // Get all CV profiles
  app.get("/api/cv-profiles", async (req, res) => {
    try {
      const profiles = await storage.getAllCVProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch CV profiles" });
    }
  });

  // Get a specific CV profile
  app.get("/api/cv-profiles/:id", async (req, res) => {
    try {
      const profile = await storage.getCVProfile(req.params.id);
      if (!profile) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch CV profile" });
    }
  });

  // Create a new CV profile (protected)
  app.post("/api/cv-profiles", isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertCVProfileSchema.parse(req.body);
      const profile = await storage.createCVProfile(validatedData);
      res.status(201).json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create CV profile" });
    }
  });

  // Update a CV profile (protected)
  app.patch("/api/cv-profiles/:id", isAuthenticated, async (req, res) => {
    try {
      const updates = insertCVProfileSchema.partial().parse(req.body);
      const profile = await storage.updateCVProfile(req.params.id, updates);
      if (!profile) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update CV profile" });
    }
  });

  // Delete a CV profile (protected)
  app.delete("/api/cv-profiles/:id", isAuthenticated, async (req, res) => {
    try {
      const deleted = await storage.deleteCVProfile(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete CV profile" });
    }
  });

  // Video upload endpoint (protected)
  app.post("/api/videos/upload", isAuthenticated, async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getVideoUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Video upload URL generation error:", error);
      res.status(500).json({ message: "Failed to generate upload URL" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
