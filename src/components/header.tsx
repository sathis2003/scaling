import React from 'react';
import type { HeaderProps } from './types';
import logo from '../assets/logo.png';
import { CheckCircle, Target, Users, TrendingUp, Zap, Award } from 'lucide-react';

interface VideoDemoProps {
  url: string;
}

const VideoDemo: React.FC<VideoDemoProps> = ({ url }) => (
  <div className="max-w-3xl mx-auto my-4">
    <div className="rounded-2xl overflow-hidden shadow-lg bg-black">
      <video
        src={url}
        controls
        className="w-full max-h-[320px] object-contain"
        preload="metadata"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
);

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  features
}) => {
  const deliverySteps = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Strategic Assessment",
      description: "We analyze your current business state and identify the exact bottlenecks preventing your 100x growth",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Mission-Based Framework",
      description: "Get access to 36 strategic missions across 3 phases, each designed to systematically scale your business",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Implementation Support",
      description: "Premium tools, templates, and direct coaching support to ensure you execute each mission successfully",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Results Tracking",
      description: "Monitor your progress with clear metrics and celebrate wins as you unlock each level of growth",
      color: "from-orange-500 to-red-500"
    }
  ];

  const benefits = [
    "Clear step-by-step roadmap eliminates guesswork",
    "Proven framework used by successful entrepreneurs",
    "Premium tools and templates included",
    "Direct access to experienced mentors",
    "Community of like-minded growth-focused founders"
  ];

  return (
    <div className="relative">
      {/* Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo + Brand Name - Left */}
            <div className="flex items-center space-x-2">
              <img src={logo} alt="Logo" className="h-8 w-8 sm:h-10 sm:w-10 " />
              <span className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Dream100
              </span>
            </div>
            <div></div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="text-center py-4 sm:py-6 md:py-8 lg:py-12 px-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-600 font-semibold mb-4 sm:mb-6 lg:mb-8">
          {subtitle}
        </p>

        {/* Video Demo and Description */}
        <div className="max-w-5xl mx-auto my-8 px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Video */}
          <div className="relative w-full pb-[56.25%] rounded-2xl overflow-hidden shadow-lg bg-black">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/GTfNX_hqQ0Y"
              title="Dream100 Video Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Description */}
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-blue-600">
              Why Dream100?
            </h2>
            <p className="text-justify sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Most entrepreneurs get stuck in trial and error, wasting valuable time and
              money. At Dream 100 Club, we provide a clear step-by-step framework and
              premium tools that cut out the guesswork. Learn how to manage cash flow,
              build the right team, and scale your business confidently with proven
              systems.
            </p>
          </div>
        </div>

        {/* How We Deliver Section */}
        <div className="max-w-6xl mx-auto mt-16 mb-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How We Deliver <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">100x Growth</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our proven 4-step methodology transforms ambitious entrepreneurs into industry leaders
            </p>
          </div>

          {/* Delivery Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {deliverySteps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Connection Line (hidden on mobile) */}
                {index < deliverySteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-0"></div>
                )}
                
                <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 z-10">
                  {/* Step Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl mb-4 text-white group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits Section */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Benefits List */}
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  What Makes Us <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Different</span>
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mt-0.5">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* CTA Box */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    Ready to 100x Your Business?
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Join thousands of entrepreneurs who've transformed their businesses with our proven framework.
                  </p>
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Start Your Journey
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;