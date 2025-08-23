import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { StepCardProps } from './types';

const StepCard: React.FC<StepCardProps> = ({ 
  step, 
  stepIndex, 
  isCurrent, 
  isExpanded, 
  category, 
  isLeft, 
  onToggleExpanded 
}) => {
  // const getDifficultyColor = (difficulty: string) => {
  //   switch (difficulty) {
  //     case 'easy': return 'text-green-600 bg-green-100';
  //     case 'medium': return 'text-yellow-600 bg-yellow-100';
  //     case 'hard': return 'text-red-600 bg-red-100';
  //     default: return 'text-gray-600 bg-gray-100';
  //   }
  // };

  // const getDifficultyIcon = (difficulty: string) => {
  //   switch (difficulty) {
  //     case 'easy': return <Target className="w-3 h-3" />;
  //     case 'medium': return <TrendingUp className="w-3 h-3" />;
  //     case 'hard': return <Zap className="w-3 h-3" />;
  //     default: return <Target className="w-3 h-3" />;
  //   }
  // };

  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'} relative`}>
          {/* Connection Line to Timeline */}
          <div className={`absolute top-12 sm:top-16 w-12 sm:w-16 h-0.5 sm:h-1 bg-gradient-to-r ${category.gradient} rounded-full ${
            isLeft ? 'right-0 translate-x-12 sm:translate-x-16' : 'left-0 -translate-x-12 sm:-translate-x-16'
          }`}></div>
          
          {/* Step Card */}
          <div 
            className={`bg-white rounded-2xl sm:rounded-3xl shadow-xl border-2 p-4 sm:p-6 lg:p-8 w-full max-w-sm sm:max-w-md lg:max-w-lg cursor-pointer transition-all duration-500 transform hover:scale-105 ${
              isCurrent 
                ? `border-4 border-blue-500 shadow-2xl bg-gradient-to-br from-blue-50 to-white` 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-2xl'
            } ${
              isLeft ? 'mr-16 sm:mr-20 lg:mr-24' : 'ml-16 sm:ml-20 lg:ml-24'
            }`}
            onClick={() => onToggleExpanded(stepIndex)}
          >
            {/* Step Header */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className={`w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 rounded-full flex items-center justify-center text-2xl sm:text-3xl lg:text-4xl shadow-lg transition-all duration-300 ${
                isCurrent 
                  ? `bg-gradient-to-r ${category.gradient} text-white transform scale-110 shadow-xl` 
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}>
                {step.icon}
              </div>
              <div className="text-right">
                <div className={`text-xs sm:text-sm font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-full shadow-md transition-all duration-300 mb-2 ${
                  isCurrent 
                    ? `bg-gradient-to-r ${category.gradient} text-white` 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  Mission {step.id}
                </div>
                <div className="text-xs text-gray-500">
                  {step.substeps.length} tasks
                </div>
              </div>
            </div>
            
            {/* Step Content */}
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 leading-tight">
              {step.title}
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
              {step.description}
            </p>
            
            {/* Expand/Collapse Indicator */}
            <div className="text-center mb-3 sm:mb-4">
              <div className={`inline-flex items-center text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isCurrent ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}>
                {isExpanded ?  'Show Missions': 'Hide Missions'}
                <ArrowDown className={`ml-2 w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </div>
            </div>
                
            {/* Substeps - Expandable */}
            {isExpanded || (
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.gradient}`}></div>
                  Mission Tasks:
                </h4>
                <div className="grid gap-3 sm:gap-4">
                  {step.substeps.map((substep: string, subIndex: number) => (
                      <div key={subIndex} className={`flex flex-col gap-2 p-3 sm:p-4 rounded-xl bg-gray-50 border border-gray-200`}>
                        <div className="flex items-start gap-2 sm:gap-3">
                          <div className={`w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-gradient-to-r ${category.gradient} text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5`}>
                            {subIndex + 1}
                          </div>
                          <span className="text-sm sm:text-base text-gray-800 leading-relaxed font-medium">{substep}</span>
                        </div>
                      
                      {/* Impact and Difficulty */}
                      {(step.impacts?.[subIndex] || step.difficulties?.[subIndex]) && (
                        <div className="ml-7 sm:ml-9 space-y-2">
                          {step.impacts?.[subIndex] && (
                            <div className="flex items-start gap-2 text-xs sm:text-sm">
                              <span className="text-green-600 font-semibold flex-shrink-0">Impact:</span>
                              <span className="text-gray-700 leading-relaxed">{step.impacts[subIndex]}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Progress Indicator */}
            {isCurrent && (
              <div className="mt-4 sm:mt-6">
                <div className={`h-1 sm:h-2 bg-gradient-to-r ${category.gradient} rounded-full animate-pulse shadow-md`}></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="block lg:hidden">
        <div className="flex justify-center relative z-10 px-4">
          <div 
            className={`bg-white rounded-2xl sm:rounded-3xl shadow-lg border-2 p-4 sm:p-6 w-full max-w-md cursor-pointer transition-all duration-500 ${
              isCurrent 
                ? 'border-4 border-blue-500 shadow-xl bg-gradient-to-br from-blue-50 to-white' 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
            }`}
            onClick={() => onToggleExpanded(stepIndex)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-full flex items-center justify-center text-2xl sm:text-3xl shadow-md transition-all duration-300 ${
                isCurrent 
                  ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg` 
                  : 'bg-gray-100'
              }`}>
                {step.icon}
              </div>
              <div className="text-right">
                <div className={`text-xs font-bold px-2 sm:px-3 py-1 rounded-full shadow-sm mb-1 ${
                  isCurrent 
                    ? `bg-gradient-to-r ${category.gradient} text-white` 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  Mission {step.id}
                </div>
                <div className="text-xs text-gray-500">
                  {step.substeps.length} tasks
                </div>
              </div>
            </div>
            
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 leading-tight">
              {step.title}
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
              {step.description}
            </p>
            
            <div className="text-center mb-3">
              <div className={`inline-flex items-center text-xs sm:text-sm font-medium transition-colors ${
                isCurrent ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {isExpanded ? 'Show Missions' : 'Hide Missions'}
                <ArrowDown className={`ml-1 w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </div>
            </div>
            
            {isExpanded || (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Mission Tasks:</h4>
                <div className="space-y-3">
                  {step.substeps.map((substep: string, subIndex: number) => (
                    <div key={subIndex} className="flex flex-col gap-2 p-3 rounded-lg bg-gray-50">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className={`w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-gradient-to-r ${category.gradient} text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5`}>
                          {subIndex + 1}
                        </div>
                        <span className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">{substep}</span>
                      </div>
                      
                      {/* Impact and Difficulty - Mobile */}
                      {(step.impacts?.[subIndex] || step.difficulties?.[subIndex]) && (
                        <div className="ml-6 sm:ml-7 space-y-1">
                          {step.impacts?.[subIndex] && (
                            <div className="flex items-start gap-1 text-xs">
                              <span className="text-green-600 font-semibold flex-shrink-0">Impact:</span>
                              <span className="text-gray-600 leading-relaxed">{step.impacts[subIndex]}</span>
                            </div>
                          )}

                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {isCurrent && (
              <div className="mt-4">
                <div className={`h-1 bg-gradient-to-r ${category.gradient} rounded-full animate-pulse`}></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default StepCard;