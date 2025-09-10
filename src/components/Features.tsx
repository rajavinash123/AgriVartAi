import React from 'react';
import { 
  Bot, 
  Droplet, 
  TrendingUp, 
  MessageSquare, 
  Cloud, 
  Sprout 
} from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'AI-Based Crop Health Analysis',
    description: 'Upload crop images for instant disease detection and treatment recommendations'
  },
  {
    icon: Droplet,
    title: 'Smart Irrigation System',
    description: 'AI-powered soil moisture monitoring and optimal watering schedules'
  },
  {
    icon: TrendingUp,
    title: 'Market Price Prediction',
    description: 'Make informed selling decisions with AI-driven price forecasts'
  },
  {
    icon: MessageSquare,
    title: 'Personalized Farming Assistance',
    description: 'Get expert guidance through our AI chatbot system'
  },
  {
    icon: Cloud,
    title: 'Weather & Climate Alerts',
    description: 'Stay prepared with AI-generated weather forecasts'
  },
  {
    icon: Sprout,
    title: 'AI-Driven Yield Prediction',
    description: 'Accurate harvest predictions based on historical data'
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Our Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <feature.icon className="h-10 w-10 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};