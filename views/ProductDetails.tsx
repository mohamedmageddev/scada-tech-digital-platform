import React from 'react';
import { ArrowRight, CheckCircle, Package, ArrowLeft, Send } from 'lucide-react';
import { Language, Product } from '../types';
import { TRANSLATIONS } from '../constants';

interface ProductDetailsProps {
  product: Product;
  lang: Language;
  onBack: () => void;
  onBuy: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, lang, onBack, onBuy }) => {
  const isRTL = lang === 'ar';
  const tStore = TRANSLATIONS[lang].store;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 font-medium transition-colors"
        >
          {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          {lang === 'en' ? 'Back to Store' : 'العودة للمتجر'}
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Section */}
            <div className="h-96 lg:h-auto bg-gray-100 relative">
               <img 
                 src={product.image} 
                 alt={lang === 'en' ? product.title_en : product.title_ar} 
                 className="w-full h-full object-cover"
               />
               <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-gray-800 shadow-sm flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  {lang === 'en' ? 'Digital Product' : 'منتج رقمي'}
               </div>
            </div>

            {/* Info Section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
               <div className="mb-6">
                 <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                   {lang === 'en' ? product.title_en : product.title_ar}
                 </h1>
                 {product.showPrice ? (
                   <div className="text-2xl font-black text-blue-700">${product.price}</div>
                 ) : (
                   <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold">
                     {tStore.customPrice}
                   </div>
                 )}
               </div>
               
               <div className="prose prose-blue max-w-none text-gray-600 mb-10 leading-relaxed">
                 <p className="whitespace-pre-line">{lang === 'en' ? product.description_en : product.description_ar}</p>
                 <p className="mt-4">{lang === 'en' 
                    ? 'Includes full documentation, installation support, and integrated technical and software support.' 
                    : 'يشمل التوثيق الكامل، ودعم التثبيت، ودعم فني وبرمجي متكامل.'}
                 </p>
               </div>

               <div className="space-y-4 mb-10">
                 <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>{lang === 'en' ? 'Instant Delivery' : 'تسليم فوري'}</span>
                 </div>
                 <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>{lang === 'en' ? '24/7 Technical Support' : 'دعم فني على مدار الساعة'}</span>
                 </div>
               </div>

               <button 
                 onClick={() => onBuy(product)}
                 className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
               >
                 {tStore.requestQuote}
                 <Send className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
               </button>

               <p className="text-center text-xs text-gray-400 mt-4">
                 {lang === 'en' ? 'Our sales team will contact you shortly.' : 'سيتواصل معك فريق المبيعات قريباً.'}
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;