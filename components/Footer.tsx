
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700">
      <div className="container mx-auto px-6 py-6 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Mercosul Portas e Janelas. Todos os direitos reservados.</p>
        <p className="text-sm mt-1">Ofertas válidas durante o mês de Novembro ou enquanto durarem os estoques.</p>
      </div>
    </footer>
  );
};

export default Footer;
