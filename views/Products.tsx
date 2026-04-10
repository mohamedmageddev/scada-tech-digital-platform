import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, Product } from '../types';
import { Package, ArrowRight } from 'lucide-react';

interface ProductsProps {
  lang: Language;
  onProductSelect?: (id: string) => void;
  products?: Product[];
}

const Products: React.FC<ProductsProps> = ({ lang, onProductSelect, products = [] }) => {
  const isRTL = lang === 'ar';
  const tStore = TRANSLATIONS[lang].store;

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {TRANSLATIONS[lang].nav.products}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {lang === 'en' 
              ? 'Explore our cutting-edge hardware and software products designed for enterprise needs.' 
              : 'استكشف منتجاتنا من الأجهزة والبرمجيات المتطورة المصممة لاحتياجات المؤسسات.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group">
              <div className="h-64 overflow-hidden relative bg-gray-100">
                 <img 
                    src={product.image} 
                    alt={lang === 'en' ? product.title_en : product.title_ar} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                    {lang === 'en' ? 'Enterprise' : 'نظام مؤسسي'}
                 </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2 text-blue-600">
                   <Package className="h-5 w-5" />
                   <span className="text-xs font-bold uppercase tracking-wider">{lang === 'en' ? 'Software Solution' : 'حل برمجي متكامل'}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {isRTL ? product.title_ar : product.title_en}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1 line-clamp-3 whitespace-pre-line font-bold">
                  {isRTL ? product.description_ar : product.description_en}
                </p>
                
                <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between">
                    <div className="text-blue-700 font-black text-lg">
                       {product.showPrice ? `${product.price}$` : tStore.customPrice}
                    </div>
                    <button 
                      onClick={() => onProductSelect && onProductSelect(product.id)}
                      className="flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors group/btn"
                    >
                        {tStore.viewDetails}
                        <ArrowRight className={`h-4 w-4 transition-transform group-hover/btn:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;