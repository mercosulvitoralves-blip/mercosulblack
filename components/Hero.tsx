
import React from 'react';

const Hero: React.FC = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1600/900?grayscale&blur=2"
          alt="Construção ou reforma de uma casa moderna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="relative z-10 p-6 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tighter leading-tight animate-fade-in-down">
          <span className="text-amber-400">Black</span> November
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Tá construindo ou reformando, <span className="font-bold text-white">a hora é agora!</span>
        </p>
        <p className="mt-2 text-sm md:text-base text-gray-300 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Um mês inteiro de ofertas com gostinho de Black Friday.
        </p>
        <button
          onClick={scrollToProducts}
          className="mt-8 px-8 py-3 bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold text-lg rounded-full shadow-lg shadow-amber-500/20 transform hover:scale-105 transition-all duration-300 ease-in-out animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          Aproveitar Ofertas
        </button>
      </div>
      <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.6s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
      `}</style>
    </section>
  );
};

export default Hero;
