import React from 'react';
import { Shield, Zap, Lock, Database, CheckCircle, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Advanced Security',
      description: 'End-to-end encryption and blockchain validation ensure maximum security for all certificate verifications.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050542637_61716289.webp'
    },
    {
      icon: Zap,
      title: 'Instant Verification',
      description: 'Get verification results in seconds with our AI-powered OCR and machine learning algorithms.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050544487_5ec5b9f3.webp'
    },
    {
      icon: Database,
      title: 'Comprehensive Database',
      description: 'Access to millions of verified certificates from accredited institutions worldwide.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050546303_91da34f6.webp'
    },
    {
      icon: Lock,
      title: 'Privacy Protected',
      description: 'Your data is protected with military-grade encryption and strict privacy policies.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050542637_61716289.webp'
    },
    {
      icon: CheckCircle,
      title: 'Fraud Detection',
      description: 'Advanced AI algorithms detect sophisticated forgeries and alert authorities instantly.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050544487_5ec5b9f3.webp'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Verify certificates from institutions across 150+ countries with local compliance.',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050546303_91da34f6.webp'
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Why Choose CertValidator?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with institutional partnerships 
            to provide the most reliable certificate verification service available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-8">Trusted by Leading Organizations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">127+</div>
              <div className="text-sm text-gray-600">Universities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">2.1M+</div>
              <div className="text-sm text-gray-600">Verifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">150+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">99.9%</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;