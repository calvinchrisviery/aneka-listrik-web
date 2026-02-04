
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

export const Hero: React.FC = () => {
  return (
    <section id="home" className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-${SITE_CONFIG.colors.heroBg} scroll-mt-20`}>
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[120px]" />
        <div 
          className="absolute inset-0" 
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm font-semibold mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          {SITE_CONFIG.hero.badge}
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          {SITE_CONFIG.hero.titleMain} <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">
            {SITE_CONFIG.hero.titleGradient}
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10">
          {SITE_CONFIG.hero.description}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#products"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            Lihat Katalog Produk
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 transition-all transform hover:scale-105 flex items-center justify-center"
          >
            Hubungi Kami
          </a>
        </div>

        <div className="mt-20 animate-bounce">
          <a href="#products" className="text-slate-500 hover:text-white transition-colors">
            <ChevronDown className="w-8 h-8 mx-auto" />
          </a>
        </div>
      </div>
    </section>
  );
};
