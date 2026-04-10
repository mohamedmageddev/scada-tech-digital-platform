
import React from 'react';
import { Mail, Phone, Facebook, Linkedin, Youtube, Instagram, Send, MessageCircle } from 'lucide-react';
import { Language, CMSContent } from '../types';

interface TopBarProps {
  lang: Language;
  cmsContent?: CMSContent[];
}

const TopBar: React.FC<TopBarProps> = ({ lang, cmsContent }) => {
  const isRTL = lang === 'ar';
  
  const getCms = (key: string, fallback: string = '#') => {
    const item = cmsContent?.find(i => i.key === key);
    if (!item) return fallback;
    return (lang === 'en' ? item.value_en : item.value_ar) || item.value_en || fallback;
  };

  return (
    <div className="bg-gray-900 text-gray-300 py-2.5 border-b border-white/5 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider">
          
          {/* Contact Info */}
          <div className="flex items-center gap-6">
            <a href="tel:+201129338784" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5 text-blue-500" />
              <span dir="ltr">+20 112 933 8784</span>
            </a>
            <a href="mailto:info@scadaatech.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5 text-blue-500" />
              <span className="lowercase">info@scadaatech.com</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 border-l border-white/10 pl-4 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-4">
            <a href={getCms('social_facebook')} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors" title="Facebook">
              <Facebook className="h-3.5 w-3.5" />
            </a>
            <a href={getCms('social_twitter')} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="X (Twitter)">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href={getCms('social_youtube')} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors" title="YouTube">
              <Youtube className="h-3.5 w-3.5" />
            </a>
            <a href={getCms('social_instagram')} target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors" title="Instagram">
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a href={getCms('social_linkedin')} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" title="LinkedIn">
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a href="https://wa.me/201129338784" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors" title="WhatsApp">
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <a href={getCms('social_telegram')} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" title="Telegram">
              <Send className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TopBar;
