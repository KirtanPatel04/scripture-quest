import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { BookOpen, Filter } from "lucide-react";
import { api } from "@/lib/api";
import StoryCard from "@/components/story-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Stories() {
  const [traditionFilter, setTraditionFilter] = useState<string>("");
  
  const { data: stories, isLoading } = useQuery({
    queryKey: ["/api/stories", traditionFilter],
    queryFn: () => api.getStories(traditionFilter),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading stories...</p>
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
                <BookOpen className="text-primary-foreground" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="stories-title">Stories</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={traditionFilter} onValueChange={setTraditionFilter}>
                <SelectTrigger className="w-32" data-testid="tradition-filter">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Stories</SelectItem>
                  <SelectItem value="quran">Quran</SelectItem>
                  <SelectItem value="bible">Bible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stories Grid */}
        <section data-testid="stories-grid">
          <div className="mb-6">
            <h2 className="fredoka text-3xl text-foreground mb-2">
              {traditionFilter ? `${traditionFilter.charAt(0).toUpperCase() + traditionFilter.slice(1)} Stories` : 'All Stories'}
            </h2>
            <p className="text-muted-foreground">
              {stories?.length || 0} stories available
            </p>
          </div>
          
          {stories && stories.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="fredoka text-xl text-foreground mb-2">No stories found</h3>
              <p className="text-muted-foreground mb-4">
                {traditionFilter 
                  ? `No ${traditionFilter} stories available yet.`
                  : "No stories available yet."
                }
              </p>
              <Button 
                onClick={() => setTraditionFilter("")}
                variant="outline"
                data-testid="clear-filter"
              >
                Clear Filter
              </Button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
