import React, { useState } from 'react';
import { Sprout, Droplets, FlaskRound as Flask, Thermometer } from 'lucide-react';

export function SoilMonitoring() {
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [soilData, setSoilData] = useState({
    moisture: '35%',
    ph: '6.5',
    temperature: '22°C',
    nutrients: 'Optimal'
  });

  const handleLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSoilData({
      moisture: Math.floor(30 + Math.random() * 40) + '%',
      ph: (6 + Math.random() * 2).toFixed(1),
      temperature: Math.floor(18 + Math.random() * 10) + '°C',
      nutrients: ['Low', 'Optimal', 'High'][Math.floor(Math.random() * 3)]
    });
    setLoading(false);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Sprout className="w-12 h-12 mx-auto text-green-600" />
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Soil Monitoring</h2>
          <p className="mt-2 text-lg text-gray-600">Track and optimize your soil conditions</p>
        </div>

        <form onSubmit={handleLocationSubmit} className="max-w-md mx-auto mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter field location..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Analyze'}
            </button>
          </div>
        </form>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <Droplets className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Moisture</p>
                <p className="text-lg font-semibold">{soilData.moisture}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <Flask className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">pH Level</p>
                <p className="text-lg font-semibold">{soilData.ph}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <Thermometer className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-lg font-semibold">{soilData.temperature}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <Sprout className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Nutrients</p>
                <p className="text-lg font-semibold">{soilData.nutrients}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}