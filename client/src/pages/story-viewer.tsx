import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Play, Pause, Volume2, Heart, Star, Trophy } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function StoryViewer() {
  const { id } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  
  const { data: story, isLoading } = useQuery({
    queryKey: ["/api/stories", id],
    queryFn: () => api.getStory(id!),
    enabled: !!id,
  });

  const { data: games } = useQuery({
    queryKey: ["/api/games", id],
    queryFn: () => api.getGames(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-primary rounded-full animate-pulse" />
          </div>
          <p className="text-muted-foreground">Loading story...</p>
        </div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="fredoka text-2xl text-foreground mb-2">Story not found</h2>
          <Link href="/stories">
            <Button>Back to Stories</Button>
          </Link>
        </div>
      </div>
    );
  }

  const traditionColor = story.tradition === "quran" ? "primary" : "secondary";

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/stories">
              <Button variant="ghost" size="sm" data-testid="back-button">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Stories
              </Button>
            </Link>
            
            <div className={`px-3 py-1 rounded-full ${
              story.tradition === "quran" ? "bg-primary" : "bg-secondary"
            }`}>
              <span className={`text-sm font-medium capitalize ${
                story.tradition === "quran" ? "text-primary-foreground" : "text-secondary-foreground"
              }`}>
                {story.tradition}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Story Header */}
        <section className="mb-8" data-testid="story-header">
          <div 
            className="h-64 bg-cover bg-center rounded-3xl relative overflow-hidden mb-6"
            style={{
              backgroundImage: story.imageUrl ? `url(${story.imageUrl})` : 
                `linear-gradient(135deg, ${story.tradition === 'quran' ? 'hsl(217 91% 60%)' : 'hsl(262 83% 67%)'} 0%, hsl(45 93% 65%) 100%)`
            }}
          >
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white/100"
                onClick={() => setIsPlaying(!isPlaying)}
                data-testid="play-button"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-primary" />
                ) : (
                  <Play className="w-6 h-6 text-primary ml-1" />
                )}
              </Button>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="fredoka text-3xl text-white mb-2" data-testid="story-title">
                {story.title}
              </h1>
              <div className="flex items-center space-x-4 text-white/90">
                <span className="text-sm">{story.duration} minutes</span>
                <span className="text-sm">{story.category}</span>
                <span className="text-sm">Ages {story.ageGroup}</span>
              </div>
            </div>
          </div>

          {/* Audio Controls */}
          <div className="bg-card rounded-2xl p-4 shadow-sm mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPlaying(!isPlaying)}
                  data-testid="audio-play-button"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 mr-2" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  {isPlaying ? "Pause" : "Play"} Story
                </Button>
                
                <Button variant="outline" size="sm" data-testid="audio-volume">
                  <Volume2 className="w-4 h-4 mr-2" />
                  Audio
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                {story.keyThemes?.map((theme, index) => (
                  <span 
                    key={theme}
                    className={`px-2 py-1 rounded-full text-xs ${
                      story.tradition === "quran" 
                        ? "bg-primary/10 text-primary" 
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story Content */}
        <section className="mb-8" data-testid="story-content">
          <Card>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed text-foreground">
                  {story.content}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Interactive Elements */}
        <section className="mb-8" data-testid="interactive-elements">
          <h3 className="fredoka text-2xl text-foreground mb-6">Test Your Understanding</h3>
          
          {games && games.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {games.map((game) => (
                <Link key={game.id} href={`/game/${game.id}`}>
                  <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          game.type === 'matching' ? 'bg-primary/10' :
                          game.type === 'drag-drop' ? 'bg-secondary/10' :
                          game.type === 'quiz' ? 'bg-accent/10' :
                          'bg-muted'
                        }`}>
                          {game.type === 'matching' && <Star className="w-6 h-6 text-primary" />}
                          {game.type === 'drag-drop' && <Heart className="w-6 h-6 text-secondary" />}
                          {game.type === 'quiz' && <Trophy className="w-6 h-6 text-orange-600" />}
                        </div>
                        <div>
                          <h4 className="fredoka text-lg text-foreground">{game.title}</h4>
                          <p className="text-sm text-muted-foreground capitalize">
                            {game.difficulty} difficulty
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h4 className="fredoka text-lg text-foreground mb-2">Games Coming Soon!</h4>
                <p className="text-muted-foreground">
                  Interactive games for this story are being prepared.
                </p>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Related Stories */}
        <section data-testid="related-stories">
          <h3 className="fredoka text-2xl text-foreground mb-6">Continue Your Journey</h3>
          
          <div className="flex space-x-4">
            <Link href="/stories">
              <Button variant="outline" data-testid="more-stories">
                Explore More Stories
              </Button>
            </Link>
            
            <Link href="/games">
              <Button data-testid="play-games">
                Play More Games
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
