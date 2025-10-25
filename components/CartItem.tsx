
import React from 'react';
import type { ICartItem } from '../types';

interface CartItemProps {
  item: ICartItem;
  onUpdateQuantity: (itemId: number, newQuantity: number) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-grow pr-4">
        <p className="font-semibold text-brand-dark">{item.name}</p>
        <p className="text-sm text-brand-text">₹{item.price}</p>
      </div>
      <div className="flex items-center space-x-2 border rounded-lg">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="px-3 py-1 text-brand-primary font-bold text-lg"
        >
          -
        </button>
        <span className="px-2 font-medium">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="px-3 py-1 text-brand-primary font-bold text-lg"
        >
          +
        </button>
      </div>
      <p className="w-16 text-right font-semibold text-brand-dark">
        ₹{item.price * item.quantity}
      </p>
    </div>
  );
};
