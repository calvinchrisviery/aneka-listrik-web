
import React from 'react';
import { ShoppingCart, MessageCircle, ArrowUpRight, Tag } from 'lucide-react';
import { Product } from '../types';
import { SITE_CONFIG } from '../data/config';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Product Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-3 py-1 bg-blue-900/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>
        
        {/* Price Section */}
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-1.5 rounded bg-${SITE_CONFIG.colors.secondary}/10 text-${SITE_CONFIG.colors.secondary}`}>
            <Tag className="w-4 h-4" />
          </div>
          <span className={`text-xl font-black text-${SITE_CONFIG.colors.secondary}`}>
            {product.price}
          </span>
        </div>

        <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2">
          {product.description}
        </p>

        {/* Action Buttons - Pushed to bottom */}
        <div className="mt-auto space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {/* Tokopedia */}
            <a
              href={product.tokopediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3 py-2 bg-[#00AA5B] hover:bg-[#008f4c] text-white text-xs font-bold rounded-lg transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Tokopedia
            </a>

            {/* Shopee */}
            <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-3 py-2 bg-[#EE4D2D] hover:bg-[#d13f23] text-white text-xs font-bold rounded-lg transition-colors"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Shopee
            </a>
          </div>

          {/* WhatsApp */}
          <a
            href={product.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full px-4 py-2.5 bg-white text-[#25D366] border border-[#25D366] hover:bg-[#25D366] hover:text-white text-sm font-bold rounded-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Tanya Stok (WA)
          </a>
        </div>
      </div>
    </div>
  );
};
