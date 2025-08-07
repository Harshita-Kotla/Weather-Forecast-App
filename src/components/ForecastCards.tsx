import React from 'react';
import { Calendar, Droplets, Wind } from 'lucide-react';
import { ForecastDay } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface ForecastCardsProps {
  forecast: ForecastDay[];
}

export const ForecastCards: React.FC<ForecastCardsProps> = ({ forecast }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-6">5-Day Forecast</h3>
      <div className="grid gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              {/* Date and Weather Icon */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-white/90">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{formatDate(day.date)}</span>
                </div>
                <WeatherIcon condition={day.condition} size="lg" />
                <div>
                  <div className="text-white font-medium capitalize">
                    {day.description}
                  </div>
                </div>
              </div>

              {/* Temperature and Details */}
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">
                    {Math.round(day.temperature.max)}°
                  </div>
                  <div className="text-white/70">
                    {Math.round(day.temperature.min)}°
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-white/80">
                  <div className="flex items-center space-x-1">
                    <Droplets className="w-4 h-4 text-blue-300" />
                    <span className="text-sm">{day.humidity}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Wind className="w-4 h-4 text-green-300" />
                    <span className="text-sm">{day.windSpeed} km/h</span>
                  </div>
                  {day.pop > 0 && (
                    <div className="text-sm text-blue-200">
                      {Math.round(day.pop * 100)}% rain
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};