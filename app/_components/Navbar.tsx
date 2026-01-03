"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold font-manrope text-gray-900">
              Minha<span className="text-indigo-600">LP</span>
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Início</Link>
            <Link href="#produtos" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Produtos</Link>
            <Link href="#processos" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Processos</Link>
            <Link href="#depoimentos" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Depoimentos</Link>
            <Link href="#faq" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">FAQ</Link>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://wa.me/seunumeroaqui"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-600 text-white rounded-full font-bold py-2.5 px-6 text-sm hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 active:scale-95"
            >
              WhatsApp
            </a>
            
            <button className="lg:hidden text-gray-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
