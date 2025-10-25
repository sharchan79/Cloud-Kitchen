
import React, { useState, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { MenuCategory } from './components/MenuCategory';
import { CategoryTabs } from './components/CategoryTabs';
import { Cart } from './components/Cart';
import { MobileCartBar } from './components/MobileCartBar';
import { MENU_DATA } from './constants';
import type { IMenuCategory, ICartItem, IMenuItem } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<ICartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleAddToCart = (item: IMenuItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const totalCartItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);


  return (
    <div className="font-sans text-brand-text">
      <Header />
      <CategoryTabs categories={MENU_DATA} categoryRefs={categoryRefs} />
      
      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          <div className="flex-grow lg:w-3/5 xl:w-2/3 space-y-12">
            {MENU_DATA.map((category: IMenuCategory, index) => (
              <div key={category.id} ref={el => categoryRefs.current[index] = el}>
                <MenuCategory 
                  category={category} 
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>

          <aside className="hidden lg:block lg:w-2/5 xl:w-1/3">
            <div className="sticky top-28">
               <Cart 
                  cartItems={cartItems} 
                  onUpdateQuantity={handleUpdateQuantity}
                  total={cartTotal}
               />
            </div>
          </aside>
        </div>
      </main>

      <MobileCartBar 
        totalItems={totalCartItems}
        totalPrice={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {isCartOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsCartOpen(false)}>
          <div 
            className="fixed bottom-0 left-0 right-0 h-[90vh] bg-brand-bg rounded-t-2xl shadow-2xl p-4 flex flex-col transform transition-transform duration-300 ease-in-out"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-brand-dark">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-gray-800">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
             <Cart 
                cartItems={cartItems} 
                onUpdateQuantity={handleUpdateQuantity}
                total={cartTotal}
                isMobile={true}
             />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
