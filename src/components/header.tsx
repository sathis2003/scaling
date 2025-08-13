import React from 'react';
import type { HeaderProps } from './types';

const Header: React.FC<HeaderProps> = ({ 
  title, 
  subtitle, 
  features, 
  activeTopic, 
  onTabChange 
}) => {
  return (
    <div className="relative">
      {/* Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Logo - Left */}
            <div className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Dream100
            </div>
            
            {/* Tab Navigation - Center (only show if tab props are provided) */}
            {activeTopic && onTabChange && (
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => onTabChange('Scaling')}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTopic === 'Scaling'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Scale
                </button>
                <button
                  onClick={() => onTabChange('salesBooster')}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTopic === 'salesBooster'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Sales Booster
                </button>
              </div>
            )}
            
            {/* Fallback Center Title (when no tabs) */}
            {!activeTopic && (
              <div className="absolute left-1/2 transform -translate-x-1/2 text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Scale
              </div>
            )}
            
            {/* Empty div for balance */}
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
      
        {/* Key Features */}
        <div className="max-w-5xl mx-auto mb-4 sm:mb-6 lg:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
            {features.map((feature: string, index: number) => (
              <div key={index} className="bg-white rounded-lg sm:rounded-xl shadow-md p-3 sm:p-4 lg:p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow duration-300">
                <p className="text-xs sm:text-sm lg:text-base font-medium text-gray-700 leading-relaxed">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;