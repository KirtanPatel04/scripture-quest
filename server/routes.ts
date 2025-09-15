import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertStorySchema, insertGameSchema, insertUserProgressSchema } from "@shared/schema";
import { generateStory, generateGame, generateStoryComparison } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current user (simplified for demo)
  app.get("/api/user", async (req, res) => {
    try {
      const users = await storage.getStories(); // Get any user for demo
      const allUsers = Array.from((storage as any).users.values());
      const user = allUsers[0]; // Get first user
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Update user
  app.patch("/api/user/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const user = await storage.updateUser(id, updates);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Get all stories
  app.get("/api/stories", async (req, res) => {
    try {
      const { tradition } = req.query;
      let stories;
      if (tradition) {
        stories = await storage.getStoriesByTradition(tradition as string);
      } else {
        stories = await storage.getStories();
      }
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to get stories" });
    }
  });

  // Get single story
  app.get("/api/stories/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const story = await storage.getStory(id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      res.json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to get story" });
    }
  });

  // Generate new story using AI
  app.post("/api/stories/generate", async (req, res) => {
    try {
      const { tradition, character, ageGroup, keyThemes, duration } = req.body;
      
      const generatedStory = await generateStory({
        tradition,
        character,
        ageGroup,
        keyThemes,
        duration
      });

      const storyData = {
        title: generatedStory.title,
        content: generatedStory.content,
        tradition,
        category: "Generated",
        ageGroup,
        duration,
        keyThemes,
        imageUrl: "", // Would integrate with image generation API
      };

      const validatedData = insertStorySchema.parse(storyData);
      const story = await storage.createStory(validatedData);
      
      res.json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate story: " + (error as Error).message });
    }
  });

  // Get games
  app.get("/api/games", async (req, res) => {
    try {
      const { storyId } = req.query;
      let games;
      if (storyId) {
        games = await storage.getGamesByStory(storyId as string);
      } else {
        games = await storage.getGames();
      }
      res.json(games);
    } catch (error) {
      res.status(500).json({ message: "Failed to get games" });
    }
  });

  // Get single game
  app.get("/api/games/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const game = await storage.getGame(id);
      if (!game) {
        return res.status(404).json({ message: "Game not found" });
      }
      res.json(game);
    } catch (error) {
      res.status(500).json({ message: "Failed to get game" });
    }
  });

  // Generate new game using AI
  app.post("/api/games/generate", async (req, res) => {
    try {
      const { storyId, gameType, difficulty } = req.body;
      
      const story = await storage.getStory(storyId);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }

      const generatedGame = await generateGame({
        storyTitle: story.title,
        storyContent: story.content,
        gameType,
        difficulty
      });

      const gameData = {
        title: `${gameType} - ${story.title}`,
        type: gameType,
        storyId,
        gameData: generatedGame.gameData,
        difficulty,
      };

      const validatedData = insertGameSchema.parse(gameData);
      const game = await storage.createGame(validatedData);
      
      res.json(game);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate game: " + (error as Error).message });
    }
  });

  // Get user progress
  app.get("/api/progress/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get progress" });
    }
  });

  // Update progress
  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertUserProgressSchema.parse(req.body);
      const progress = await storage.createProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to create progress" });
    }
  });

  // Get achievements
  app.get("/api/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to get achievements" });
    }
  });

  // Get user achievements
  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const userAchievements = await storage.getUserAchievements(userId);
      res.json(userAchievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user achievements" });
    }
  });

  // Compare stories
  app.post("/api/stories/compare", async (req, res) => {
    try {
      const { story1Id, story2Id } = req.body;
      
      const story1 = await storage.getStory(story1Id);
      const story2 = await storage.getStory(story2Id);
      
      if (!story1 || !story2) {
        return res.status(404).json({ message: "Stories not found" });
      }

      const comparison = await generateStoryComparison(story1.content, story2.content);
      res.json({
        story1,
        story2,
        comparison
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to compare stories: " + (error as Error).message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
