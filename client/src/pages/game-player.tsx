import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Trophy, Star } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GamePlayer() {
  const { id } = useParams();
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  
  const { data: game, isLoading } = useQuery({
    queryKey: ["/api/games", id],
    queryFn: () => api.getGame(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-primary rounded-full animate-pulse" />
          </div>
          <p className="text-muted-foreground">Loading game...</p>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="fredoka text-2xl text-foreground mb-2">Game not found</h2>
          <Link href="/games">
            <Button>Back to Games</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (gameCompleted) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-orange-600" />
            </div>
            <CardTitle className="fredoka text-2xl">Game Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="space-y-2">
              <p className="text-lg">Your Score:</p>
              <div className="flex items-center justify-center space-x-1">
                <Star className="w-6 h-6 text-accent fill-current" />
                <span className="fredoka text-3xl text-primary">{score}</span>
                <span className="text-muted-foreground">points</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <Button asChild className="w-full">
                <Link href="/games">Play More Games</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/stories">Read More Stories</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/games">
              <Button variant="ghost" size="sm" data-testid="back-to-games">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Games
              </Button>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-accent px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-accent-foreground" data-testid="current-score">
                  {score}
                </span>
              </div>
              
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                game.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                game.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                'bg-red-100 text-red-600'
              }`}>
                {game.difficulty}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Title */}
        <section className="text-center mb-8" data-testid="game-header">
          <h1 className="fredoka text-3xl text-foreground mb-2" data-testid="game-title">
            {game.title}
          </h1>
          <p className="text-muted-foreground capitalize">
            {game.type} game • {game.difficulty} difficulty
          </p>
        </section>

        {/* Game Content */}
        <section data-testid="game-content">
          <Card>
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="w-12 h-12 text-primary" />
                </div>
                
                <div>
                  <h3 className="fredoka text-xl text-foreground mb-2">Game Ready!</h3>
                  <p className="text-muted-foreground mb-6">
                    This is a placeholder for the interactive game content. 
                    The actual game mechanics would be implemented here based on the game type.
                  </p>
                </div>

                {/* Mock Game Data Display */}
                {game.gameData && (
                  <div className="bg-muted rounded-lg p-4 text-left">
                    <h4 className="font-medium text-foreground mb-2">Game Data:</h4>
                    <pre className="text-xs text-muted-foreground overflow-auto">
                      {JSON.stringify(game.gameData, null, 2)}
                    </pre>
                  </div>
                )}

                <div className="space-y-4">
                  <Button 
                    onClick={() => {
                      setScore(Math.floor(Math.random() * 100) + 50);
                      setGameCompleted(true);
                    }}
                    className="w-full"
                    data-testid="start-game"
                  >
                    Start Game
                  </Button>
                  
                  <p className="text-xs text-muted-foreground">
                    Click to simulate game completion with a random score
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Game Instructions */}
        <section className="mt-8" data-testid="game-instructions">
          <Card>
            <CardHeader>
              <CardTitle className="fredoka text-lg">How to Play</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-muted-foreground">
                {game.type === 'matching' && (
                  <>
                    <p>• Match related items by clicking on pairs</p>
                    <p>• Find all matching pairs to complete the game</p>
                    <p>• Earn points for correct matches</p>
                  </>
                )}
                
                {game.type === 'drag-drop' && (
                  <>
                    <p>• Drag items to put them in the correct order</p>
                    <p>• Think about the sequence of events in the story</p>
                    <p>• Complete the timeline to win</p>
                  </>
                )}
                
                {game.type === 'quiz' && (
                  <>
                    <p>• Answer questions about the story</p>
                    <p>• Choose the best answer from the options</p>
                    <p>• Get points for correct answers</p>
                  </>
                )}
                
                {game.type === 'memory' && (
                  <>
                    <p>• Remember details from the story</p>
                    <p>• Match cards by flipping them over</p>
                    <p>• Find all pairs to complete the challenge</p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
