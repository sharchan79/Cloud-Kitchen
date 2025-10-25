
import React from 'react';
import { MenuItemCard } from './MenuItemCard';
import type { IMenuCategory, IMenuItem } from '../types';

interface MenuCategoryProps {
  category: IMenuCategory;
  onAddToCart: (item: IMenuItem) => void;
}

export const MenuCategory: React.FC<MenuCategoryProps> = ({ category, onAddToCart }) => {
  return (
    <section>
      <h2 className="font-serif text-3xl font-bold text-brand-dark mb-2">{category.name}</h2>
      {category.description && <p className="text-md text-brand-text mb-6">{category.description}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
};
