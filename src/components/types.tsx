export interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  substeps: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  steps: RoadmapStep[];
}

export interface RoadmapData {
  title: string;
  subtitle: string;
  features: string[];
  categories: Category[];
}

// Component Props
export interface HeaderProps {
  title: string;
  subtitle: string;
  features: string[];
  activeTopic?: 'Scaling' | 'salesBooster';
  onTabChange?: (topic: 'Scaling' | 'salesBooster') => void;
}

export interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  onCategoryClick: (categoryId: string) => void;
}

export interface ProgressOverviewProps {
  currentStep: number;
  totalSteps: number;
  category: Category;
}

export interface StepCardProps {
  step: RoadmapStep;
  stepIndex: number;
  isCurrent: boolean;
  isExpanded: boolean;
  category: Category;
  isLeft: boolean;
  onToggleExpanded: (stepIndex: number) => void;
}

export interface TimelineDotProps {
  stepIndex: number;
  currentStep: number;
  category: Category;
  isLastStep: boolean;
}

export interface ProgressSummaryProps {
  currentStepIndex: number;
  totalSteps: number;
  currentStep: RoadmapStep;
  category: Category;
  title: string;
}