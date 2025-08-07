import React from 'react';
import { 
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning, 
  Cloudy, CloudDrizzle, Wind, Eye, EyeOff 
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ 
  condition, 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const getIcon = () => {
    const iconClass = `${sizeClasses[size]} ${className}`;
    
    switch (condition.toLowerCase()) {
      case 'clear':
        return <Sun className={`${iconClass} text-yellow-400`} />;
      case 'clouds':
        return <Cloud className={`${iconClass} text-gray-400`} />;
      case 'rain':
        return <CloudRain className={`${iconClass} text-blue-400`} />;
      case 'drizzle':
        return <CloudDrizzle className={`${iconClass} text-blue-300`} />;
      case 'thunderstorm':
        return <CloudLightning className={`${iconClass} text-purple-400`} />;
      case 'snow':
        return <CloudSnow className={`${iconClass} text-blue-200`} />;
      case 'mist':
      case 'fog':
      case 'haze':
        return <EyeOff className={`${iconClass} text-gray-400`} />;
      default:
        return <Cloudy className={`${iconClass} text-gray-400`} />;
    }
  };

  return getIcon();
};