"use client";

import React from "react";
import Image from "next/image";

const products = [
  {
    title: "Landing Pages de Alta Conversão",
    description: "Criamos páginas focadas em resultados, otimizadas para carregar em milissegundos e converter cada visitante.",
    image: "https://pagedone.io/asset/uploads/1688025668.png",
    tag: "Mais Popular"
  },
  {
    title: "Gestão de Tráfego Pago",
    description: "Estratégias avançadas em Meta Ads e Google Ads para trazer o público certo para o seu negócio.",
    image: "https://pagedone.io/asset/uploads/1688029344.png",
    tag: "Performance"
  },
  {
    title: "Automações Inteligentes",
    description: "Sistemas que trabalham por você 24/7, qualificando leads e fechando vendas automaticamente.",
    image: "https://pagedone.io/asset/uploads/1688029370.png",
    tag: "Tecnologia"
  }
];

export const ProductsSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h6 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Soluções</h6>
          <h2 className="text-4xl lg:text-5xl font-bold font-manrope text-gray-900 mb-6">
            Nossos <span className="text-indigo-600">Produtos</span> & Serviços
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Oferecemos um ecossistema completo para escalar sua operação digital com máxima eficiência e retorno sobre o investimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.title} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md text-indigo-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {product.tag}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {product.description}
                </p>
                <a href="#" className="inline-flex items-center text-indigo-600 font-bold hover:gap-3 transition-all">
                  Saiba Mais
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
