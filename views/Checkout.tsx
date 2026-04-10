
import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Send, User } from 'lucide-react';
import { Language, Product } from '../types';

interface CheckoutProps {
  product: Product;
  lang: Language;
  onBack: () => void;
  onComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ product, lang, onBack, onComplete }) => {
  const isRTL = lang === 'ar';
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct Email Data
    const productName = lang === 'en' ? product.title_en : product.title_ar;
    const subject = `New Quote Request: ${productName}`;
    
    const body = `
New Quote Request / طلب عرض سعر جديد
------------------------------------------------
Product (المنتج): ${productName}

Customer Details (بيانات العميل):
Name (الاسم): ${formData.name}
Company (الشركة): ${formData.company}
Phone (الهاتف): ${formData.phone}
Email (البريد): ${formData.email}

Notes (ملاحظات):
${formData.notes}
    `.trim();

    // Recipients
    const toEmail = 'info@scadaatech.com';
    const ccEmail = 'osman.arafat@scadaatech.com';

    // Trigger Mailto
    window.location.href = `mailto:${toEmail}?cc=${ccEmail}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Show Success UI
    setStep('success');
    setTimeout(() => {
        onComplete();
    }, 4000);
  };

  if (step === 'success') {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {lang === 'en' ? 'Opening Email Client...' : 'جاري فتح البريد الإلكتروني...'}
                </h2>
                <p className="text-gray-600 mb-6">
                    {lang === 'en' 
                     ? 'Please send the generated email to complete your request. Our team will contact you shortly.'
                     : 'يرجى إرسال البريد الإلكتروني الذي تم إنشاؤه لإكمال طلبك. سيتواصل معك فريقنا قريباً.'}
                </p>
                <div className="animate-pulse text-blue-600 text-sm font-medium">
                    {lang === 'en' ? 'Redirecting...' : 'جاري التحويل...'}
                </div>
            </div>
        </div>
      );
  }

  const inputClasses = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-black font-bold transition-all";
  const nameInputClasses = `w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-black font-bold transition-all`;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium transition-colors"
            >
            {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            {lang === 'en' ? 'Back' : 'رجوع'}
            </button>
            <div className="text-sm font-semibold text-gray-500">
                {lang === 'en' ? 'Request Quotation' : 'طلب عرض سعر'}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Order Summary Sidebar */}
            <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                        {lang === 'en' ? 'Selected Product' : 'المنتج المختار'}
                    </h3>
                    <div className="flex items-start gap-3 mb-4">
                        <img src={product.image} className="w-16 h-16 rounded-lg object-cover bg-gray-100" alt={lang === 'en' ? product.title_en : product.title_ar} />
                        <div>
                            <h4 className="text-sm font-bold text-gray-800 line-clamp-2">{lang === 'en' ? product.title_en : product.title_ar}</h4>
                            <p className="text-xs text-gray-500 mt-1">Enterprise License</p>
                        </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-800 leading-relaxed">
                        {lang === 'en' 
                          ? 'You are requesting a price quote for this product. Clicking submit will open your email client.' 
                          : 'أنت تطلب عرض سعر لهذا المنتج. بالضغط على إرسال سيتم فتح تطبيق البريد الإلكتروني لديك.'}
                    </div>
                </div>
            </div>

            {/* Main Form Area */}
            <div className="md:col-span-2">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">{lang === 'en' ? 'Your Information' : 'بياناتك'}</h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{lang === 'en' ? 'Full Name' : 'الاسم بالكامل'}</label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        name="name" 
                                        required 
                                        className={nameInputClasses}
                                        onChange={handleInputChange} 
                                    />
                                    <User className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-2.5 h-5 w-5 text-gray-400`} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{lang === 'en' ? 'Company Name' : 'اسم الشركة'}</label>
                                <input type="text" name="company" className={inputClasses} onChange={handleInputChange} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}</label>
                                <input type="email" name="email" required className={inputClasses} onChange={handleInputChange} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{lang === 'en' ? 'Phone Number' : 'رقم الهاتف'}</label>
                                <input type="tel" name="phone" required className={inputClasses} onChange={handleInputChange} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">{lang === 'en' ? 'Additional Notes' : 'ملاحظات إضافية'}</label>
                            <textarea name="notes" rows={4} className={inputClasses} onChange={handleInputChange}></textarea>
                        </div>

                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors mt-6 flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]">
                            {lang === 'en' ? 'Submit Quote Request' : 'إرسال طلب عرض السعر'}
                            <Send className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
