import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { BookOpen, Flame, Star, Trophy, ExternalLink, ArrowRight, Heart, Scale } from "lucide-react";
import { api } from "@/lib/api";
import StoryCard from "@/components/story-card";
import GameCard from "@/components/game-card";
import ProgressBar from "@/components/progress-bar";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: user } = useQuery({
    queryKey: ["/api/user"],
    queryFn: api.getUser,
  });

  const { data: stories } = useQuery({
    queryKey: ["/api/stories"],
    queryFn: () => api.getStories(),
  });

  const { data: achievements } = useQuery({
    queryKey: ["/api/achievements"],
    queryFn: api.getAchievements,
  });

  const featuredStories = stories?.slice(0, 2) || [];
  const dailyProgress = 67; // Mock progress
  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const completedDays = 3;

  return (
    <div className="pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm" data-testid="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <BookOpen className="text-primary-foreground text-lg" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="app-title">Sacred Stories</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Streak Counter */}
              <div className="flex items-center space-x-2 bg-accent px-3 py-1 rounded-full">
                <Flame className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-accent-foreground" data-testid="streak-count">
                  {user?.streakCount || 0}
                </span>
              </div>
              
              {/* Points */}
              <div className="flex items-center space-x-2 bg-secondary px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-accent" />
                <span className="font-semibold text-secondary-foreground" data-testid="points-count">
                  {user?.totalPoints || 0}
                </span>
              </div>
              
              {/* Profile */}
              <Link href="/profile">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center cursor-pointer bounce-hover">
                  <span className="text-muted-foreground font-medium">
                    {user?.name?.[0] || 'U'}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-8" data-testid="welcome-section">
          <div className="gradient-bg rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="fredoka text-4xl text-white mb-4">
                Welcome back, <span data-testid="user-name">{user?.name || 'Friend'}</span>!
              </h2>
              <p className="text-xl text-white/90 mb-6">Ready for another amazing story adventure?</p>
              
              {/* Daily Goal Progress */}
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-white">Today's Goal</span>
                  <span className="text-sm text-white/80" data-testid="daily-progress">2/3 stories</span>
                </div>
                <ProgressBar value={dailyProgress} max={100} color="accent" animated />
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-4 right-4 floating-badge">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <Trophy className="text-orange-600 text-xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="mb-8" data-testid="featured-stories">
          <div className="flex justify-between items-center mb-6">
            <h3 className="fredoka text-3xl text-foreground">Today's Stories</h3>
            <Link href="/stories">
              <Button variant="ghost" className="text-primary hover:text-primary/80" data-testid="view-all-stories">
                View All <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {featuredStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        {/* Progress Section */}
        <section className="mb-8" data-testid="progress-section">
          <h3 className="fredoka text-3xl text-foreground mb-6">Your Amazing Progress</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Weekly Progress */}
            <div className="bg-card rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="fredoka text-lg text-foreground">This Week</h4>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Star className="text-primary w-5 h-5" />
                </div>
              </div>
              
              <div className="space-y-3">
                {weekdays.map((day, index) => (
                  <div key={day} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      index < completedDays ? 'bg-accent' : 'bg-muted'
                    }`} />
                    <span className="text-sm text-muted-foreground flex-1">{day}</span>
                    {index < completedDays ? (
                      <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">✓</span>
                      </div>
                    ) : (
                      <div className="w-5 h-5 bg-muted-foreground/30 rounded-full" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-card rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="fredoka text-lg text-foreground">Achievements</h4>
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Trophy className="text-accent w-5 h-5" />
                </div>
              </div>
              
              <div className="space-y-4">
                {achievements?.slice(0, 2).map((achievement) => (
                  <div key={achievement.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <BookOpen className="text-primary-foreground w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Stats */}
            <div className="bg-card rounded-3xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="fredoka text-lg text-foreground">Learning Stats</h4>
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Star className="text-secondary w-5 h-5" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Stories Read</span>
                    <span className="font-semibold text-foreground" data-testid="stories-read">42</span>
                  </div>
                  <ProgressBar value={84} max={100} color="primary" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Games Completed</span>
                    <span className="font-semibold text-foreground" data-testid="games-completed">128</span>
                  </div>
                  <ProgressBar value={76} max={100} color="secondary" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Games */}
        <section className="mb-8" data-testid="quick-games">
          <div className="flex justify-between items-center mb-6">
            <h3 className="fredoka text-3xl text-foreground">Quick Games</h3>
            <Link href="/games">
              <Button variant="ghost" className="text-primary hover:text-primary/80" data-testid="more-games">
                More Games <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <GameCard 
              type="matching" 
              title="Story Match" 
              description="Match characters to stories"
              href="/games"
            />
            <GameCard 
              type="drag-drop" 
              title="Drag & Drop" 
              description="Put events in order"
              href="/games"
            />
            <GameCard 
              type="memory" 
              title="Memory Game" 
              description="Remember story details"
              href="/games"
            />
            <GameCard 
              type="quiz" 
              title="Quick Quiz" 
              description="Test your knowledge"
              href="/games"
            />
          </div>
        </section>

        {/* Side-by-Side Comparison */}
        <section className="mb-8" data-testid="side-by-side-comparison">
          <div className="bg-card rounded-3xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="fredoka text-2xl text-foreground mb-2">Similar Stories</h3>
                  <p className="text-muted-foreground">Discover how both traditions share beautiful lessons</p>
                </div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <Scale className="text-primary text-xl" />
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Quran Side */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-sm">☪</span>
                    </div>
                    <h4 className="fredoka text-lg text-primary">Quran Story</h4>
                  </div>
                  
                  <div className="h-32 bg-gradient-to-r from-primary to-accent rounded-2xl flex items-center justify-center">
                    <span className="text-white font-medium">Prophet Yusuf's Journey</span>
                  </div>
                  
                  <h5 className="fredoka text-foreground">Prophet Yusuf's Journey</h5>
                  <p className="text-sm text-muted-foreground">Learn about forgiveness and trusting in Allah's plan</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">Forgiveness</span>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">Trust</span>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">Family</span>
                  </div>
                </div>

                {/* Bible Side */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-secondary-foreground text-sm">✝</span>
                    </div>
                    <h4 className="fredoka text-lg text-secondary">Bible Story</h4>
                  </div>
                  
                  <div className="h-32 bg-gradient-to-r from-secondary to-accent rounded-2xl flex items-center justify-center">
                    <span className="text-white font-medium">Joseph and His Brothers</span>
                  </div>
                  
                  <h5 className="fredoka text-foreground">Joseph and His Brothers</h5>
                  <p className="text-sm text-muted-foreground">Discover how Joseph forgave his brothers who hurt him</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs">Forgiveness</span>
                    <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs">Trust</span>
                    <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs">Family</span>
                  </div>
                </div>
              </div>
              
              {/* Shared Lesson */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="bg-accent/10 rounded-2xl p-4 text-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                    <Heart className="text-orange-600 text-xl" />
                  </div>
                  <h5 className="fredoka text-lg text-foreground mb-2">Shared Lesson</h5>
                  <p className="text-sm text-muted-foreground">
                    Both stories teach us that forgiving others, even when they hurt us, shows great strength and brings peace to our hearts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Parent Corner */}
        <section className="mb-8" data-testid="parent-corner">
          <div className="bg-card rounded-3xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="fredoka text-2xl text-foreground mb-2">Parent Corner</h3>
                <p className="text-muted-foreground">Track your child's learning journey</p>
              </div>
              <Link href="/parent-dashboard">
                <Button 
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium bounce-hover"
                  data-testid="parent-dashboard-button"
                >
                  View Full Report <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* Weekly Summary */}
              <div className="bg-muted rounded-2xl p-4">
                <h4 className="fredoka text-lg text-foreground mb-3">This Week</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stories completed</span>
                    <span className="font-semibold text-foreground" data-testid="weekly-stories">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Games played</span>
                    <span className="font-semibold text-foreground" data-testid="weekly-games">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Learning time</span>
                    <span className="font-semibold text-foreground" data-testid="weekly-time">3h 45m</span>
                  </div>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-muted rounded-2xl p-4">
                <h4 className="fredoka text-lg text-foreground mb-3">Recent Activities</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-0.5">
                      <BookOpen className="text-primary-foreground text-xs" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Completed "Noah's Ark"</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center mt-0.5">
                      <Trophy className="text-secondary-foreground text-xs" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Played Memory Game</p>
                      <p className="text-xs text-muted-foreground">Yesterday</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Discussion Prompts */}
              <div className="bg-muted rounded-2xl p-4">
                <h4 className="fredoka text-lg text-foreground mb-3">Talk About</h4>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-sm font-medium text-foreground mb-1">💫 Today's Question</p>
                    <p className="text-xs text-muted-foreground">"What can we learn about being brave from David's story?"</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-sm font-medium text-foreground mb-1">🤝 Family Discussion</p>
                    <p className="text-xs text-muted-foreground">"How do both Noah and David show trust in God?"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
