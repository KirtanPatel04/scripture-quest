import { Link, useLocation } from "wouter";
import { Home, Book, Gamepad2, TrendingUp, User } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/stories", icon: Book, label: "Stories" },
    { path: "/games", icon: Gamepad2, label: "Games" },
    { path: "/progress", icon: TrendingUp, label: "Progress" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="bg-card border-t border-border sticky bottom-0" data-testid="navigation-bar">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around py-4">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path}>
                <button 
                  className="flex flex-col items-center space-y-1 bounce-hover"
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-medium ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}>
                    {item.label}
                  </span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
