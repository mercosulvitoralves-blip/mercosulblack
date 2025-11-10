
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

const products: Product[] = [
  {
    id: 1,
    name: 'Janela de Alumínio Suprema',
    category: 'Janelas',
    discount: 'Até 30% OFF',
    imageUrl: 'https://picsum.photos/seed/window1/400/300',
  },
  {
    id: 2,
    name: 'Porta Pivotante de Madeira',
    category: 'Portas',
    discount: 'Imperdível',
    imageUrl: 'https://picsum.photos/seed/door1/400/300',
  },
  {
    id: 3,
    name: 'Portão de Garagem Basculante',
    category: 'Portões',
    discount: '40% OFF',
    imageUrl: 'https://picsum.photos/seed/gate1/400/300',
  },
   {
    id: 4,
    name: 'Janela Veneziana 6 Folhas',
    category: 'Janelas',
    discount: '25% OFF',
    imageUrl: 'https://picsum.photos/seed/window2/400/300',
  },
  {
    id: 5,
    name: 'Porta de Correr com Puxador',
    category: 'Portas',
    discount: 'Leve Agora',
    imageUrl: 'https://picsum.photos/seed/door2/400/300',
  },
  {
    id: 6,
    name: 'Kit Porta e Janela para Sala',
    category: 'Kits',
    discount: 'Oferta Especial',
    imageUrl: 'https://picsum.photos/seed/kit1/400/300',
  },
];

const FeaturedProducts: React.FC = () => {
  return (
    <section id="products" className="py-16 md:py-24 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Ofertas Selecionadas</h2>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            Produtos escolhidos a dedo para transformar o seu projeto. Qualidade e design com preços que você nunca viu.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
