"use client";

import React from "react";
import Link from "next/link";

export const FooterSection = () => {
  return (
    <footer className="w-full py-16 bg-gray-50 border-t border-gray-100 mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center mb-6">
              <span className="text-2xl font-bold font-manrope text-gray-900">
                Minha<span className="text-indigo-600">LP</span>
              </span>
            </Link>
            <p className="text-gray-500 leading-relaxed text-base">
              Ajudamos empresas a crescerem de forma estruturada através de tecnologia e marketing de alta performance.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Empresa</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Carreiras</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Contatos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Serviços</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Landing Pages</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Tráfego Pago</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">CRM & Automação</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Consultoria</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Suporte</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Privacidade</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} MinhaLP. Todos os direitos reservados.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
              <span className="sr-only">Twitter</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.444 4.834a7.52 7.52 0 01-2.189.6a3.817 3.817 0 001.676-2.107 7.625 7.625 0 01-2.42.925 3.812 3.812 0 00-6.492 3.475A10.812 10.812 0 011.64 3.16a3.812 3.812 0 001.18 5.084 3.8 3.8 0 01-1.724-.477v.048a3.813 3.813 0 003.056 3.738 3.8 3.8 0 01-1.72.065 3.813 3.813 0 003.56 2.645A7.643 7.643 0 010 16.273a10.776 10.776 0 005.84 1.71c7.01 0 10.844-5.807 10.844-10.844 0-.165-.004-.33-.012-.494a7.747 7.747 0 001.904-1.97z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
              <span className="sr-only">Instagram</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
              <span className="sr-only">Facebook</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V7.734c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.625h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
