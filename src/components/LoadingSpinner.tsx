import React from 'react';
import { Loader2, Cloud } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = 'Loading weather data...' 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-white">
      <div className="relative mb-6">
        <Cloud className="w-16 h-16 text-white/60" />
        <Loader2 className="w-8 h-8 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin" />
      </div>
      <p className="text-lg text-white/80 animate-pulse">{message}</p>
    </div>
  );
};