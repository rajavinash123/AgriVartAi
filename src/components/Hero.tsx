import React from 'react';
import { Camera, Play } from 'lucide-react';

interface HeroProps {
  onDemoClick: () => void;
}

export const Hero = ({ onDemoClick }: HeroProps) => {
  return (
    <section id="home" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Transform Your Farming with AI
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Empowering farmers with real-time insights and smart solutions for better crop management
            </p>
            <div className="space-x-4">
              <button className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Camera className="h-5 w-5 mr-2" />
                Analyze Your Crops
              </button>
              <button 
                onClick={onDemoClick}
                className="inline-flex items-center px-6 py-3 bg-white text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors"
              >
                <Play className="h-5 w-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Smart Farming"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};