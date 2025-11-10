
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group">
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
        <div className="absolute top-0 right-0 m-3 px-3 py-1 bg-amber-500 text-gray-900 text-sm font-bold rounded-full">
          {product.discount}
        </div>
         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
      </div>
      <div className="p-6">
        <p className="text-sm text-amber-400 uppercase tracking-wider">{product.category}</p>
        <h3 className="text-xl font-bold mt-1 mb-4 h-16">{product.name}</h3>
        <button className="w-full py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-amber-500 hover:text-gray-900 transition-colors duration-300">
          Ver Detalhes
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
