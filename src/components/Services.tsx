import React from 'react';
import { Camera, Plane as Plant, MessageSquare } from 'lucide-react';

interface ServicesProps {
  onNavigate: (sectionId: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <p className="mt-4 text-lg text-gray-600">Comprehensive solutions for modern farming</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
            <Camera className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Crop Analysis</h3>
            <p className="text-gray-600 mb-4">Upload your crop images for instant AI analysis</p>
            <button 
              onClick={() => onNavigate('crop-analysis')}
              className="inline-flex items-center px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
            >
              Try Now
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
            <Plant className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Soil Monitoring</h3>
            <p className="text-gray-600 mb-4">Real-time soil health tracking and recommendations</p>
            <button 
              onClick={() => onNavigate('soil-monitoring')}
              className="inline-flex items-center px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
            >
              Learn More
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
            <MessageSquare className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Farming Community</h3>
            <p className="text-gray-600 mb-4">Join our WhatsApp group for expert guidance and community support</p>
            <a 
              href="https://chat.whatsapp.com/your-group-link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
            >
              Join Group
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}