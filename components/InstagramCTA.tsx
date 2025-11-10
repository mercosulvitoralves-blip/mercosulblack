
import React from 'react';

const InstagramIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
);


const InstagramCTA: React.FC = () => {
  return (
    <section className="bg-gray-900 py-16 md:py-20">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 p-8 md:p-12 rounded-lg shadow-2xl text-gray-900">
            <InstagramIcon className="w-16 h-16 mx-auto mb-4"/>
            <h2 className="text-3xl md:text-4xl font-extrabold">Garanta os descontos em primeira mão!</h2>
            <p className="mt-4 text-lg font-medium">
                Siga nosso Instagram e não perca nenhuma oferta relâmpago e conteúdo exclusivo da nossa Black November.
            </p>
            <a
                href="https://instagram.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block px-10 py-3 bg-white text-gray-900 font-bold text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
                Acompanhar no Instagram
            </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramCTA;
