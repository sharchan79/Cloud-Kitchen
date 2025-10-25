
import React from 'react';
import type { ICartItem } from '../types';
import { CartItem } from './CartItem';
import { EmptyCartIcon } from './icons';

interface CartProps {
  cartItems: ICartItem[];
  onUpdateQuantity: (itemId: number, newQuantity: number) => void;
  total: number;
  isMobile?: boolean;
}

export const Cart: React.FC<CartProps> = ({ cartItems, onUpdateQuantity, total, isMobile = false }) => {
  const containerClasses = isMobile 
    ? "flex-grow flex flex-col h-full" 
    : "bg-white rounded-lg shadow-lg p-6 flex flex-col h-auto";

  return (
    <div className={containerClasses}>
      {!isMobile && <h2 className="text-2xl font-bold text-brand-dark border-b pb-4 mb-4">Your Order</h2>}
      
      {cartItems.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-center text-brand-text py-10">
          <EmptyCartIcon className="w-24 h-24 text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold">Your cart is empty</h3>
          <p className="mt-2 text-sm">Add delicious items from the menu to get started!</p>
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto -mr-3 pr-3 space-y-4">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} onUpdateQuantity={onUpdateQuantity} />
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="mt-auto pt-6 border-t">
          <div className="flex justify-between items-center text-lg font-semibold text-brand-dark">
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-sm text-gray-500 mt-1">
            <span>Taxes & Charges</span>
            <span>As applicable</span>
          </div>
          <button className="w-full bg-brand-secondary text-white py-3 mt-6 rounded-lg font-bold text-lg hover:bg-brand-primary transition-colors duration-200 shadow-lg">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};
