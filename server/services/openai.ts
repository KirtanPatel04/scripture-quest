import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface StoryGenerationRequest {
  tradition: 'quran' | 'bible';
  character: string;
  ageGroup: string;
  keyThemes: string[];
  duration: number; // in minutes
}

export interface GameGenerationRequest {
  storyTitle: string;
  storyContent: string;
  gameType: 'matching' | 'drag-drop' | 'fill-blank' | 'quiz';
  difficulty: 'easy' | 'medium' | 'hard';
}

export async function generateStory(request: StoryGenerationRequest): Promise<{
  title: string;
  content: string;
  imagePrompt: string;
}> {
  try {
    const prompt = `Generate a ${request.tradition} story for children aged ${request.ageGroup} about ${request.character}. 
    The story should take approximately ${request.duration} minutes to read aloud and incorporate these themes: ${request.keyThemes.join(', ')}.
    
    Make it engaging, age-appropriate, and educational. Include moral lessons that children can understand and apply.
    
    Respond with JSON in this format: 
    {
      "title": "story title",
      "content": "full story content appropriate for read-aloud",
      "imagePrompt": "detailed prompt for generating an illustration of this story"
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert children's religious educator who creates engaging, age-appropriate stories that teach moral values while respecting both Islamic and Christian traditions."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    throw new Error("Failed to generate story: " + (error as Error).message);
  }
}

export async function generateGame(request: GameGenerationRequest): Promise<{
  gameData: any;
}> {
  try {
    let prompt = '';
    
    switch (request.gameType) {
      case 'matching':
        prompt = `Create a matching game based on the story "${request.storyTitle}". 
        Generate 6-8 pairs of items to match (characters to actions, objects to descriptions, etc.).
        Difficulty: ${request.difficulty}
        
        Respond with JSON: {
          "gameData": {
            "pairs": [{"left": "item1", "right": "match1"}, ...]
          }
        }`;
        break;
        
      case 'drag-drop':
        prompt = `Create a drag-and-drop sequence game for "${request.storyTitle}".
        Generate 4-6 story events that need to be put in correct order.
        Difficulty: ${request.difficulty}
        
        Respond with JSON: {
          "gameData": {
            "events": ["First event", "Second event", ...],
            "correctOrder": [0, 1, 2, ...]
          }
        }`;
        break;
        
      case 'fill-blank':
        prompt = `Create a fill-in-the-blank game for "${request.storyTitle}".
        Generate 4-6 sentences with missing words and multiple choice options.
        Difficulty: ${request.difficulty}
        
        Respond with JSON: {
          "gameData": {
            "questions": [
              {
                "sentence": "The brave _____ defeated the giant.",
                "options": ["boy", "girl", "man", "woman"],
                "correct": 0
              }
            ]
          }
        }`;
        break;
        
      case 'quiz':
        prompt = `Create a multiple choice quiz about "${request.storyTitle}".
        Generate 5-8 questions testing comprehension of the story.
        Difficulty: ${request.difficulty}
        
        Respond with JSON: {
          "gameData": {
            "questions": [
              {
                "question": "Why did Noah build the ark?",
                "options": ["option1", "option2", "option3", "option4"],
                "correct": 0,
                "explanation": "brief explanation"
              }
            ]
          }
        }`;
        break;
    }

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert game designer for children's educational content. Create engaging, age-appropriate games that reinforce story comprehension."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    throw new Error("Failed to generate game: " + (error as Error).message);
  }
}

export async function generateStoryComparison(story1: string, story2: string): Promise<{
  similarities: string[];
  differences: string[];
  sharedLessons: string[];
}> {
  try {
    const prompt = `Compare these two religious stories and identify their similarities, differences, and shared moral lessons:
    
    Story 1: ${story1}
    Story 2: ${story2}
    
    Focus on themes that children can understand and learn from.
    
    Respond with JSON: {
      "similarities": ["similarity1", "similarity2", ...],
      "differences": ["difference1", "difference2", ...], 
      "sharedLessons": ["lesson1", "lesson2", ...]
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert in comparative religious education who helps children understand common moral values across traditions."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error) {
    throw new Error("Failed to generate comparison: " + (error as Error).message);
  }
}
