import React from 'react';
import type { TimelineDotProps } from './types';

const TimelineDot: React.FC<TimelineDotProps> = ({ 
  stepIndex, 
  currentStep, 
  category, 
  isLastStep 
}) => {
  return (
    <>
      {/* Desktop Timeline Dot */}
      <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2" 
           style={{ top: '3rem' }}>
        <div className={`w-6 h-6 rounded-full border-4 transition-all duration-300 ${
          stepIndex === currentStep
            ? `bg-gradient-to-r ${category.gradient} border-white shadow-lg scale-125`
            : stepIndex < currentStep
              ? 'bg-green-500 border-white'
              : 'bg-gray-300 border-white'
        }`}>
          {stepIndex === currentStep && (
            <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${category.gradient} animate-ping opacity-75`}></div>
          )}
        </div>
      </div>

      {/* Mobile Timeline Dot */}
      <div className="block lg:hidden absolute left-4 transform -translate-x-1/2 -translate-y-1/2 z-20" 
           style={{ top: '3rem' }}>
        <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
          stepIndex === currentStep
            ? `bg-gradient-to-r ${category.gradient} border-white shadow-md scale-125`
            : stepIndex < currentStep
              ? 'bg-green-500 border-white'
              : 'bg-gray-300 border-white'
        }`}>
          {stepIndex === currentStep && (
            <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${category.gradient} animate-ping opacity-75`}></div>
          )}
        </div>
      </div>

      {/* Mobile Timeline Line */}
      {!isLastStep && (
        <div className="block lg:hidden absolute left-4 transform -translate-x-1/2 z-10" 
             style={{ top: '4rem', height: 'calc(100% - 2rem)' }}>
          <div className={`w-0.5 h-full transition-all duration-300 ${
            stepIndex < currentStep ? 'bg-green-500' : 'bg-gray-300'
          }`}></div>
        </div>
      )}
    </>
  );
};

export default TimelineDot;