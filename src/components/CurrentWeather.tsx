import React from 'react';
import { Thermometer, Droplets, Wind, Eye, Gauge, Sun } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather }) => {
  const { location, current } = weather;

  const getWindDirection = (deg: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(deg / 22.5) % 16];
  };

  const formatTime = () => {
    return new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-white shadow-xl border border-white/20">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {location.name}, {location.country}
        </h1>
        <p className="text-white/80 text-lg">{formatTime()}</p>
      </div>

      {/* Main Weather Info */}
      <div className="flex items-center justify-center mb-8">
        <div className="text-center">
          <div className="mb-4">
            <WeatherIcon condition={current.condition} size="xl" />
          </div>
          <div className="text-6xl font-bold mb-2">{current.temperature}°</div>
          <div className="text-xl capitalize text-white/90 mb-2">
            {current.description}
          </div>
          <div className="text-lg text-white/70">
            Feels like {current.feelsLike}°
          </div>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Droplets className="w-5 h-5 text-blue-300" />
            <span className="text-white/80">Humidity</span>
          </div>
          <div className="text-2xl font-semibold">{current.humidity}%</div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Wind className="w-5 h-5 text-green-300" />
            <span className="text-white/80">Wind</span>
          </div>
          <div className="text-2xl font-semibold">{current.windSpeed} km/h</div>
          <div className="text-sm text-white/70">{getWindDirection(current.windDeg)}</div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Gauge className="w-5 h-5 text-yellow-300" />
            <span className="text-white/80">Pressure</span>
          </div>
          <div className="text-2xl font-semibold">{current.pressure}</div>
          <div className="text-sm text-white/70">hPa</div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Eye className="w-5 h-5 text-purple-300" />
            <span className="text-white/80">Visibility</span>
          </div>
          <div className="text-2xl font-semibold">{current.visibility}</div>
          <div className="text-sm text-white/70">km</div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Thermometer className="w-5 h-5 text-red-300" />
            <span className="text-white/80">Feels Like</span>
          </div>
          <div className="text-2xl font-semibold">{current.feelsLike}°</div>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Sun className="w-5 h-5 text-orange-300" />
            <span className="text-white/80">UV Index</span>
          </div>
          <div className="text-2xl font-semibold">N/A</div>
          <div className="text-sm text-white/70">Free tier</div>
        </div>
      </div>
    </div>
  );
};