import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Trophy, Star, Calendar, Book, Gamepad2 } from "lucide-react";
import { api } from "@/lib/api";
import ProgressBar from "@/components/progress-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Progress() {
  const { data: user } = useQuery({
    queryKey: ["/api/user"],
    queryFn: api.getUser,
  });

  const { data: achievements } = useQuery({
    queryKey: ["/api/achievements"],
    queryFn: api.getAchievements,
  });

  const { data: stories } = useQuery({
    queryKey: ["/api/stories"],
    queryFn: () => api.getStories(),
  });

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const currentWeek = [true, true, true, false, false, false, false]; // Mock data
  const streakCount = user?.streakCount || 0;
  const totalPoints = user?.totalPoints || 0;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <TrendingUp className="text-primary-foreground" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="progress-title">Progress</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="overview-cards">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="fredoka text-2xl text-foreground" data-testid="total-points">
                {totalPoints.toLocaleString()}
              </h3>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h3 className="fredoka text-2xl text-foreground" data-testid="streak-count">
                {streakCount}
              </h3>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Book className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="fredoka text-2xl text-foreground" data-testid="stories-completed">
                {stories?.length || 0}
              </h3>
              <p className="text-sm text-muted-foreground">Stories Read</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Gamepad2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="fredoka text-2xl text-foreground" data-testid="games-completed">
                42
              </h3>
              <p className="text-sm text-muted-foreground">Games Played</p>
            </CardContent>
          </Card>
        </section>

        {/* Weekly Activity */}
        <section className="mb-8" data-testid="weekly-activity">
          <Card>
            <CardHeader>
              <CardTitle className="fredoka text-xl flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                This Week's Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {weekdays.map((day, index) => (
                  <div key={day} className="text-center">
                    <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      currentWeek[index] 
                        ? 'bg-accent text-orange-600' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {currentWeek[index] ? '✓' : '○'}
                    </div>
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Weekly Goal</span>
                  <span className="text-sm font-medium">5/7 days</span>
                </div>
                <ProgressBar value={71} max={100} color="primary" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Learning Progress */}
        <section className="mb-8" data-testid="learning-progress">
          <h2 className="fredoka text-2xl text-foreground mb-6">Learning Progress</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Quran Stories */}
            <Card>
              <CardHeader>
                <CardTitle className="fredoka text-lg flex items-center">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs text-white">☪</span>
                  </div>
                  Quran Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Stories Completed</span>
                    <span className="font-medium">12/20</span>
                  </div>
                  <ProgressBar value={60} max={100} color="primary" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Games Played</span>
                    <span className="font-medium">28/40</span>
                  </div>
                  <ProgressBar value={70} max={100} color="accent" />
                </div>
              </CardContent>
            </Card>

            {/* Bible Stories */}
            <Card>
              <CardHeader>
                <CardTitle className="fredoka text-lg flex items-center">
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs text-white">✝</span>
                  </div>
                  Bible Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Stories Completed</span>
                    <span className="font-medium">8/15</span>
                  </div>
                  <ProgressBar value={53} max={100} color="secondary" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Games Played</span>
                    <span className="font-medium">18/30</span>
                  </div>
                  <ProgressBar value={60} max={100} color="accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Achievements */}
        <section data-testid="achievements-section">
          <h2 className="fredoka text-2xl text-foreground mb-6">Achievements</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements?.map((achievement) => (
              <Card key={achievement.id} className="border-2 border-accent/20">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="fredoka text-lg text-foreground mb-2" data-testid={`achievement-title-${achievement.id}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {achievement.description}
                  </p>
                  
                  <div className="bg-accent/10 rounded-lg p-2">
                    <span className="text-xs font-medium text-accent-foreground">
                      Earned! 🎉
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
