
import React from 'react';
import { CheckCircle2, Factory, ShieldCheck, Truck } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

export const About: React.FC = () => {
  const stats = [
    { icon: <Factory className="w-6 h-6" />, label: "Spesialis Panel", desc: "Komponen Industri" },
    { icon: <ShieldCheck className="w-6 h-6" />, label: "Kualitas Terjamin", desc: "Standar Keamanan" },
    { icon: <Truck className="w-6 h-6" />, label: "Pengiriman Cepat", desc: "Seluruh Indonesia" },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className={`text-3xl font-extrabold text-${SITE_CONFIG.colors.primary} mb-6`}>
              {SITE_CONFIG.about.title}
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              {SITE_CONFIG.about.description}
            </p>
            <div className="space-y-4 mb-8">
              {SITE_CONFIG.about.features.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className={`w-6 h-6 text-${SITE_CONFIG.colors.secondary} shrink-0`} />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-900 rounded-xl">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{stat.label}</h4>
                  <p className="text-sm text-slate-500">{stat.desc}</p>
                </div>
              </div>
            ))}
            <div className="relative mt-4 h-48 rounded-2xl overflow-hidden hidden lg:block">
              <img 
                src={SITE_CONFIG.hero.imageAbout} 
                alt="Industrial Work" 
                className="w-full h-full object-cover grayscale opacity-50"
              />
              <div className={`absolute inset-0 bg-${SITE_CONFIG.colors.primary}/40 flex items-center justify-center`}>
                <span className="text-white font-black text-2xl tracking-widest uppercase">Kualitas Industri</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
