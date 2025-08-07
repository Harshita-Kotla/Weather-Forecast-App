import React, { useState, useEffect } from 'react';
import { WeatherData } from './types/weather';
import { weatherApi } from './services/weatherApi';
import { ThemeProvider } from './contexts/ThemeContext';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { WeatherCharts } from './components/WeatherCharts';
import { ForecastCards } from './components/ForecastCards';
import { ThemeToggle } from './components/ThemeToggle';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { ApiKeyNotice } from './components/ApiKeyNotice';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await weatherApi.getCurrentWeather(lat, lon);
      setWeather(weatherData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (lat: number, lon: number) => {
    fetchWeather(lat, lon);
  };

  const handleCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const position = await weatherApi.getCurrentPosition();
      await fetchWeather(position.lat, position.lon);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get current location');
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (weather) {
      fetchWeather(weather.location.lat, weather.location.lon);
    }
  };

  // Load default location (London) on app start
  useEffect(() => {
    fetchWeather(51.5074, -0.1278); // London coordinates
  }, []);

  const getBackgroundClass = () => {
    if (!weather) return 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800';
    
    const condition = weather.current.condition.toLowerCase();
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;

    if (isNight) {
      return 'bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900';
    }

    switch (condition) {
      case 'clear':
        return 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600';
      case 'clouds':
        return 'bg-gradient-to-br from-gray-500 via-gray-600 to-gray-700';
      case 'rain':
      case 'drizzle':
        return 'bg-gradient-to-br from-gray-600 via-gray-700 to-blue-800';
      case 'thunderstorm':
        return 'bg-gradient-to-br from-gray-800 via-purple-800 to-indigo-900';
      case 'snow':
        return 'bg-gradient-to-br from-blue-300 via-blue-400 to-blue-500';
      default:
        return 'bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800';
    }
  };

  return (
    <ThemeProvider>
      <div className={`min-h-screen transition-all duration-1000 ${getBackgroundClass()}`}>
        <ThemeToggle />
        
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Weather Analysis
            </h1>
            <p className="text-xl text-white/80">
              Get detailed weather information and forecasts for any location
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-12">
            <SearchBar
              onLocationSelect={handleLocationSelect}
              onCurrentLocation={handleCurrentLocation}
              isLoading={loading}
            />
          </div>

          {/* Content */}
          {loading && <LoadingSpinner />}
          
          {error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}
          
          {weather && !loading && !error && (
            <div className="space-y-12">
              {/* Current Weather */}
              <CurrentWeather weather={weather} />
              
              {/* Forecast Cards */}
              <ForecastCards forecast={weather.forecast} />
              
              {/* Charts */}
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                <h2 className="text-3xl font-bold text-white mb-8 text-center">
                  Weather Analysis Charts
                </h2>
                <WeatherCharts weather={weather} />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-white/60">
          <p>Weather data provided by OpenWeatherMap • Built with React & Tailwind CSS</p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;