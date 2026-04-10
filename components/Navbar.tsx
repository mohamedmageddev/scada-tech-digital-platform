
import React, { useState } from 'react';
import { Menu, X, Globe, User, LogIn } from 'lucide-react';
import { Language, CMSContent } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onNavigate: (page: string) => void;
  cmsContent?: CMSContent[];
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, isLoggedIn, onLoginClick, onNavigate, cmsContent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const toggleLang = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  // Get dynamic logo if available
  const logoUrl = cmsContent?.find(c => c.key === 'brand_logo')?.[lang === 'en' ? 'value_en' : 'value_ar'];

  // Reordered Navigation Items
  const navItems = [
    { label: t.home, value: 'home' },
    { label: t.about, value: 'about' },
    { label: t.services, value: 'services' },
    { label: t.products, value: 'products' },
    { label: t.blog, value: 'blog' },
    { label: t.education, value: 'education' },
    { label: t.contact, value: 'contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="flex items-center gap-3">
               {logoUrl ? (
                 <img src={logoUrl} alt="Scada Tech" className="h-12 w-auto object-contain" />
               ) : (
                 /* Official Shield Logo SVG Reconstruction */
                 <svg viewBox="0 0 100 100" className="w-12 h-12 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Outer Shield with subtle Gradient effect via SVG paths */}
                    <path d="M50 8 L88 28 V52 C88 78 50 94 50 94 C50 94 12 78 12 52 V28 L50 8 Z" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="3" />
                    
                    {/* The Integrated Circuit Path / S Shape Logic */}
                    <path d="M68 32 H42 V50 H62 V68 H36" stroke="#1e3a8a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M68 32 H42 V50 H62 V68 H36" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
                    
                    {/* Nodes (Circles) in Tech Blue/Cyan */}
                    <circle cx="68" cy="32" r="5" fill="#0ea5e9" stroke="#1e3a8a" strokeWidth="1.5" />
                    <circle cx="36" cy="68" r="5" fill="#0ea5e9" stroke="#1e3a8a" strokeWidth="1.5" />
                    <circle cx="42" cy="50" r="4" fill="#007bff" stroke="#1e3a8a" strokeWidth="1" />
                    <circle cx="62" cy="50" r="4" fill="#007bff" stroke="#1e3a8a" strokeWidth="1" />
                    
                    {/* Corner Tech Nodes */}
                    <circle cx="50" cy="8" r="3.5" fill="#1e3a8a" />
                    <circle cx="88" cy="28" r="3.5" fill="#1e3a8a" />
                    <circle cx="12" cy="28" r="3.5" fill="#1e3a8a" />
                    
                    {/* Connecting Circuit Details */}
                    <line x1="12" y1="28" x2="36" y2="40" stroke="#1e3a8a" strokeWidth="1.5" opacity="0.3" />
                    <line x1="88" y1="28" x2="64" y2="40" stroke="#1e3a8a" strokeWidth="1.5" opacity="0.3" />
                  </svg>
               )}
                <div className={`flex flex-col ${lang === 'ar' ? 'items-end' : 'items-start'}`}>
                  <span className="font-bold text-2xl text-blue-900 tracking-tight leading-none font-sans uppercase">
                    {lang === 'en' ? 'SCADA TECH' : 'سكاد تيك'}
                  </span>
                  <span className="text-xs font-bold text-gray-500 tracking-widest uppercase mt-0.5">
                    {lang === 'en' ? 'Digital Services' : 'للخدمات الرقمية'}
                  </span>
                </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className="text-gray-600 hover:text-primary-dark px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}

            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            <button
              onClick={toggleLang}
              className="flex items-center text-gray-600 hover:text-primary gap-1"
            >
              <Globe className="h-4 w-4" />
              <span className="text-sm font-medium">{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              onClick={onLoginClick}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition-all ${
                isLoggedIn
                  ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  : 'bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoggedIn ? <User className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              <span>{isLoggedIn ? t.portal : t.login}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-4">
             <button
              onClick={toggleLang}
              className="text-gray-600"
            >
              <span className="text-sm font-bold">{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              >
                {item.label}
              </button>
            ))}
             <button
              onClick={() => {
                onLoginClick();
                setIsOpen(false);
              }}
              className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-primary hover:bg-blue-50"
            >
              {isLoggedIn ? t.portal : t.login}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
