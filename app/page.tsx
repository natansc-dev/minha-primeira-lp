"use client";

import { Navbar } from "./_components/Navbar";
import { HeroSection } from "./_components/HeroSection";
import { ProductsSection } from "./_components/ProductsSection";
import { ProcessesSection } from "./_components/ProcessesSection";
import { BouncyCardsFeatures } from "./_components/BouncyCardFeatures";
import { PricingSection } from "./_components/PricingSection";
import { TestimonialsSection } from "./_components/TestimonialsSection";
import { FAQSection } from "./_components/FAQSection";
import { CTASection } from "./_components/CTASection";
import { FooterSection } from "./_components/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      <div className="flex flex-col">
        <HeroSection />
        
        <div id="produtos">
          <ProductsSection />
        </div>
        
        <div id="processos">
          <ProcessesSection />
        </div>
        
        <div className="bg-white">
          <BouncyCardsFeatures />
        </div>
        
        <div id="precos">
          <PricingSection />
        </div>
        
        <div id="depoimentos">
          <TestimonialsSection />
        </div>
        
        <div id="faq">
          <FAQSection />
        </div>
        
        <CTASection />
      </div>
      
      <FooterSection />
    </main>
  );
}
