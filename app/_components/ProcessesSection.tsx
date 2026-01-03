"use client";

import React from "react";

const processes = [
  {
    title: "Diagnóstico",
    description: "Analisamos seu mercado e concorrentes para identificar as melhores oportunidades de crescimento.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
    ),
    color: "bg-blue-600"
  },
  {
    title: "Estratégia",
    description: "Definimos o funil de vendas ideal e o posicionamento que trará os leads mais qualificados.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
    ),
    color: "bg-indigo-600"
  },
  {
    title: "Execução",
    description: "Desenvolvimento da Landing Page e ativação das campanhas de tráfego com foco em conversão.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
    ),
    color: "bg-violet-600"
  },
  {
    title: "Otimização",
    description: "Monitoramento constante de dados para escalar o que funciona e ajustar o que for preciso.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    ),
    color: "bg-emerald-600"
  }
];

export const ProcessesSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h6 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Metodologia</h6>
          <h2 className="text-4xl lg:text-5xl font-bold font-manrope text-gray-900 mb-6">
            Nossos <span className="text-indigo-600">Processos</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Uma jornada clara e estruturada do primeiro contato à escala do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {processes.map((step, index) => (
            <div 
              key={index}
              className="group bg-white p-10 rounded-3xl border border-gray-100 hover:border-indigo-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 relative"
            >
              <div className="absolute top-6 right-6 text-gray-100 text-6xl font-black group-hover:text-indigo-50 transition-colors pointer-events-none">
                0{index + 1}
              </div>
              
              <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg relative z-10`}>
                {step.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                {step.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Saiba detalhes
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
