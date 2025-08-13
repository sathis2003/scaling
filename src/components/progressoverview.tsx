import React from 'react';
import { CheckCircle } from 'lucide-react';
import type { ProgressOverviewProps } from './types';

const ProgressOverview: React.FC<ProgressOverviewProps> = ({ 
  currentStep, 
  totalSteps, 
  category 
}) => {
  const gradientClass = category?.gradient || 'from-blue-600 to-purple-600';
  
  return (
    <div className="flex justify-center mb-6 sm:mb-8 lg:mb-12 px-4">
      <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 bg-white rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 border border-gray-200 overflow-x-auto max-w-full">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div key={index} className="flex items-center flex-shrink-0">
            <div className={`relative flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full border-2 sm:border-4 transition-all duration-300 ${
              index === currentStep
                ? `border-blue-500 bg-gradient-to-r ${gradientClass} text-white shadow-lg transform scale-110`
                : index < currentStep
                  ? 'border-green-500 bg-green-500 text-white'
                  : 'border-gray-300 bg-gray-100 text-gray-400'
            }`}>
              {index < currentStep ? (
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
              ) : (
                // Removed the span with numbers - now shows empty circle
                <></>
              )}
            </div>
            {index < totalSteps - 1 && (
              <div className={`w-2 sm:w-4 md:w-6 lg:w-8 h-0.5 sm:h-1 mx-0.5 sm:mx-1 lg:mx-2 rounded-full transition-all duration-300 ${
                index < currentStep ? 'bg-green-500' : 'bg-gray-300'
              }`}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressOverview;