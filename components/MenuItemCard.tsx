
import React from 'react';
import type { IMenuItem } from '../types';
import { AddIcon } from './icons';

interface MenuItemCardProps {
  item: IMenuItem;
  onAddToCart: (item: IMenuItem) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex transform transition-shadow duration-300 hover:shadow-xl">
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-brand-dark">{item.name}</h3>
        <p className="text-sm text-brand-text mt-1 flex-grow">{item.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-lg font-semibold text-brand-dark">₹{item.price}</p>
          <button
            onClick={() => onAddToCart(item)}
            className="flex items-center bg-brand-primary text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-brand-secondary transition-colors duration-200 shadow hover:shadow-md"
          >
            <AddIcon className="w-4 h-4 mr-2" />
            Add
          </button>
        </div>
      </div>
      <img
        src={item.image}
        alt={item.name}
        className="w-28 h-auto object-cover md:w-36"
      />
    </div>
  );
};
