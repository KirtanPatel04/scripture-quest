interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  color?: 'primary' | 'secondary' | 'accent';
  animated?: boolean;
}

export default function ProgressBar({ 
  value, 
  max, 
  className = "", 
  color = 'primary',
  animated = false 
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const colorClasses = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent',
  };

  return (
    <div className={`w-full bg-muted rounded-full h-3 ${className}`} data-testid="progress-bar">
      <div 
        className={`h-3 rounded-full ${colorClasses[color]} ${animated ? 'progress-animation' : ''}`}
        style={{ width: `${percentage}%` }}
        data-testid="progress-fill"
      />
    </div>
  );
}
