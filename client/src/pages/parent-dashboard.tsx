import { useQuery } from "@tanstack/react-query";
import { BarChart3, Calendar, Clock, MessageSquare, Download, Settings, User, BookOpen, Gamepad2, Trophy } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProgressBar from "@/components/progress-bar";

export default function ParentDashboard() {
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

  // Mock data for parent dashboard (would come from API in real implementation)
  const weeklyStats = {
    storiesCompleted: 8,
    gamesPlayed: 23,
    learningTime: "3h 45m",
    averageScore: 87,
  };

  const recentActivities = [
    {
      id: 1,
      type: "story",
      title: "Completed 'Noah's Ark'",
      time: "2 hours ago",
      score: 95,
    },
    {
      id: 2,
      type: "game",
      title: "Played Memory Game",
      time: "Yesterday",
      score: 82,
    },
    {
      id: 3,
      type: "achievement",
      title: "Earned 'Story Explorer' badge",
      time: "2 days ago",
      score: null,
    },
    {
      id: 4,
      type: "story",
      title: "Completed 'David and Goliath'",
      time: "3 days ago",
      score: 91,
    },
  ];

  const discussionPrompts = [
    {
      category: "Today's Question",
      icon: "💫",
      prompt: "What can we learn about being brave from David's story?",
    },
    {
      category: "Family Discussion",
      icon: "🤝",
      prompt: "How do both Noah and David show trust in God?",
    },
    {
      category: "Values Talk",
      icon: "❤️",
      prompt: "Why is forgiveness important in the stories we read?",
    },
    {
      category: "Critical Thinking",
      icon: "🧠",
      prompt: "What would you have done in Joseph's situation?",
    },
  ];

  const weeklyProgress = [
    { day: "Mon", completed: true, stories: 2, games: 4 },
    { day: "Tue", completed: true, stories: 1, games: 3 },
    { day: "Wed", completed: true, stories: 3, games: 5 },
    { day: "Thu", completed: false, stories: 0, games: 2 },
    { day: "Fri", completed: false, stories: 0, games: 0 },
    { day: "Sat", completed: false, stories: 0, games: 0 },
    { day: "Sun", completed: false, stories: 0, games: 0 },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <BarChart3 className="text-primary-foreground" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="dashboard-title">
                Parent Dashboard
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" data-testid="export-report">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" size="sm" data-testid="dashboard-settings">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Child Overview */}
        <section className="mb-8" data-testid="child-overview">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="fredoka text-xl text-foreground" data-testid="child-name">
                    {user?.name || 'Your Child'}'s Learning Journey
                  </h2>
                  <p className="text-muted-foreground">
                    {user?.age ? `Age ${user.age}` : 'Young Learner'} • Member since January 2024
                  </p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl fredoka text-primary" data-testid="total-points-dashboard">
                    {user?.totalPoints?.toLocaleString() || '0'}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl fredoka text-secondary" data-testid="current-streak">
                    {user?.streakCount || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl fredoka text-accent" data-testid="stories-count-dashboard">
                    {stories?.length || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Stories Read</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl fredoka text-green-600" data-testid="achievements-earned">
                    {achievements?.length || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Achievements</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6" data-testid="dashboard-tabs">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="progress" data-testid="tab-progress">Progress</TabsTrigger>
            <TabsTrigger value="activities" data-testid="tab-activities">Activities</TabsTrigger>
            <TabsTrigger value="discussions" data-testid="tab-discussions">Discussions</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Weekly Summary */}
            <section data-testid="weekly-summary">
              <h3 className="fredoka text-xl text-foreground mb-4">This Week's Summary</h3>
              
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
                    <div className="text-2xl fredoka text-foreground" data-testid="weekly-stories">
                      {weeklyStats.storiesCompleted}
                    </div>
                    <div className="text-sm text-muted-foreground">Stories Completed</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <Gamepad2 className="w-8 h-8 text-secondary mx-auto mb-3" />
                    <div className="text-2xl fredoka text-foreground" data-testid="weekly-games">
                      {weeklyStats.gamesPlayed}
                    </div>
                    <div className="text-sm text-muted-foreground">Games Played</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <Clock className="w-8 h-8 text-accent mx-auto mb-3" />
                    <div className="text-2xl fredoka text-foreground" data-testid="weekly-time">
                      {weeklyStats.learningTime}
                    </div>
                    <div className="text-sm text-muted-foreground">Learning Time</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <Trophy className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <div className="text-2xl fredoka text-foreground" data-testid="average-score">
                      {weeklyStats.averageScore}%
                    </div>
                    <div className="text-sm text-muted-foreground">Average Score</div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Weekly Activity Grid */}
            <section data-testid="weekly-activity">
              <Card>
                <CardHeader>
                  <CardTitle className="fredoka text-lg flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Weekly Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-4">
                    {weeklyProgress.map((day, index) => (
                      <div key={day.day} className="text-center">
                        <div className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center ${
                          day.completed 
                            ? 'bg-accent text-orange-600' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {day.completed ? '✓' : index + 1}
                        </div>
                        <div className="text-xs text-muted-foreground mb-1">{day.day}</div>
                        <div className="text-xs text-muted-foreground">
                          {day.stories}📚 {day.games}🎮
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <section data-testid="detailed-progress">
              <h3 className="fredoka text-xl text-foreground mb-4">Detailed Progress</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Learning Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="fredoka text-lg">Learning Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Quran Stories</span>
                        <span className="font-medium">8/15</span>
                      </div>
                      <ProgressBar value={53} max={100} color="primary" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Bible Stories</span>
                        <span className="font-medium">6/12</span>
                      </div>
                      <ProgressBar value={50} max={100} color="secondary" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Game Completion</span>
                        <span className="font-medium">67/100</span>
                      </div>
                      <ProgressBar value={67} max={100} color="accent" />
                    </div>
                  </CardContent>
                </Card>

                {/* Skill Development */}
                <Card>
                  <CardHeader>
                    <CardTitle className="fredoka text-lg">Skill Development</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Reading Comprehension</span>
                        <span className="font-medium">Good</span>
                      </div>
                      <ProgressBar value={75} max={100} color="primary" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Critical Thinking</span>
                        <span className="font-medium">Excellent</span>
                      </div>
                      <ProgressBar value={90} max={100} color="secondary" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Cultural Awareness</span>
                        <span className="font-medium">Very Good</span>
                      </div>
                      <ProgressBar value={82} max={100} color="accent" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities" className="space-y-6">
            <section data-testid="recent-activities">
              <h3 className="fredoka text-xl text-foreground mb-4">Recent Activities</h3>
              
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center space-x-4 p-4 bg-muted rounded-lg">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'story' ? 'bg-primary/10' :
                          activity.type === 'game' ? 'bg-secondary/10' :
                          'bg-accent/10'
                        }`}>
                          {activity.type === 'story' && <BookOpen className="w-5 h-5 text-primary" />}
                          {activity.type === 'game' && <Gamepad2 className="w-5 h-5 text-secondary" />}
                          {activity.type === 'achievement' && <Trophy className="w-5 h-5 text-orange-600" />}
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground" data-testid={`activity-${activity.id}`}>
                            {activity.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">{activity.time}</p>
                        </div>
                        
                        {activity.score && (
                          <div className="text-right">
                            <div className="font-semibold text-foreground">{activity.score}%</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>

          {/* Discussions Tab */}
          <TabsContent value="discussions" className="space-y-6">
            <section data-testid="discussion-prompts">
              <h3 className="fredoka text-xl text-foreground mb-4">Family Discussion Prompts</h3>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {discussionPrompts.map((prompt, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{prompt.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground mb-2" data-testid={`prompt-category-${index}`}>
                            {prompt.category}
                          </h4>
                          <p className="text-sm text-muted-foreground" data-testid={`prompt-text-${index}`}>
                            "{prompt.prompt}"
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Tips for Parents */}
            <section data-testid="parent-tips">
              <Card>
                <CardHeader>
                  <CardTitle className="fredoka text-lg flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Tips for Meaningful Conversations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>• Ask open-ended questions that encourage your child to think deeply about the stories</p>
                    <p>• Connect story lessons to real-life situations your child can relate to</p>
                    <p>• Encourage your child to compare characters and their choices</p>
                    <p>• Create a safe space for questions about different beliefs and traditions</p>
                    <p>• Use stories as starting points for discussions about kindness, courage, and forgiveness</p>
                    <p>• Celebrate your child's insights and thoughtful responses</p>
                  </div>
                </CardContent>
              </Card>
            </section>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
