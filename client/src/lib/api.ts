import { apiRequest } from "./queryClient";

export const api = {
  // User endpoints
  getUser: () => fetch("/api/user").then(res => res.json()),
  updateUser: (id: string, updates: any) => 
    apiRequest("PATCH", `/api/user/${id}`, updates).then(res => res.json()),

  // Story endpoints
  getStories: (tradition?: string) => {
    const url = tradition ? `/api/stories?tradition=${tradition}` : "/api/stories";
    return fetch(url).then(res => res.json());
  },
  getStory: (id: string) => fetch(`/api/stories/${id}`).then(res => res.json()),
  generateStory: (data: any) => 
    apiRequest("POST", "/api/stories/generate", data).then(res => res.json()),

  // Game endpoints
  getGames: (storyId?: string) => {
    const url = storyId ? `/api/games?storyId=${storyId}` : "/api/games";
    return fetch(url).then(res => res.json());
  },
  getGame: (id: string) => fetch(`/api/games/${id}`).then(res => res.json()),
  generateGame: (data: any) => 
    apiRequest("POST", "/api/games/generate", data).then(res => res.json()),

  // Progress endpoints
  getProgress: (userId: string) => 
    fetch(`/api/progress/${userId}`).then(res => res.json()),
  createProgress: (data: any) => 
    apiRequest("POST", "/api/progress", data).then(res => res.json()),

  // Achievement endpoints
  getAchievements: () => fetch("/api/achievements").then(res => res.json()),
  getUserAchievements: (userId: string) => 
    fetch(`/api/achievements/${userId}`).then(res => res.json()),

  // Comparison endpoint
  compareStories: (story1Id: string, story2Id: string) =>
    apiRequest("POST", "/api/stories/compare", { story1Id, story2Id }).then(res => res.json()),
};
