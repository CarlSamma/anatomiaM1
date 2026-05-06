'use client';

interface ProgressBarProps {
  progress: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({ 
  progress, 
  color = '#2D6A4F',
  size = 'md' 
}: ProgressBarProps) {
  const heightClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={`w-full bg-[#F5F0E8] rounded-full overflow-hidden ${heightClasses[size]}`}>
      <div 
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{ 
          width: `${Math.min(Math.max(progress, 0), 100)}%`,
          backgroundColor: color 
        }}
      />
    </div>
  );
}