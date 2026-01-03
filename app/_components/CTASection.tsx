"use client";

import React from "react";

export const CTASection = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:py-14 lg:px-20 p-10 rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 flex items-center justify-between flex-col lg:flex-row shadow-2xl relative overflow-hidden">
          {/* Elementos decorativos */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-64 h-64 bg-indigo-900/20 rounded-full blur-3xl"></div>
          
          <div className="block text-center mb-8 lg:text-left lg:mb-0 relative z-10 w-full lg:w-2/3">
            <h2 className="font-manrope text-4xl text-white font-bold mb-4 leading-tight">
              Pronto para transformar seu negócio?
            </h2>
            <p className="text-xl text-indigo-100 font-medium">
              Entre em contato conosco hoje mesmo e descubra como nossas soluções podem acelerar seu crescimento.
            </p>
          </div>
          
          <div className="relative z-10">
            <a
              href="#"
              className="flex items-center gap-3 bg-white hover:bg-indigo-50 rounded-full shadow-xl text-lg text-indigo-600 font-bold py-4 px-10 transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Falar com Especialista
              <svg
                width="20"
                height="20"
                viewBox="0 0 19 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.75 7L16.4167 7M11.8333 12.5L16.6852 7.64818C16.9907 7.34263 17.1435 7.18985 17.1435 7C17.1435 6.81015 16.9907 6.65737 16.6852 6.35182L11.8333 1.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
