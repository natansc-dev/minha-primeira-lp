"use client";

import React from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Ricardo Nelson",
    role: "CEO na Slack",
    text: "A MinhaLP transformou completamente nossa forma de captar leads. A conversão subiu 42% em apenas 3 meses.",
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
  },
  {
    name: "Ana Johnson",
    role: "Gerente de Produto",
    text: "A velocidade da página e a clareza do design fizeram toda a diferença na nossa última campanha de lançamento.",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
  },
  {
    name: "Liana Carter",
    role: "Diretora de Marketing",
    text: "O suporte é impecável e a entrega superou todas as nossas expectativas. Recomendo fortemente para qualquer empresa.",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60"
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h6 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Depoimentos</h6>
          <h2 className="text-4xl lg:text-5xl font-bold font-manrope text-gray-900 mb-6">
            O que nossos <span className="text-indigo-600">Clientes</span> dizem
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Resultados reais para empresas que confiam em nossa especialidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div 
              key={index}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-50 transition-all duration-500 relative group"
            >
              <div className="absolute top-8 right-8 text-indigo-100 group-hover:text-indigo-200 transition-colors">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              </div>
              
              <p className="text-gray-600 italic text-lg leading-relaxed mb-8 relative z-10">
                &quot;{item.text}&quot;
              </p>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shadow-md">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
