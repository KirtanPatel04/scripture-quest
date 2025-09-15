import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { User, Settings, Trophy, Star, BookOpen, Edit3 } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/user"],
    queryFn: api.getUser,
  });

  const { data: achievements } = useQuery({
    queryKey: ["/api/achievements"],
    queryFn: api.getAchievements,
  });

  const updateUserMutation = useMutation({
    mutationFn: (data: { name?: string; age?: number }) => 
      api.updateUser(user!.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      setIsEditing(false);
      toast({
        title: "Profile Updated!",
        description: "Your changes have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "There was an error updating your profile.",
        variant: "destructive",
      });
    },
  });

  const handleSaveProfile = () => {
    if (!editName.trim()) return;
    
    updateUserMutation.mutate({
      name: editName.trim(),
      age: editAge ? parseInt(editAge) : undefined,
    });
  };

  const openEditDialog = () => {
    setEditName(user?.name || "");
    setEditAge(user?.age?.toString() || "");
    setIsEditing(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 flex items-center justify-center">
        <div className="text-center">
          <User className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User className="text-primary-foreground" />
              </div>
              <h1 className="fredoka text-2xl text-primary" data-testid="profile-title">Profile</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <section className="mb-8" data-testid="profile-header">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Avatar className="w-24 h-24">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl fredoka">
                    {user?.name?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="fredoka text-3xl text-foreground mb-2" data-testid="user-name">
                    {user?.name || 'User'}
                  </h2>
                  {user?.age && (
                    <p className="text-muted-foreground mb-4" data-testid="user-age">
                      {user.age} years old
                    </p>
                  )}
                  
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                    <div className="flex items-center space-x-2 bg-accent px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 text-orange-600" />
                      <span className="font-semibold text-accent-foreground" data-testid="total-points">
                        {user?.totalPoints || 0}
                      </span>
                      <span className="text-sm text-accent-foreground">points</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 bg-secondary px-3 py-1 rounded-full">
                      <Trophy className="w-4 h-4 text-accent" />
                      <span className="font-semibold text-secondary-foreground" data-testid="streak-count">
                        {user?.streakCount || 0}
                      </span>
                      <span className="text-sm text-secondary-foreground">day streak</span>
                    </div>
                  </div>
                </div>
                
                <Dialog open={isEditing} onOpenChange={setIsEditing}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      onClick={openEditDialog}
                      data-testid="edit-profile-button"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent data-testid="edit-profile-dialog">
                    <DialogHeader>
                      <DialogTitle className="fredoka">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Enter your name"
                          data-testid="input-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          value={editAge}
                          onChange={(e) => setEditAge(e.target.value)}
                          placeholder="Enter your age"
                          min="3"
                          max="18"
                          data-testid="input-age"
                        />
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          onClick={handleSaveProfile}
                          disabled={updateUserMutation.isPending || !editName.trim()}
                          data-testid="save-profile"
                        >
                          {updateUserMutation.isPending ? "Saving..." : "Save Changes"}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsEditing(false)}
                          data-testid="cancel-edit"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Learning Stats */}
        <section className="mb-8" data-testid="learning-stats">
          <h2 className="fredoka text-2xl text-foreground mb-6">Learning Journey</h2>
          
          <div className="grid sm:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="fredoka text-2xl text-foreground" data-testid="stories-read-count">
                  24
                </h3>
                <p className="text-sm text-muted-foreground">Stories Read</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="fredoka text-2xl text-foreground" data-testid="games-played-count">
                  67
                </h3>
                <p className="text-sm text-muted-foreground">Games Played</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="fredoka text-2xl text-foreground" data-testid="achievements-count">
                  {achievements?.length || 0}
                </h3>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Achievements Gallery */}
        <section className="mb-8" data-testid="achievements-gallery">
          <h2 className="fredoka text-2xl text-foreground mb-6">Your Achievements</h2>
          
          {achievements && achievements.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className="border-2 border-accent/20 hover:border-accent/40 transition-colors">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 floating-badge">
                      <Trophy className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="fredoka text-lg text-foreground mb-2" data-testid={`achievement-${achievement.id}`}>
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="fredoka text-lg text-foreground mb-2">No Achievements Yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start reading stories and playing games to earn your first achievement!
                </p>
                <Button asChild data-testid="start-learning">
                  <a href="/stories">Start Learning</a>
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Settings */}
        <section data-testid="settings-section">
          <Card>
            <CardHeader>
              <CardTitle className="fredoka text-xl flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Settings & Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Learning Preferences</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Story difficulty: Adaptive</p>
                  <p>• Audio narration: Enabled</p>
                  <p>• Daily goal: 3 stories</p>
                  <p>• Reminder time: 4:00 PM</p>
                </div>
              </div>
              
              <div className="bg-muted rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Account Info</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Account type: Kid's Profile</p>
                  <p>• Parent supervision: Active</p>
                  <p>• Content filter: Age-appropriate</p>
                  <p>• Progress sharing: Enabled</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
