
import React, { useState } from 'react';
import { Menu, X, Zap, ShoppingBag, ShoppingCart, MessageCircle } from 'lucide-react';
import { NavItem } from '../types';
import { SITE_CONFIG } from '../data/config';

const navItems: NavItem[] = [
  { label: 'Beranda', href: '#home' },
  { label: 'Produk', href: '#products' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Kontak', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Area */}
          <a href="#home" className="flex items-center gap-2">
            {SITE_CONFIG.logoImage ? (
              <img 
                src={SITE_CONFIG.logoImage} 
                alt={SITE_CONFIG.brandName} 
                className="h-10 w-auto object-contain"
              />
            ) : (
              <>
                <div className={`bg-${SITE_CONFIG.colors.primary} p-1.5 rounded-lg`}>
                  <Zap className={`text-${SITE_CONFIG.colors.accent} w-5 h-5 fill-current`} />
                </div>
                <span className={`text-xl font-extrabold tracking-tight text-${SITE_CONFIG.colors.primary}`}>
                  {SITE_CONFIG.logoText} <span className={`text-${SITE_CONFIG.colors.secondary}`}>{SITE_CONFIG.logoAccent}</span>
                </span>
              </>
            )}
          </a>

          {/* Desktop Navigation & Icons */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-600 hover:text-blue-900 font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="h-6 w-px bg-slate-200" />

            {/* Social/Store Icons */}
            <div className="flex items-center gap-4">
              <a href={SITE_CONFIG.contact.tokopedia} target="_blank" title="Tokopedia" className="text-[#00AA5B] hover:scale-110 transition-transform">
                <ShoppingBag className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.contact.shopee} target="_blank" title="Shopee" className="text-[#EE4D2D] hover:scale-110 transition-transform">
                <ShoppingCart className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.contact.whatsapp} target="_blank" title="WhatsApp" className="text-[#25D366] hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center gap-3 pr-2 border-r border-slate-200">
              <a href={SITE_CONFIG.contact.whatsapp} target="_blank" className="text-[#25D366]">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2 rounded-md">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-4">
          <div className="space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-2 text-slate-600 font-medium border-b border-slate-50"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6 pt-2">
            <a href={SITE_CONFIG.contact.tokopedia} target="_blank" className="flex items-center gap-2 text-[#00AA5B] font-bold text-sm">
              <ShoppingBag className="w-5 h-5" /> Tokopedia
            </a>
            <a href={SITE_CONFIG.contact.shopee} target="_blank" className="flex items-center gap-2 text-[#EE4D2D] font-bold text-sm">
              <ShoppingCart className="w-5 h-5" /> Shopee
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
