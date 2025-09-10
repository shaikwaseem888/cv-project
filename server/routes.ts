import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCVProfileSchema, AVAILABLE_THEMES } from "@shared/schema";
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

  // Get a demo CV profile for non-authenticated users
  app.get("/api/cv-profiles/demo", async (req, res) => {
    try {
      // Return a demo CV profile
      const demoProfile = {
        id: "demo",
        userId: "demo-user",
        fullName: "Demo User",
        jobTitle: "Software Engineer",
        tagline: "Building amazing applications with modern technologies",
        email: "demo@example.com",
        phone: "+1 (555) 123-4567",
        location: "Demo City, Demo State",
        linkedin: "demo-user",
        careerSummary: "This is a demo CV profile. Sign up to create your own professional CV!",
        experiences: [
          {
            id: "demo-exp1",
            title: "Demo Position",
            company: "Demo Company",
            duration: "2023 - Present",
            achievements: [
              "This is a demo achievement",
              "Create your account to build your own CV"
            ]
          }
        ],
        skills: {
          frontend: ["React", "TypeScript"],
          backend: ["Node.js", "Express"],
          devops: ["Docker", "AWS"],
          soft: ["Communication", "Problem Solving"]
        },
        education: {
          degree: "Demo Degree",
          institution: "Demo University",
          duration: "2019 - 2023",
          description: "Demo education description"
        },
        certifications: [],
        awards: [],
        portfolioShowcases: []
      };
      res.json(demoProfile);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch demo CV profile" });
    }
  });

  // Get CV profile by username
  app.get("/api/cv-profiles/by-username/:username", async (req, res) => {
    try {
      const user = await storage.getUserByUsername(req.params.username);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const profile = await storage.getCVProfileByUserId(user.id);
      if (!profile) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      
      // Add username to the response for generating shareable URLs
      res.json({ ...profile, ownerUsername: user.username });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch CV profile" });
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

  // Update user theme
  app.patch("/api/user/theme", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).id;
      const { theme } = req.body;
      
      // Validate theme
      if (!theme || !AVAILABLE_THEMES[theme as keyof typeof AVAILABLE_THEMES]) {
        return res.status(400).json({ 
          message: "Invalid theme", 
          availableThemes: Object.keys(AVAILABLE_THEMES)
        });
      }
      
      await storage.updateUserTheme(userId, theme);
      res.json({ message: "Theme updated successfully", theme });
    } catch (error) {
      console.error('Error updating theme:', error);
      res.status(500).json({ message: "Failed to update theme" });
    }
  });

  // Get current user's CV profile
  app.get("/api/my-cv", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).id;
      const username = (req.user as any).username;
      let profile = await storage.getCVProfileByUserId(userId);
      
      // If user doesn't have a CV, create a default one
      if (!profile) {
        const defaultCV = {
          userId: userId,
          fullName: `${(req.user as any).firstName || ''} ${(req.user as any).lastName || ''}`.trim() || 'Your Name',
          jobTitle: "Your Job Title",
          tagline: "Your professional tagline",
          email: (req.user as any).email || "your.email@example.com",
          phone: "+1 (555) 123-4567",
          location: "Your Location",
          linkedin: "your-linkedin",
          careerSummary: "Write a compelling summary of your career and achievements here.",
          experiences: [],
          skills: { frontend: [], backend: [], devops: [], soft: [] },
          education: { degree: "", institution: "", duration: "", description: "" },
          certifications: [],
          awards: [],
          portfolioShowcases: [],
        };
        profile = await storage.createCVProfile(defaultCV);
      }
      
      // Add username to the response for generating shareable URLs
      res.json({ ...profile, ownerUsername: username });
    } catch (error) {
      console.error('Error fetching user CV:', error);
      res.status(500).json({ message: "Failed to fetch CV profile" });
    }
  });

  // Create a new CV profile (protected)
  app.post("/api/cv-profiles", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).id;
      const validatedData = insertCVProfileSchema.parse(req.body);
      const profileWithUser = { ...validatedData, userId };
      const profile = await storage.createCVProfile(profileWithUser);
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

  // Update current user's CV profile
  app.patch("/api/my-cv", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).id;
      const updates = insertCVProfileSchema.partial().parse(req.body);
      
      // Get user's current CV profile
      let profile = await storage.getCVProfileByUserId(userId);
      if (!profile) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      
      // Update the profile
      const updatedProfile = await storage.updateCVProfile(profile.id, updates);
      if (!updatedProfile) {
        return res.status(404).json({ message: "Failed to update CV profile" });
      }
      res.json(updatedProfile);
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

  // Update a CV profile (protected - for admin or backwards compatibility)
  app.patch("/api/cv-profiles/:id", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).id;
      const updates = insertCVProfileSchema.partial().parse(req.body);
      
      // Check if user owns this CV profile
      const profile = await storage.getCVProfile(req.params.id);
      if (!profile || profile.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      const updatedProfile = await storage.updateCVProfile(req.params.id, updates);
      if (!updatedProfile) {
        return res.status(404).json({ message: "CV profile not found" });
      }
      res.json(updatedProfile);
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
