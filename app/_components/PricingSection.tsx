"use client";

import React from "react";

const plans = [
  {
    name: "Plano Starter",
    price: "R$ 0",
    period: "/mês",
    description: "Ideal para quem está começando e quer validar sua ideia.",
    features: [
      "Landing Page Padrão",
      "Suporte via Email",
      "Hospedagem Básica",
      "Domínio Próprio"
    ],
    cta: "Começar Grátis",
    highlight: false
  },
  {
    name: "Plano Business",
    price: "R$ 497",
    period: "/mês",
    description: "Para empresas que já faturam e precisam escalar vendas.",
    features: [
      "Landing Page Personalizada",
      "Gestão de Tráfego",
      "Suporte Prioritário",
      "Integração com CRM",
      "Dashboards em Tempo Real"
    ],
    cta: "Escolher Business",
    highlight: true
  },
  {
    name: "Plano Enterprise",
    price: "Sob Consulta",
    period: "",
    description: "Soluções customizadas para grandes operações e escala.",
    features: [
      "Estrutura Multi-Página",
      "Consultoria de Estratégia",
      "Rede de Servidores Dedicada",
      "Time de Atendimento Exclusivo",
      "Integrações de API Sob Medida"
    ],
    cta: "Falar com Consultor",
    highlight: false
  }
];

export const PricingSection = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute top-0 w-full h-[500px] bg-indigo-600 -z-10 skew-y-1 origin-top-left scale-110"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-center mb-16 relative z-10">
          <h6 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Investimento</h6>
          <h2 className="text-4xl lg:text-5xl font-bold font-manrope text-white mb-6">
            Planos de <span className="text-indigo-200">Preços</span>
          </h2>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto opacity-80">
            Escolha o plano ideal para a fase atual do seu negócio e acelere seus resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`flex flex-col p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-4 ${
                plan.highlight 
                ? "bg-white shadow-2xl scale-105 border-4 border-indigo-400 relative z-20" 
                : "bg-white/95 backdrop-blur-md shadow-xl border border-gray-100 relative z-10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold px-5 py-2 rounded-full uppercase tracking-tighter shadow-lg">
                  Mais Recomendado
                </div>
              )}
              
              <div className="mb-8 border-b border-gray-100 pb-8 text-center sm:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center sm:justify-start">
                  <span className="text-4xl font-black text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 ml-2 font-medium">{plan.period}</span>
                </div>
                <p className="text-gray-500 mt-4 text-sm leading-relaxed">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-10 grow">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-gray-600 font-medium">
                    <svg className="w-5 h-5 text-indigo-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-full font-bold text-lg transition-all active:scale-95 shadow-lg ${
                  plan.highlight 
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
