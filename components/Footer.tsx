
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Youtube, Instagram, Send, CheckCircle } from 'lucide-react';
import { Language, CMSContent } from '../types';

interface FooterProps {
  lang: Language;
  cmsContent?: CMSContent[];
}

const Footer: React.FC<FooterProps> = ({ lang, cmsContent }) => {
  const isRTL = lang === 'ar';
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Helper to get CMS value safely
  const getCms = (key: string, fallback: string = '#') => {
    const item = cmsContent?.find(i => i.key === key);
    if (!item) return fallback;
    return (lang === 'en' ? item.value_en : item.value_ar) || item.value_en || fallback;
  };

  const footerLogoUrl = cmsContent?.find(c => c.key === 'footer_logo')?.[lang === 'en' ? 'value_en' : 'value_ar'];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const content = {
    en: {
      brandName: 'SCADA TECH',
      description: 'Empowering businesses with secure, scalable, and innovative digital solutions.',
      services: 'Services',
      company: 'Company',
      contact: 'Contact',
      web: 'Web Development',
      mobile: 'Mobile Apps',
      cloud: 'Cloud Hosting',
      security: 'Cybersecurity',
      about: 'About Us',
      careers: 'Careers',
      blog: 'Blog',
      privacy: 'Privacy Policy',
      rights: 'Scada Tech Digital Services. All rights reserved.',
      address: 'Republic of Egypt - Minia',
      newsletter: 'Newsletter',
      newsletterDesc: 'Subscribe to get the latest news and updates.',
      subscribe: 'Subscribe',
      subscribedMsg: 'Subscribed Successfully!',
      enterEmail: 'Enter your email'
    },
    ar: {
      brandName: 'سكاد تيك',
      description: 'تمكين الشركات بحلول رقمية آمنة وقابلة للتطوير ومبتكرة.',
      services: 'خدماتنا',
      company: 'الشركة',
      contact: 'تواصل معنا',
      web: 'تطوير الويب',
      mobile: 'تطبيقات الجوال',
      cloud: 'الاستضافة السحابية',
      security: 'الأمن السيبراني',
      about: 'من نحن',
      careers: 'الوظائف',
      blog: 'المدونة',
      privacy: 'سياسة الخصوصية',
      rights: 'سكاد تيك للخدمات الرقمية. جميع الحقوق محفوظة.',
      address: 'جمهورية مصر العربية - المنيا',
      newsletter: 'القائمة البريدية',
      newsletterDesc: 'اشترك للحصول على آخر الأخبار والتحديثات.',
      subscribe: 'اشتراك',
      subscribedMsg: 'تم الاشتراك بنجاح!',
      enterEmail: 'أدخل بريدك الإلكتروني'
    }
  };

  const t = content[lang];

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-white rounded-xl shadow-lg shadow-blue-500/10">
                {footerLogoUrl ? (
                    <img src={footerLogoUrl} alt="Scada Tech" className="h-10 w-auto object-contain" />
                ) : (
                    /* Official Shield Logo SVG Reconstruction (Mini Version) */
                    <svg viewBox="0 0 100 100" className="w-10 h-10 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M50 8 L88 28 V52 C88 78 50 94 50 94 C50 94 12 78 12 52 V28 L50 8 Z" fill="none" stroke="#1e3a8a" strokeWidth="4" />
                      <path d="M68 32 H42 V50 H62 V68 H36" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="68" cy="32" r="6" fill="#0ea5e9" />
                      <circle cx="36" cy="68" r="6" fill="#0ea5e9" />
                    </svg>
                )}
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">{t.brandName}</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={getCms('social_facebook')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors" title="Facebook"><Facebook className="h-5 w-5" /></a>
              <a href={getCms('social_twitter')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-100 transition-colors" title="X (Twitter)">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href={getCms('social_linkedin')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors" title="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              <a href={getCms('social_youtube')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-colors" title="YouTube"><Youtube className="h-5 w-5" /></a>
              <a href={getCms('social_instagram')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-600 transition-colors" title="Instagram"><Instagram className="h-5 w-5" /></a>
              <a href={getCms('social_telegram')} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors" title="Telegram"><Send className="h-5 w-5 -rotate-45 translate-y-0.5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">{t.services}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary">{t.web}</a></li>
              <li><a href="#" className="hover:text-primary">{t.mobile}</a></li>
              <li><a href="#" className="hover:text-primary">{t.cloud}</a></li>
              <li><a href="#" className="hover:text-primary">{t.security}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">{t.company}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary">{t.about}</a></li>
              <li><a href="#" className="hover:text-primary">{t.careers}</a></li>
              <li><a href="#" className="hover:text-primary">{t.blog}</a></li>
              <li><a href="#" className="hover:text-primary">{t.privacy}</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-200">{t.contact}</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>{t.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                  <div className="flex flex-col gap-1" dir="ltr">
                    <span className={isRTL ? "text-right" : ""}>+20 112 933 8784</span>
                    <span className={isRTL ? "text-right" : ""}>+20 102 634 3822</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>info@scadaatech.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-2 text-gray-200">{t.newsletter}</h4>
              <p className="text-xs text-gray-400 mb-3">{t.newsletterDesc}</p>
              <form onSubmit={handleSubscribe} className="relative">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.enterEmail}
                  className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded-lg pl-4 pr-12 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                />
                <button 
                  type="submit"
                  className={`absolute top-1 bottom-1 ${isRTL ? 'left-1' : 'right-1'} bg-primary hover:bg-blue-600 text-white rounded px-3 flex items-center justify-center transition-colors`}
                  title={t.subscribe}
                >
                  {subscribed ? <CheckCircle className="h-4 w-4" /> : <Send className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />}
                </button>
              </form>
              {subscribed && <p className="text-green-500 text-xs mt-2">{t.subscribedMsg}</p>}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} {t.rights}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
