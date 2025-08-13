import React, { useState, useEffect } from 'react';
import { Target } from 'lucide-react';
import Header from './header';
import CategoryNav from './categoryNav';
import StepCard from './stepcard';
import TimelineDot from './timelinedot';
import ProgressSummary from './progresssummary';
import { scaleData, salesBoosterSteps } from './data';
import type { Category } from './types';

const App: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<'Scaling' | 'salesBooster'>('Scaling');
  const [activeCategory, setActiveCategory] = useState<string>('foundation');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  // Calculate total steps across all categories for scaling
  const totalSteps = scaleData.categories.reduce((sum, category) => sum + category.steps.length, 0);

  const getCurrentCategory = () => {
    return scaleData.categories.find(cat => cat.id === activeCategory) || scaleData.categories[0];
  };

  // Track scroll position
  useEffect(() => {
    const handleScroll = (): void => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      const scrollProgress = scrollY / (documentHeight - windowHeight);
      
      if (activeTopic === 'Scaling') {
        const currentCategory = getCurrentCategory();
        const totalSteps = currentCategory.steps.length;
        const newStep = Math.floor(scrollProgress * totalSteps);
        const clampedStep = Math.max(0, Math.min(newStep, totalSteps - 1));
        setCurrentStep(clampedStep);
      } else {
        const totalSteps = salesBoosterSteps.length;
        const newStep = Math.floor(scrollProgress * totalSteps);
        const clampedStep = Math.max(0, Math.min(newStep, totalSteps - 1));
        setCurrentStep(clampedStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory, activeTopic]);

  const toggleExpanded = (stepIndex: number): void => {
    setExpandedStep(expandedStep === stepIndex ? null : stepIndex);
  };

  const handleCategoryClick = (categoryId: string): void => {
    setActiveCategory(categoryId);
    setCurrentStep(0);
    setExpandedStep(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getHeaderProps = () => {
    if (activeTopic === 'Scaling') {
      return {
        title: scaleData.title,
        subtitle: scaleData.subtitle,
        features: scaleData.features
      };
    } else {
      return {
        title: 'Sales Booster Journey',
        subtitle: 'Master the Art of Sales Excellence',
        features: [
          'Strategic Sales Framework',
          'Customer Profiling & Segmentation', 
          'Advanced Sales Techniques'
        ]
      };
    }
  };

  const currentCategory = getCurrentCategory();

  // Calculate overall step index for scaling
  const getOverallStepIndex = () => {
    if (activeTopic === 'salesBooster') {
      return currentStep + 1;
    }
    const currentCategoryIndex = scaleData.categories.findIndex(cat => cat.id === activeCategory);
    let stepsBefore = 0;
    for (let i = 0; i < currentCategoryIndex; i++) {
      stepsBefore += scaleData.categories[i].steps.length;
    }
    return stepsBefore + currentStep + 1;
  };

  // Create mock category for Sales Booster
  const salesBoosterCategory: Category = {
    id: 'salesBooster',
    name: 'Sales Booster',
    description: 'Master the Art of Sales Excellence',
    icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
    color: 'blue',
    gradient: 'from-blue-600 to-purple-600',
    steps: salesBoosterSteps
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header 
        {...getHeaderProps()}
        activeTopic={activeTopic}
        onTabChange={setActiveTopic}
      />
      
      {activeTopic === 'Scaling' && (
        <>
          <CategoryNav 
            categories={scaleData.categories}
            activeCategory={activeCategory}
            onCategoryClick={handleCategoryClick}
          />

          {/* Category Description */}
          <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <div className={`inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${currentCategory.gradient} text-white shadow-xl mb-4 sm:mb-6`}>
                <div className="text-lg sm:text-xl lg:text-2xl flex-shrink-0">{currentCategory.icon}</div>
                <div className="text-left">
                  <h2 className="text-base sm:text-lg lg:text-2xl font-bold">{currentCategory.name} Phase</h2>
                  <p className="text-sm sm:text-base lg:text-lg opacity-90">{currentCategory.description}</p>
                </div>
              </div>
            </div>

            {/* Roadmap Steps */}
            <div className="relative">
              {/* Central Timeline - Desktop */}
              <div className={`hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 sm:w-1 bg-gradient-to-b ${currentCategory.gradient} rounded-full opacity-30`}></div>
              
              {currentCategory.steps.map((step, stepIndex) => {
                const isCurrent = currentStep === stepIndex;
                const isExpanded = expandedStep === stepIndex;
                const isLeft = stepIndex % 2 === 0;
                
                return (
                  <div key={stepIndex} className="relative mb-6 sm:mb-8 lg:mb-12 xl:mb-20">
                    <StepCard
                      step={step}
                      stepIndex={stepIndex}
                      isCurrent={isCurrent}
                      isExpanded={isExpanded}
                      category={currentCategory}
                      isLeft={isLeft}
                      onToggleExpanded={toggleExpanded}
                    />
                    
                    <TimelineDot
                      stepIndex={stepIndex}
                      currentStep={currentStep}
                      category={currentCategory}
                      isLastStep={stepIndex === currentCategory.steps.length - 1}
                    />
                  </div>
                );
              })}
            </div>

            <ProgressSummary 
              currentStepIndex={getOverallStepIndex()}
              totalSteps={totalSteps}
              currentStep={currentCategory.steps[currentStep]}
              category={currentCategory}
              title="Overall Roadmap"
            />
          </div>
        </>
      )}

      {activeTopic === 'salesBooster' && (
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
          {/* Roadmap Steps */}
          <div className="relative">
            {/* Central Timeline - Desktop */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 sm:w-1 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full opacity-30"></div>
            
            {salesBoosterSteps.map((step, stepIndex) => {
              const isCurrent = currentStep === stepIndex;
              const isExpanded = expandedStep === stepIndex;
              const isLeft = stepIndex % 2 === 0;
              
              return (
                <div key={stepIndex} className="relative mb-6 sm:mb-8 lg:mb-12 xl:mb-20">
                  <StepCard
                    step={step}
                    stepIndex={stepIndex}
                    isCurrent={isCurrent}
                    isExpanded={isExpanded}
                    category={salesBoosterCategory}
                    isLeft={isLeft}
                    onToggleExpanded={toggleExpanded}
                  />
                  
                  <TimelineDot
                    stepIndex={stepIndex}
                    currentStep={currentStep}
                    category={salesBoosterCategory}
                    isLastStep={stepIndex === salesBoosterSteps.length - 1}
                  />
                </div>
              );
            })}
          </div>

          <ProgressSummary 
            currentStepIndex={currentStep + 1}
            totalSteps={salesBoosterSteps.length}
            currentStep={salesBoosterSteps[currentStep]}
            category={salesBoosterCategory}
            title="Sales Booster"
          />
        </div>
      )}
    </div>
  );
};

export default App;