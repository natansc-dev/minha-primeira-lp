"use client";

import React from "react";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-violet-100/50 rounded-full blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-bold mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
              Líder em Conversão Digital
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold font-manrope text-gray-900 leading-tight mb-6">
              O novo padrão para <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-violet-600">
                Negócios Modernos
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Transforme sua presença digital com landing pages de alta performance projetadas para converter visitantes em clientes fiéis.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button className="bg-indigo-600 text-white rounded-full font-bold py-4 px-10 text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95">
                Começar Agora
              </button>
              <button className="bg-white text-gray-700 border border-gray-200 rounded-full font-bold py-4 px-10 text-lg hover:bg-gray-50 transition-all active:scale-95">
                Ver Portfólio
              </button>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                Configuração Rápida
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                Sem Taxas Ocultas
              </div>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200">
              <Image 
                src="/imagem-hero.png" 
                alt="Dashboard MinhaLP" 
                width={800} 
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            {/* Elementos flutuantes decorativos */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-tighter">Conversão</p>
                  <p className="text-lg font-bold text-gray-900">+42% este mês</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
