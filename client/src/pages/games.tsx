import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Gamepad2, Filter } from "lucide-react";
import { api } from "@/lib/api";
import GameCard from "@/components/game-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Games() {
  const [difficultyFilter, setDifficultyFilter] = useState<string>("");
  
  const { data: games, isLoading } = useQuery({
    queryKey: ["/api/games"],
    queryFn: () => api.getGames(),
  });

  const filteredGames = games?.filter(game => 
    !difficultyFilter || game.difficulty === difficultyFilter
  ) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <Gamepad2 className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading games...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Gamepad2 className="text-primary-foreground" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="games-title">Games</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                <SelectTrigger className="w-32" data-testid="difficulty-filter">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Levels</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Categories */}
        <section className="mb-8" data-testid="game-categories">
          <h2 className="fredoka text-3xl text-foreground mb-6">Choose Your Adventure</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <GameCard 
              type="matching" 
              title="Story Match" 
              description="Match characters to their stories and learn connections"
              href="/games/matching"
            />
            <GameCard 
              type="drag-drop" 
              title="Event Order" 
              description="Put story events in the correct sequence"
              href="/games/drag-drop"
            />
            <GameCard 
              type="memory" 
              title="Memory Challenge" 
              description="Remember important story details and characters"
              href="/games/memory"
            />
            <GameCard 
              type="quiz" 
              title="Knowledge Quiz" 
              description="Test your understanding of story lessons"
              href="/games/quiz"
            />
          </div>
        </section>

        {/* Available Games */}
        <section data-testid="available-games">
          <div className="mb-6">
            <h3 className="fredoka text-2xl text-foreground mb-2">
              {difficultyFilter ? `${difficultyFilter.charAt(0).toUpperCase() + difficultyFilter.slice(1)} Games` : 'All Games'}
            </h3>
            <p className="text-muted-foreground">
              {filteredGames.length} games available
            </p>
          </div>
          
          {filteredGames.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <div key={game.id} className="bg-card rounded-3xl shadow-lg p-6 bounce-hover cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      game.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                      game.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {game.difficulty}
                    </span>
                    <span className="text-xs text-muted-foreground capitalize">{game.type}</span>
                  </div>
                  
                  <h4 className="fredoka text-lg text-foreground mb-2" data-testid={`game-title-${game.id}`}>
                    {game.title}
                  </h4>
                  
                  <Button 
                    className="w-full mt-4"
                    data-testid={`play-game-${game.id}`}
                  >
                    Play Game
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Gamepad2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="fredoka text-xl text-foreground mb-2">No games found</h3>
              <p className="text-muted-foreground mb-4">
                {difficultyFilter 
                  ? `No ${difficultyFilter} games available yet.`
                  : "No games available yet. Games are created when you read stories!"
                }
              </p>
              <div className="space-x-4">
                <Button 
                  onClick={() => setDifficultyFilter("")}
                  variant="outline"
                  data-testid="clear-game-filter"
                >
                  Clear Filter
                </Button>
                <Button asChild data-testid="read-stories">
                  <a href="/stories">Read Stories</a>
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
