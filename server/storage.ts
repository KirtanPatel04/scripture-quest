import { 
  type User, 
  type InsertUser,
  type Story,
  type InsertStory,
  type Game,
  type InsertGame,
  type UserProgress,
  type InsertUserProgress,
  type Achievement,
  type InsertAchievement,
  type UserAchievement,
  type InsertUserAchievement
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Story methods
  getStories(): Promise<Story[]>;
  getStory(id: string): Promise<Story | undefined>;
  getStoriesByTradition(tradition: string): Promise<Story[]>;
  createStory(story: InsertStory): Promise<Story>;
  
  // Game methods
  getGames(): Promise<Game[]>;
  getGame(id: string): Promise<Game | undefined>;
  getGamesByStory(storyId: string): Promise<Game[]>;
  createGame(game: InsertGame): Promise<Game>;
  
  // Progress methods
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getProgressByStory(userId: string, storyId: string): Promise<UserProgress | undefined>;
  createProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;
  
  // Achievement methods
  getAchievements(): Promise<Achievement[]>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  createUserAchievement(userAchievement: InsertUserAchievement): Promise<UserAchievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private stories: Map<string, Story> = new Map();
  private games: Map<string, Game> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private achievements: Map<string, Achievement> = new Map();
  private userAchievements: Map<string, UserAchievement> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default user
    const defaultUser: User = {
      id: randomUUID(),
      name: "Maya",
      age: 8,
      streakCount: 7,
      totalPoints: 1240,
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create sample achievements
    const achievements: Achievement[] = [
      {
        id: randomUUID(),
        title: "Story Explorer",
        description: "Read 10 stories",
        icon: "book-reader",
        requirement: 10,
        type: "stories_read",
      },
      {
        id: randomUUID(),
        title: "Game Master",
        description: "Complete 25 games",
        icon: "puzzle-piece",
        requirement: 25,
        type: "games_completed",
      },
      {
        id: randomUUID(),
        title: "Streak Keeper",
        description: "Maintain a 7-day streak",
        icon: "fire",
        requirement: 7,
        type: "streak",
      },
    ];
    
    achievements.forEach(achievement => {
      this.achievements.set(achievement.id, achievement);
    });

    // Add sample stories
    const sampleStories: Story[] = [
      {
        id: randomUUID(),
        title: "Noah's Great Adventure",
        content: "Join Prophet Noah as he builds the amazing ark and saves all the animals from the great flood. Learn about faith, obedience, and God's protection.",
        tradition: "quran",
        category: "Prophets",
        ageGroup: "5-10",
        duration: 15,
        imageUrl: "https://pixabay.com/get/gaa9478c84e74d5be6526e67f167c99df33e6fd7d1dbf2b191428b350a6e8175eb76a17210f737c0c39cf26b57c17032d233e0b575f8ccd14afe89822c5a551a9_1280.jpg",
        keyThemes: ["Faith", "Obedience", "Protection"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "David and the Giant",
        content: "Discover how brave young David defeated the enormous giant Goliath with just a sling and his faith in God. A story of courage and trust.",
        tradition: "bible",
        category: "Heroes",
        ageGroup: "5-10",
        duration: 12,
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        keyThemes: ["Courage", "Faith", "Trust"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Prophet Yusuf's Journey",
        content: "Learn about forgiveness and trusting in Allah's plan through the amazing story of Prophet Yusuf (Joseph).",
        tradition: "quran",
        category: "Prophets",
        ageGroup: "6-12",
        duration: 18,
        imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73b0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        keyThemes: ["Forgiveness", "Trust", "Family"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Joseph and His Brothers",
        content: "Discover how Joseph forgave his brothers who hurt him, showing great love and forgiveness.",
        tradition: "bible",
        category: "Family",
        ageGroup: "6-12",
        duration: 16,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        keyThemes: ["Forgiveness", "Trust", "Family"],
        createdAt: new Date(),
      },
    ];

    sampleStories.forEach(story => {
      this.stories.set(story.id, story);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      streakCount: 0,
      totalPoints: 0,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Story methods
  async getStories(): Promise<Story[]> {
    return Array.from(this.stories.values());
  }

  async getStory(id: string): Promise<Story | undefined> {
    return this.stories.get(id);
  }

  async getStoriesByTradition(tradition: string): Promise<Story[]> {
    return Array.from(this.stories.values()).filter(story => story.tradition === tradition);
  }

  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = randomUUID();
    const story: Story = { 
      ...insertStory, 
      id,
      createdAt: new Date(),
    };
    this.stories.set(id, story);
    return story;
  }

  // Game methods
  async getGames(): Promise<Game[]> {
    return Array.from(this.games.values());
  }

  async getGame(id: string): Promise<Game | undefined> {
    return this.games.get(id);
  }

  async getGamesByStory(storyId: string): Promise<Game[]> {
    return Array.from(this.games.values()).filter(game => game.storyId === storyId);
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const id = randomUUID();
    const game: Game = { 
      ...insertGame, 
      id,
      createdAt: new Date(),
    };
    this.games.set(id, game);
    return game;
  }

  // Progress methods
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(progress => progress.userId === userId);
  }

  async getProgressByStory(userId: string, storyId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(
      progress => progress.userId === userId && progress.storyId === storyId
    );
  }

  async createProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { 
      ...insertProgress, 
      id,
      createdAt: new Date(),
    };
    this.userProgress.set(id, progress);
    return progress;
  }

  async updateProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const progress = this.userProgress.get(id);
    if (!progress) return undefined;
    
    const updatedProgress = { ...progress, ...updates };
    this.userProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  // Achievement methods
  async getAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return Array.from(this.userAchievements.values()).filter(ua => ua.userId === userId);
  }

  async createUserAchievement(insertUserAchievement: InsertUserAchievement): Promise<UserAchievement> {
    const id = randomUUID();
    const userAchievement: UserAchievement = { 
      ...insertUserAchievement, 
      id,
      earnedAt: new Date(),
    };
    this.userAchievements.set(id, userAchievement);
    return userAchievement;
  }
}

export const storage = new MemStorage();
