import axios from 'axios';
import { WeatherData, ForecastDay, LocationSuggestion } from '../types/weather';

const API_KEY = 'baa8a047d07cb6eec9ca9aeb1bfdb405';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

class WeatherApiService {
  private async makeRequest(url: string, params: Record<string, any>) {
    try {
      const response = await axios.get(url, {
        params: {
          ...params,
          appid: API_KEY,
          units: 'metric'
        }
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
        }
        if (error.response?.status === 404) {
          throw new Error('Location not found. Please check the city name and try again.');
        }
        if (error.response?.status === 429) {
          throw new Error('API rate limit exceeded. Please try again later.');
        }
      }
      throw new Error('Failed to fetch weather data. Please check your internet connection.');
    }
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    const [currentData, forecastData] = await Promise.all([
      this.makeRequest(`${BASE_URL}/weather`, { lat, lon }),
      this.makeRequest(`${BASE_URL}/forecast`, { lat, lon })
    ]);

    // Process forecast data to get daily summaries
    const dailyForecasts: ForecastDay[] = [];
    const dailyData: { [key: string]: any[] } = {};

    // Group forecast data by date
    forecastData.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!dailyData[date]) {
        dailyData[date] = [];
      }
      dailyData[date].push(item);
    });

    // Process first 5 days
    Object.keys(dailyData).slice(0, 5).forEach(date => {
      const dayData = dailyData[date];
      const temps = dayData.map(d => d.main.temp);
      const humidities = dayData.map(d => d.main.humidity);
      const pressures = dayData.map(d => d.main.pressure);
      const windSpeeds = dayData.map(d => d.wind.speed);

      // Find day and night temperatures
      const dayTemp = Math.max(...temps);
      const nightTemp = Math.min(...temps);
      
      // Use the most common weather condition for the day
      const conditions = dayData.map(d => d.weather[0]);
      const mainCondition = conditions[Math.floor(conditions.length / 2)];

      dailyForecasts.push({
        date: new Date(date).toISOString().split('T')[0],
        temperature: {
          min: Math.min(...temps),
          max: Math.max(...temps),
          day: dayTemp,
          night: nightTemp
        },
        humidity: Math.round(humidities.reduce((a, b) => a + b) / humidities.length),
        condition: mainCondition.main,
        description: mainCondition.description,
        icon: mainCondition.icon,
        windSpeed: Math.round(windSpeeds.reduce((a, b) => a + b) / windSpeeds.length),
        pressure: Math.round(pressures.reduce((a, b) => a + b) / pressures.length),
        pop: Math.max(...dayData.map(d => d.pop || 0))
      });
    });

    return {
      location: {
        name: currentData.name,
        country: currentData.sys.country,
        lat: currentData.coord.lat,
        lon: currentData.coord.lon
      },
      current: {
        temperature: Math.round(currentData.main.temp),
        feelsLike: Math.round(currentData.main.feels_like),
        humidity: currentData.main.humidity,
        windSpeed: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
        windDeg: currentData.wind.deg,
        pressure: currentData.main.pressure,
        visibility: Math.round(currentData.visibility / 1000), // Convert to km
        uvIndex: 0, // Not available in free tier
        condition: currentData.weather[0].main,
        description: currentData.weather[0].description,
        icon: currentData.weather[0].icon
      },
      forecast: dailyForecasts
    };
  }

  async searchLocations(query: string): Promise<LocationSuggestion[]> {
    if (query.length < 2) return [];
    
    try {
      const data = await this.makeRequest(`${GEO_URL}/direct`, {
        q: query,
        limit: 5
      });

      return data.map((item: any) => ({
        name: item.name,
        country: item.country,
        state: item.state,
        lat: item.lat,
        lon: item.lon
      }));
    } catch (error) {
      console.error('Error searching locations:', error);
      return [];
    }
  }

  async getCurrentPosition(): Promise<{ lat: number; lon: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              reject(new Error('Location access denied by user.'));
              break;
            case error.POSITION_UNAVAILABLE:
              reject(new Error('Location information is unavailable.'));
              break;
            case error.TIMEOUT:
              reject(new Error('Location request timed out.'));
              break;
            default:
              reject(new Error('An unknown error occurred while retrieving location.'));
              break;
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }
}

export const weatherApi = new WeatherApiService();