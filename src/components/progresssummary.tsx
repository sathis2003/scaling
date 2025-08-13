import React from 'react';
import type { ProgressSummaryProps } from './types';

const ProgressSummary: React.FC<ProgressSummaryProps> = ({ 
  currentStepIndex, 
  totalSteps, 
  currentStep, 
  category, 
  title 
}) => {
  const progressPercentage = Math.round((currentStepIndex / totalSteps) * 100);

  return (
    <div className="mt-12 sm:mt-16 px-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-200">
        <div className="text-center mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            {title} Progress
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            {title === 'Overall Roadmap' 
              ? 'Progress across all phases of the Dream 100 Club Journey'
              : 'Master each step to boost your sales performance'
            }
          </p>
        </div>
        
        <div className="mb-6 sm:mb-8">
          <div className="flex justify-between text-sm font-medium text-gray-600 mb-3">
            <span>Step {currentStepIndex} of {totalSteps}</span>
            <span>{progressPercentage}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 shadow-inner">
            <div 
              className={`bg-gradient-to-r ${category.gradient} h-3 sm:h-4 rounded-full transition-all duration-500 ease-out shadow-md`}
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="text-center bg-gradient-to-r from-gray-50 to-white p-4 sm:p-6 rounded-xl sm:rounded-2xl">
          <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
            Currently Active: {currentStep.title}
          </h4>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-3 sm:mb-4">
            {currentStep.description}
          </p>
          <div className="text-xs sm:text-sm text-gray-500">
            {currentStep.substeps.length} key components to master
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressSummary;