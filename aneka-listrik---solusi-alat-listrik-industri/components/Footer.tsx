
import React from 'react';
import { Zap, MapPin, Phone, Mail, ShoppingBag, ShoppingCart, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            
            {/* Logo Area */}
            <div className="flex items-center gap-2 mb-6">
              {SITE_CONFIG.logoImage ? (
                <img 
                  src={SITE_CONFIG.logoImage} 
                  alt={SITE_CONFIG.brandName} 
                  className="h-10 w-auto object-contain brightness-0 invert" 
                />
              ) : (
                <>
                  <div className="bg-blue-600 p-1.5 rounded-lg">
                    <Zap className={`text-${SITE_CONFIG.colors.accent} w-5 h-5 fill-current`} />
                  </div>
                  <span className="text-xl font-extrabold tracking-tight text-white uppercase">
                    {SITE_CONFIG.brandName}
                  </span>
                </>
              )}
            </div>

            <p className="max-w-sm mb-6 leading-relaxed">
              Partner terpercaya Anda untuk kebutuhan komponen panel listrik industri. Menyediakan produk berkualitas dari brand-brand ternama dengan harga bersahabat.
            </p>
            
            {/* Store & Social Icons */}
            <div className="flex gap-4">
              <a href={SITE_CONFIG.contact.tokopedia} target="_blank" title="Tokopedia" className="p-2.5 bg-white/5 hover:bg-[#00AA5B] hover:text-white rounded-full transition-all">
                <ShoppingBag className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.contact.shopee} target="_blank" title="Shopee" className="p-2.5 bg-white/5 hover:bg-[#EE4D2D] hover:text-white rounded-full transition-all">
                <ShoppingCart className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.contact.whatsapp} target="_blank" title="WhatsApp" className="p-2.5 bg-white/5 hover:bg-[#25D366] hover:text-white rounded-full transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Navigasi</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Beranda</a></li>
              <li><a href="#products" className="hover:text-blue-400 transition-colors">Katalog Produk</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kontak Cepat</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};
