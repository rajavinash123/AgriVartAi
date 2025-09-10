import React, { useState, useEffect } from 'react';
import { Cloud, Wind, Droplets, ArrowDown } from 'lucide-react';

export function WeatherWidget() {
  const [weather, setWeather] = useState({
    temperature: '24°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
    windSpeed: '12 km/h'
  });

  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState('');

  const handleLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setWeather({
      temperature: Math.floor(15 + Math.random() * 20) + '°C',
      condition: ['Sunny', 'Cloudy', 'Partly Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
      humidity: Math.floor(50 + Math.random() * 40) + '%',
      windSpeed: Math.floor(5 + Math.random() * 20) + ' km/h'
    });
    setLoading(false);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Cloud className="w-12 h-12 mx-auto text-blue-600" />
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Weather Insights</h2>
          <p className="mt-2 text-lg text-gray-600">Real-time weather monitoring for better crop management</p>
        </div>

        <form onSubmit={handleLocationSubmit} className="max-w-md mx-auto mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Search'}
            </button>
          </div>
        </form>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
              <Cloud className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Condition</p>
                <p className="text-lg font-semibold">{weather.condition}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
              <ArrowDown className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-lg font-semibold">{weather.temperature}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
              <Droplets className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Humidity</p>
                <p className="text-lg font-semibold">{weather.humidity}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
              <Wind className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Wind Speed</p>
                <p className="text-lg font-semibold">{weather.windSpeed}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}