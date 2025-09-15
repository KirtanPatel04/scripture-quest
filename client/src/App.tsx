import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Stories from "@/pages/stories";
import StoryViewer from "@/pages/story-viewer";
import Games from "@/pages/games";
import GamePlayer from "@/pages/game-player";
import Progress from "@/pages/progress";
import Profile from "@/pages/profile";
import Comparison from "@/pages/comparison";
import ParentDashboard from "@/pages/parent-dashboard";
import Navigation from "@/components/navigation";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/stories" component={Stories} />
        <Route path="/story/:id" component={StoryViewer} />
        <Route path="/games" component={Games} />
        <Route path="/game/:id" component={GamePlayer} />
        <Route path="/progress" component={Progress} />
        <Route path="/profile" component={Profile} />
        <Route path="/comparison/:id1/:id2" component={Comparison} />
        <Route path="/parent-dashboard" component={ParentDashboard} />
        <Route component={NotFound} />
      </Switch>
      <Navigation />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
