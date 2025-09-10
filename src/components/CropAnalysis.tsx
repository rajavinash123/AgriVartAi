import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Search, AlertTriangle } from 'lucide-react';
import * as tf from '@tensorflow/tfjs';

interface PredictionResult {
  label: 'Healthy' | 'Paddy Blast' | 'Banana Wilt';
  confidence: number;
}

interface Solution {
  title: string;
  englishTitle: string;
  steps: {
    hindi: string;
    english: string;
  }[];
}

const SOLUTIONS: Record<string, Solution> = {
  'Paddy Blast': {
    title: 'पैडी ब्लास्ट के लिए समाधान:',
    englishTitle: 'Solutions for Paddy Blast:',
    steps: [
      {
        hindi: 'Fungicide का प्रयोग करो जैसे की Tricyclazole या Isoprothiolane.',
        english: 'Apply fungicides such as Tricyclazole or Isoprothiolane.'
      },
      {
        hindi: 'संक्रमित पौधों को तुरंत खेत से हटाओ.',
        english: 'Remove infected plants from the field immediately.'
      },
      {
        hindi: 'पौधों के बीच में सही distance maintain करो (10-15 cm).',
        english: 'Maintain proper spacing between plants (10-15 cm).'
      },
      {
        hindi: 'Nitrogen की मात्रा सही से दो, ज्यादा इस्तेमाल ना करो.',
        english: 'Apply nitrogen in appropriate amounts, avoid excess usage.'
      },
      {
        hindi: 'अच्छी drainage system का इंतज़ाम करो, पानी जमा ना होने दो.',
        english: 'Ensure good drainage system, prevent water stagnation.'
      }
    ]
  },
  'Banana Wilt': {
    title: 'केला विल्ट के लिए समाधान:',
    englishTitle: 'Solutions for Banana Wilt:',
    steps: [
      {
        hindi: 'बीमार पौधों को खेत से तुरंत निकालो और जलादो.',
        english: 'Remove and burn diseased plants immediately from the field.'
      },
      {
        hindi: 'Soil में bleaching powder या lime मिला कर treatment करो.',
        english: 'Treat soil with bleaching powder or lime.'
      },
      {
        hindi: 'खेत को कुछ दिन के लिए dry रहने दो पहले फिर दोबारा plantation करो.',
        english: 'Keep the field dry for a few days before replanting.'
      },
      {
        hindi: 'Over-irrigation से बचो, सही amount में पानी दो.',
        english: 'Avoid over-irrigation, provide water in appropriate amounts.'
      },
      {
        hindi: 'हर 3-4 दिन में plants को check करो symptoms के लिए.',
        english: 'Check plants every 3-4 days for symptoms.'
      }
    ]
  }
};

export function CropAnalysis() {
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    loadModel();
  }, []);

  const loadModel = async () => {
    try {
      const model = tf.sequential({
        layers: [
          tf.layers.conv2d({
            inputShape: [224, 224, 3],
            filters: 32,
            kernelSize: 3,
            activation: 'relu',
          }),
          tf.layers.maxPooling2d({ poolSize: [2, 2] }),
          tf.layers.flatten(),
          tf.layers.dense({ units: 3, activation: 'softmax' }),
        ],
      });
      
      setModel(model);
    } catch (err) {
      setError('Failed to load the model. Please try again later.');
    }
  };

  const preprocessImage = async (imageElement: HTMLImageElement) => {
    const tensor = tf.browser.fromPixels(imageElement)
      .resizeNearestNeighbor([224, 224])
      .toFloat()
      .expandDims();
    return tensor;
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setPrediction(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || !model || !imageRef.current) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const tensor = await preprocessImage(imageRef.current);
      const predictions = await model.predict(tensor) as tf.Tensor;
      const probabilities = await predictions.data();
      const maxProbIndex = probabilities.indexOf(Math.max(...Array.from(probabilities)));
      
      const labels = ['Healthy', 'Paddy Blast', 'Banana Wilt'];
      setPrediction({
        label: labels[maxProbIndex] as PredictionResult['label'],
        confidence: probabilities[maxProbIndex]
      });
      
      // Cleanup
      tensor.dispose();
      predictions.dispose();
    } catch (err) {
      setError('Failed to analyze the image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Camera className="w-12 h-12 mx-auto text-green-600" />
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            AI Crop Analysis
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Upload your crop image for instant disease detection and solutions
          </p>
        </div>

        <div className="mt-12 max-w-lg mx-auto">
          <div className="bg-gray-50 rounded-lg p-8 shadow-sm">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-green-500 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <img 
                  ref={imageRef}
                  src={selectedImage} 
                  alt="Selected crop" 
                  className="max-h-64 mx-auto rounded-lg"
                  crossOrigin="anonymous"
                />
              ) : (
                <div>
                  <Upload className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="mt-2 text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>

            <button
              className={`mt-6 w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 ${
                selectedImage && !isAnalyzing
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-gray-300 cursor-not-allowed text-gray-500'
              } transition-colors`}
              onClick={handleAnalyze}
              disabled={!selectedImage || isAnalyzing || !model}
            >
              <Search className="w-5 h-5" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Crop'}
            </button>

            {error && (
              <div className="mt-6 p-4 bg-red-50 rounded-lg flex items-center gap-2 text-red-700">
                <AlertTriangle className="w-5 h-5" />
                <p>{error}</p>
              </div>
            )}

            {prediction && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Analysis Result:</h3>
                  <p className="text-green-800">
                    {prediction.label} ({(prediction.confidence * 100).toFixed(2)}% confidence)
                  </p>
                </div>

                {prediction.label !== 'Healthy' && SOLUTIONS[prediction.label] && (
                  <div className="mt-4 space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900">{SOLUTIONS[prediction.label].title}</h4>
                      <ul className="mt-2 space-y-2">
                        {SOLUTIONS[prediction.label].steps.map((step, index) => (
                          <li key={`hindi-${index}`} className="text-gray-700">
                            {index + 1}. {step.hindi}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900">{SOLUTIONS[prediction.label].englishTitle}</h4>
                      <ul className="mt-2 space-y-2">
                        {SOLUTIONS[prediction.label].steps.map((step, index) => (
                          <li key={`english-${index}`} className="text-gray-700">
                            {index + 1}. {step.english}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}