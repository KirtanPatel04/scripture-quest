import { Link } from "wouter";
import { Puzzle, Move, Brain, HelpCircle } from "lucide-react";

interface GameCardProps {
  type: 'matching' | 'drag-drop' | 'memory' | 'quiz';
  title: string;
  description: string;
  href: string;
}

export default function GameCard({ type, title, description, href }: GameCardProps) {
  const getIcon = () => {
    switch (type) {
      case 'matching':
        return Puzzle;
      case 'drag-drop':
        return Move;
      case 'memory':
        return Brain;
      case 'quiz':
        return HelpCircle;
      default:
        return Puzzle;
    }
  };

  const getColors = () => {
    switch (type) {
      case 'matching':
        return { bg: 'bg-primary/10', text: 'text-primary' };
      case 'drag-drop':
        return { bg: 'bg-secondary/10', text: 'text-secondary' };
      case 'memory':
        return { bg: 'bg-accent/20', text: 'text-orange-600' };
      case 'quiz':
        return { bg: 'bg-green-100', text: 'text-green-600' };
      default:
        return { bg: 'bg-primary/10', text: 'text-primary' };
    }
  };

  const Icon = getIcon();
  const colors = getColors();

  return (
    <Link href={href}>
      <div 
        className="bg-card rounded-2xl p-4 shadow-lg bounce-hover cursor-pointer"
        data-testid={`game-card-${type}`}
      >
        <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-3 mx-auto`}>
          <Icon className={`w-8 h-8 ${colors.text}`} />
        </div>
        <h4 className="fredoka text-center text-foreground mb-1" data-testid={`game-title-${type}`}>
          {title}
        </h4>
        <p className="text-xs text-muted-foreground text-center">
          {description}
        </p>
      </div>
    </Link>
  );
}
