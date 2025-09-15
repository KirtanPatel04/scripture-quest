import { Link } from "wouter";
import { Play, Star, Heart, Trophy, Clock } from "lucide-react";
import type { Story } from "@shared/schema";

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  const traditionColor = story.tradition === "quran" ? "bg-primary" : "bg-secondary";
  const traditionText = story.tradition === "quran" ? "text-primary-foreground" : "text-secondary-foreground";

  return (
    <Link href={`/story/${story.id}`}>
      <div 
        className="bg-card rounded-3xl shadow-lg overflow-hidden story-card cursor-pointer"
        data-testid={`story-card-${story.id}`}
      >
        <div 
          className="h-48 bg-cover bg-center relative"
          style={{
            backgroundImage: story.imageUrl ? `url(${story.imageUrl})` : 
              `linear-gradient(135deg, ${story.tradition === 'quran' ? 'hsl(217 91% 60%)' : 'hsl(262 83% 67%)'} 0%, hsl(45 93% 65%) 100%)`
          }}
        >
          <div className={`absolute top-4 left-4 ${traditionColor} px-3 py-1 rounded-full`}>
            <span className={`text-sm font-medium capitalize ${traditionText}`}>
              {story.tradition}
            </span>
          </div>
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center">
            <Play className="w-5 h-5 text-primary" />
          </div>
        </div>
        
        <div className="p-6">
          <h4 className="fredoka text-xl text-foreground mb-2" data-testid={`story-title-${story.id}`}>
            {story.title}
          </h4>
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {story.content.substring(0, 100)}...
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-1">
                {story.keyThemes?.slice(0, 3).map((theme, index) => (
                  <div 
                    key={theme}
                    className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                      index === 0 ? 'bg-accent' : 
                      index === 1 ? 'bg-secondary' : 'bg-primary'
                    }`}
                  >
                    {index === 0 && <Star className="w-3 h-3 text-orange-600" />}
                    {index === 1 && <Heart className="w-3 h-3 text-white" />}
                    {index === 2 && <Trophy className="w-3 h-3 text-white" />}
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {story.keyThemes?.length || 0} themes
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-primary">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">{story.duration} min</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
