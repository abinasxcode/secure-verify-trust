import React from 'react';
import { Shield, Upload, CheckCircle, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onVerifyClick: () => void;
  onInstitutionsClick: () => void;
  onEmployersClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ 
  onVerifyClick, 
  onInstitutionsClick, 
  onEmployersClick 
}) => {
  return (
    <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050526365_dcca3c4f.webp"
          alt="Certificate Validation"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Floating Animation Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300/20 rounded-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 bg-white/5 rounded-full animate-ping"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          {/* Main Headline */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6 animate-pulse">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Smart Certificate
              <span className="block text-blue-300">Authenticity Validator</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Combat fake degrees and forged certificates with our AI-powered validation platform. 
              Instant verification, institutional trust, and blockchain security.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onVerifyClick}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transform transition-all duration-200 hover:scale-105 shadow-lg flex items-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span>Verify a Certificate</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={onInstitutionsClick}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transform transition-all duration-200 hover:scale-105"
            >
              For Institutions
            </button>
            <button
              onClick={onEmployersClick}
              className="border-2 border-blue-300 text-blue-300 px-8 py-4 rounded-lg font-semibold hover:bg-blue-300 hover:text-blue-900 transform transition-all duration-200 hover:scale-105"
            >
              For Employers
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Instant Verification</h3>
              <p className="text-blue-100">Get results in seconds with our advanced OCR and AI technology</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Blockchain Security</h3>
              <p className="text-blue-100">Cryptographic validation ensures tamper-proof verification</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Integration</h3>
              <p className="text-blue-100">Seamless API integration with existing HR and ERP systems</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;