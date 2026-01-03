"use client";

import React, { useState } from "react";
import Image from "next/image";

const faqData = [
  {
    id: "one",
    question: "Como criar uma conta?",
    answer: "Para criar uma conta, clique no botão 'Começar Agora' ou 'Cadastre-se', preencha o formulário de registro com suas informações pessoais e clique em 'Criar conta'. Verifique seu endereço de e-mail se necessário e faça login para começar a usar a plataforma."
  },
  {
    id: "two",
    question: "A plataforma é segura?",
    answer: "Nossa plataforma utiliza criptografia de ponta a ponta e segue os mais rigorosos padrões de segurança para garantir que seus dados e transações estejam sempre protegidos."
  },
  {
    id: "three",
    question: "Como posso redefinir minha senha?",
    answer: "Na página de login, clique em 'Esqueci minha senha'. Enviaremos um link de recuperação para o seu e-mail cadastrado, onde você poderá definir uma nova credencial com segurança."
  },
  {
    id: "four",
    question: "Quais são as formas de pagamento?",
    answer: "Aceitamos os principais cartões de crédito, Pix e boleto bancário. Para planos corporativos, também oferecemos faturamento via nota faturada."
  }
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<string | null>("one");

  const toggleAccordion = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center items-center gap-x-16 gap-y-5 xl:gap-28 lg:flex-row lg:justify-between max-lg:max-w-2xl mx-auto max-w-full">
          <div className="w-full lg:w-1/2">
            <Image
              src="https://pagedone.io/asset/uploads/1696230182.png"
              alt="FAQ Seção"
              width={600}
              height={400}
              className="w-full rounded-2xl shadow-xl object-cover"
            />
          </div>
          <div className="w-full lg:w-1/2 text-manrope">
            <div className="lg:max-w-xl">
              <div className="mb-6 lg:mb-16">
                <h6 className="text-lg text-center font-medium text-indigo-600 mb-2 lg:text-left uppercase tracking-widest">
                  FAQ
                </h6>
                <h2 className="text-4xl text-center font-bold text-gray-900 leading-13 mb-5 lg:text-left">
                  Dúvidas <span className="text-indigo-600">Frequentes</span>
                </h2>
              </div>
              <div className="accordion-group">
                {faqData.map((item) => (
                  <div
                    key={item.id}
                    className={`accordion pb-6 mb-6 border-b border-solid border-gray-100 ${
                      openIndex === item.id ? "active" : ""
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className={`accordion-toggle group inline-flex items-center justify-between text-xl font-normal leading-8 text-gray-600 w-full transition duration-500 hover:text-indigo-600 ${
                        openIndex === item.id ? "text-indigo-600 font-semibold" : ""
                      }`}
                    >
                      <h5 className="text-left">{item.question}</h5>
                      <svg
                        className={`text-gray-900 transition duration-500 group-hover:text-indigo-600 ${
                          openIndex === item.id ? "text-indigo-600 rotate-180" : ""
                        }`}
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M16.5 8.25L12.4142 12.3358C11.7475 13.0025 11.4142 13.3358 11 13.3358C10.5858 13.3358 10.2525 13.0025 9.58579 12.3358L5.5 8.25"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </button>
                    <div
                      className={`accordion-content w-full px-0 overflow-hidden pr-4 transition-all duration-500 ${
                        openIndex === item.id ? "max-h-[300px] mt-4 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-base font-normal text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
