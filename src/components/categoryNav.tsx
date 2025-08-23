import React from 'react';
import type { CategoryNavProps } from './types';

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, activeCategory, onCategoryClick }) => {
  return (
    <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-start overflow-x-auto space-x-3 px-2 sm:justify-center">
          <div className="inline-flex bg-gray-100 rounded-2xl p-2 my-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className={`relative flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${category.gradient} text-white shadow-md`
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white hover:shadow-md'
                }`}
              >
                {category.icon}
                <div className="text-left">
                  <div className="font-bold text-sm">{category.name}</div>
                  <div className="text-xs opacity-80">{category.steps.length} steps</div>
                </div>
                               
                {/* Active indicator */}
                {activeCategory === category.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;