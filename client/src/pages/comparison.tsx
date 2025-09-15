import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Heart, Scale, BookOpen } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Comparison() {
  const { id1, id2 } = useParams();
  
  const { data: comparisonData, isLoading } = useQuery({
    queryKey: ["/api/stories/compare", id1, id2],
    queryFn: () => api.compareStories(id1!, id2!),
    enabled: !!id1 && !!id2,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <Scale className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Comparing stories...</p>
        </div>
      </div>
    );
  }

  if (!comparisonData) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="fredoka text-2xl text-foreground mb-2">Stories not found</h2>
          <Link href="/stories">
            <Button>Back to Stories</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { story1, story2, comparison } = comparisonData;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/stories">
              <Button variant="ghost" size="sm" data-testid="back-to-stories">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Stories
              </Button>
            </Link>
            
            <div className="flex items-center space-x-3">
              <Scale className="w-6 h-6 text-primary" />
              <h1 className="fredoka text-xl text-primary" data-testid="comparison-title">
                Story Comparison
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Comparison Header */}
        <section className="mb-8" data-testid="comparison-header">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Scale className="w-12 h-12 text-primary" />
            </div>
            <h2 className="fredoka text-3xl text-foreground mb-4">Similar Stories, Shared Wisdom</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how different traditions share beautiful lessons and universal truths
            </p>
          </div>
        </section>

        {/* Side-by-Side Stories */}
        <section className="mb-8" data-testid="stories-comparison">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Story 1 */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-primary-foreground text-sm">
                      {story1.tradition === 'quran' ? '☪' : '✝'}
                    </span>
                  </div>
                  <CardTitle className="fredoka text-xl text-primary capitalize">
                    {story1.tradition} Story
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div 
                  className="h-32 bg-cover bg-center rounded-2xl mb-4"
                  style={{
                    backgroundImage: story1.imageUrl ? `url(${story1.imageUrl})` : 
                      `linear-gradient(135deg, hsl(217 91% 60%) 0%, hsl(45 93% 65%) 100%)`
                  }}
                />
                
                <h3 className="fredoka text-lg text-foreground mb-3" data-testid="story1-title">
                  {story1.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {story1.content}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {story1.keyThemes?.map((theme) => (
                    <Badge key={theme} variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {theme}
                    </Badge>
                  ))}
                </div>
                
                <Link href={`/story/${story1.id}`}>
                  <Button variant="outline" className="w-full" data-testid="read-story1">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Read Full Story
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Story 2 */}
            <Card className="border-2 border-secondary/20">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-secondary-foreground text-sm">
                      {story2.tradition === 'quran' ? '☪' : '✝'}
                    </span>
                  </div>
                  <CardTitle className="fredoka text-xl text-secondary capitalize">
                    {story2.tradition} Story
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div 
                  className="h-32 bg-cover bg-center rounded-2xl mb-4"
                  style={{
                    backgroundImage: story2.imageUrl ? `url(${story2.imageUrl})` : 
                      `linear-gradient(135deg, hsl(262 83% 67%) 0%, hsl(45 93% 65%) 100%)`
                  }}
                />
                
                <h3 className="fredoka text-lg text-foreground mb-3" data-testid="story2-title">
                  {story2.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {story2.content}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {story2.keyThemes?.map((theme) => (
                    <Badge key={theme} variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                      {theme}
                    </Badge>
                  ))}
                </div>
                
                <Link href={`/story/${story2.id}`}>
                  <Button variant="outline" className="w-full" data-testid="read-story2">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Read Full Story
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Comparison Analysis */}
        <section className="mb-8" data-testid="comparison-analysis">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Similarities */}
            <Card>
              <CardHeader>
                <CardTitle className="fredoka text-lg flex items-center text-accent">
                  <Heart className="w-5 h-5 mr-2" />
                  Similarities
                </CardTitle>
              </CardHeader>
              <CardContent>
                {comparison.similarities && comparison.similarities.length > 0 ? (
                  <ul className="space-y-2" data-testid="similarities-list">
                    {comparison.similarities.map((similarity, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-foreground">{similarity}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Both stories share common themes and values.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Differences */}
            <Card>
              <CardHeader>
                <CardTitle className="fredoka text-lg flex items-center text-primary">
                  <Scale className="w-5 h-5 mr-2" />
                  Differences
                </CardTitle>
              </CardHeader>
              <CardContent>
                {comparison.differences && comparison.differences.length > 0 ? (
                  <ul className="space-y-2" data-testid="differences-list">
                    {comparison.differences.map((difference, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-foreground">{difference}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Each story has its unique cultural context and details.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Shared Lessons */}
            <Card>
              <CardHeader>
                <CardTitle className="fredoka text-lg flex items-center text-secondary">
                  <Heart className="w-5 h-5 mr-2" />
                  Shared Lessons
                </CardTitle>
              </CardHeader>
              <CardContent>
                {comparison.sharedLessons && comparison.sharedLessons.length > 0 ? (
                  <ul className="space-y-2" data-testid="shared-lessons-list">
                    {comparison.sharedLessons.map((lesson, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-foreground">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Both stories teach important moral values and life lessons.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Shared Message */}
        <section data-testid="shared-message">
          <Card className="bg-gradient-to-r from-accent/10 to-secondary/10 border-accent/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 floating-badge">
                <Heart className="w-8 h-8 text-orange-600" />
              </div>
              
              <h3 className="fredoka text-2xl text-foreground mb-4">Universal Wisdom</h3>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
                These stories from different traditions show us that wisdom, kindness, and moral values 
                are shared across cultures. They teach us to be better people and care for one another.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/stories">
                  <Button variant="outline" data-testid="explore-more-stories">
                    Explore More Stories
                  </Button>
                </Link>
                
                <Link href="/games">
                  <Button data-testid="play-learning-games">
                    Play Learning Games
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
