import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'HR Director, TechCorp',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050532209_606123f4.webp',
      content: 'CertValidator has revolutionized our hiring process. We can now verify candidate credentials in minutes instead of weeks. The fraud detection capabilities have saved us from multiple bad hires.',
      rating: 5
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Registrar, State University',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050534106_fd3c4493.webp',
      content: 'As an educational institution, protecting the integrity of our certificates is paramount. This platform provides the security and reliability we need to maintain trust in our credentials.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Recruitment Manager, Global Solutions',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050536053_70eb7853.webp',
      content: 'The API integration was seamless, and the real-time verification results have streamlined our entire recruitment workflow. Highly recommended for any organization dealing with credential verification.',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Compliance Officer, FinanceFirst',
      image: 'https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050537826_5509a723.webp',
      content: 'In the financial sector, credential verification is critical. CertValidator gives us the confidence that our employees have legitimate qualifications. The blockchain security is a game-changer.',
      rating: 5
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied organizations who trust CertValidator 
            for their credential verification needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-8 relative hover:shadow-lg transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-blue-200">
                <Quote className="w-8 h-8" />
              </div>

              {/* Content */}
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Secure Your Hiring Process?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join over 1,000 organizations who have eliminated credential fraud 
              and streamlined their verification process with CertValidator.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;