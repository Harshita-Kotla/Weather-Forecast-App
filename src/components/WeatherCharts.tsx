import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { WeatherData } from '../types/weather';

interface WeatherChartsProps {
  weather: WeatherData;
}

export const WeatherCharts: React.FC<WeatherChartsProps> = ({ weather }) => {
  const { forecast } = weather;

  // Prepare data for charts
  const temperatureData = forecast.map((day, index) => ({
    day: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
    high: day.temperature.max,
    low: day.temperature.min,
    humidity: day.humidity,
    wind: day.windSpeed,
    pressure: day.pressure,
    precipitation: Math.round(day.pop * 100)
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold text-gray-900 dark:text-white mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}{entry.unit || ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Temperature Trend */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl">
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          5-Day Temperature Forecast
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              className="text-gray-600 dark:text-gray-400"
              tickFormatter={(value) => `${value}°`}
            />
            <Tooltip 
              content={<CustomTooltip />}
              formatter={(value: any, name: string) => [
                `${value}°C`, 
                name === 'high' ? 'High' : 'Low'
              ]}
            />
            <Area
              type="monotone"
              dataKey="high"
              stackId="1"
              stroke="#ef4444"
              fill="url(#temperatureGradientHigh)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="low"
              stackId="2"
              stroke="#3b82f6"
              fill="url(#temperatureGradientLow)"
              strokeWidth={2}
            />
            <defs>
              <linearGradient id="temperatureGradientHigh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="temperatureGradientLow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Humidity and Wind Speed */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
            Humidity Levels
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                className="text-gray-600 dark:text-gray-400"
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                className="text-gray-600 dark:text-gray-400"
                tickFormatter={(value) => `${value}%`}
                domain={[0, 100]}
              />
              <Tooltip 
                content={<CustomTooltip />}
                formatter={(value: any) => [`${value}%`, 'Humidity']}
              />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="#14b8a6"
                strokeWidth={3}
                dot={{ fill: '#14b8a6', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, fill: '#14b8a6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
            Wind Speed
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                className="text-gray-600 dark:text-gray-400"
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                className="text-gray-600 dark:text-gray-400"
                tickFormatter={(value) => `${value} km/h`}
              />
              <Tooltip 
                content={<CustomTooltip />}
                formatter={(value: any) => [`${value} km/h`, 'Wind Speed']}
              />
              <Bar 
                dataKey="wind" 
                fill="#f97316" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Precipitation Probability */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl">
        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
          Precipitation Probability
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              className="text-gray-600 dark:text-gray-400"
              tickFormatter={(value) => `${value}%`}
              domain={[0, 100]}
            />
            <Tooltip 
              content={<CustomTooltip />}
              formatter={(value: any) => [`${value}%`, 'Precipitation']}
            />
            <Area
              type="monotone"
              dataKey="precipitation"
              stroke="#6366f1"
              fill="url(#precipitationGradient)"
              strokeWidth={2}
            />
            <defs>
              <linearGradient id="precipitationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};