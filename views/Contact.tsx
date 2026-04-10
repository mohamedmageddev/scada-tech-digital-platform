import React, { useState } from 'react';
import { Language, CMSContent } from '../types';
import { Mail, Phone, MapPin, Send, CheckCircle, Smartphone } from 'lucide-react';

interface ContactProps {
  lang: Language;
  cmsContent: CMSContent[];
}

const Contact: React.FC<ContactProps> = ({ lang, cmsContent }) => {
  const isRTL = lang === 'ar';
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Helper to get CMS value
  const getCms = (key: string, fallback: string) => {
    const item = cmsContent.find(i => i.key === key);
    return item ? (lang === 'en' ? item.value_en : item.value_ar) : fallback;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    setTimeout(() => {
      const toEmail = 'info@scadaatech.com';
      const ccEmails = 'osman.arafat@scadaatech.com,apptech2050@gmail.com';
      const subject = `Contact Inquiry: ${formData.name}`;
      
      const body = `
New Contact Inquiry
------------------------------------------------
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Message:
${formData.message}
      `.trim();

      window.location.href = `mailto:${toEmail}?cc=${ccEmails}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 8000);
    }, 1200);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tighter">
            {lang === 'ar' ? 'نحن هنا لمساعدتك، أرسل لنا رسالتك وسنقوم بالرد في أقرب وقت.' : 'We are here to help, send us your message and we will reply soon.'}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-bold">
            {lang === 'ar' 
              ? 'فريق سكاد تيك متاح دائماً للإجابة على استفساراتكم التقنية والبرمجية.' 
              : 'Scada Tech team is always available to answer your technical and software inquiries.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start gap-5">
              <div className="bg-blue-100 p-5 rounded-2xl text-primary">
                <MapPin className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 mb-2 text-2xl">{lang === 'en' ? 'Our Location' : 'عنواننا'}</h3>
                <p className="text-gray-600 text-xl font-bold leading-relaxed">
                  {getCms('contact_address', lang === 'en' ? 'Republic of Egypt - Minia' : 'مصر، المنيا')}
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start gap-5">
              <div className="bg-orange-100 p-5 rounded-2xl text-accent">
                <Phone className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 mb-3 text-2xl">{lang === 'en' ? 'Phone Numbers' : 'أرقام الهواتف'}</h3>
                <div className="space-y-3 text-gray-700 text-xl font-bold" dir="ltr">
                  <p className="flex items-center gap-2 hover:text-blue-600 transition-colors">+20 112 933 8784</p>
                  <p className="flex items-center gap-2 hover:text-blue-600 transition-colors">+20 102 634 3822</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-8 border-b border-gray-100 pb-6">
                {lang === 'ar' ? 'أرسل لنا استفسارك' : 'Send us your inquiry'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 px-2">
                      {lang === 'en' ? 'Full Name' : 'الاسم بالكامل'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 px-2">
                      {lang === 'en' ? 'Phone Number' : 'رقم الهاتف'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 px-2">
                    {lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 px-2">
                    {lang === 'ar' ? 'سجل رسالتك' : 'Register your message'}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 font-bold resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-3 py-5 px-6 rounded-2xl font-black text-sm uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all transform active:scale-95"
                >
                  {status === 'submitting' ? (
                    lang === 'en' ? 'Processing...' : 'جاري المعالجة...'
                  ) : (
                    <>
                      <Send className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                      {lang === 'en' ? 'Submit Now' : 'إرسال الآن'}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;