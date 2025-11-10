
import React from 'react';

const DoorWindowIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/>
        <path d="M2 20h20"/>
        <path d="M14 12v.01"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-center items-center">
        <div className="flex items-center gap-3">
            <DoorWindowIcon className="w-8 h-8 text-amber-500" />
            <span className="text-xl md:text-2xl font-bold tracking-wider text-white">
            Mercosul Portas e Janelas
            </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
