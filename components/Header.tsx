
import React from 'react';
import { PlateIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <PlateIcon className="w-10 h-10 text-brand-primary mr-3" />
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark tracking-tight">
            Bollams’ Kitchen
          </h1>
          <p className="text-sm text-center text-brand-text -mt-1">Authentic South Indian Delights</p>
        </div>
      </div>
    </header>
  );
};
