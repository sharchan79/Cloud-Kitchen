
import React, { useState } from 'react';
import type { IMenuCategory } from '../types';

interface CategoryTabsProps {
  categories: IMenuCategory[];
  categoryRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ categories, categoryRefs }) => {
  const [activeTab, setActiveTab] = useState(categories[0]?.id || 0);

  const handleTabClick = (index: number, categoryId: number) => {
    setActiveTab(categoryId);
    categoryRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest'
    });
  };

  return (
    <nav className="sticky top-[76px] md:top-[85px] bg-white/80 backdrop-blur-md shadow-sm z-10">
      <div className="container mx-auto px-4">
        <div className="flex space-x-2 md:space-x-4 overflow-x-auto py-3 no-scrollbar">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => handleTabClick(index, category.id)}
              className={`whitespace-nowrap px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-200 ${
                activeTab === category.id
                  ? 'bg-brand-primary text-white shadow'
                  : 'text-brand-text hover:bg-brand-bg'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
