
import React from 'react';
import { CartIcon } from './icons';

interface MobileCartBarProps {
  totalItems: number;
  totalPrice: number;
  onOpenCart: () => void;
}

export const MobileCartBar: React.FC<MobileCartBarProps> = ({ totalItems, totalPrice, onOpenCart }) => {
  if (totalItems === 0) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-transparent z-30">
        <button 
            onClick={onOpenCart}
            className="w-full flex justify-between items-center bg-brand-secondary text-white p-4 rounded-xl shadow-2xl transform transition-transform hover:scale-105"
        >
            <div className="flex items-center">
                <CartIcon className="w-6 h-6 mr-3"/>
                <span className="font-bold">{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
            </div>
            <div className="flex items-center">
                <span className="font-bold text-lg mr-3">₹{totalPrice.toFixed(2)}</span>
                <span className="font-semibold">View Cart</span>
            </div>
        </button>
    </div>
  );
};
