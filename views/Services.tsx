
import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, Service } from '../types';
import { Monitor, Shield, Server, Wifi, Brain, Smartphone, Cloud, Briefcase, Database, GraduationCap, ChevronRight } from 'lucide-react';

interface ServicesProps {
  lang: Language;
  onNavigate: (page: string) => void;
  services: Service[];
}

const Services: React.FC<ServicesProps> = ({ lang, onNavigate, services }) => {
  const isRTL = lang === 'ar';

  const getIcon = (type: string) => {
    switch (type) {
      case 'web': return <Monitor className="h-8 w-8" />;
      case 'mobile': return <Smartphone className="h-8 w-8" />;
      case 'cloud': return <Cloud className="h-8 w-8" />;
      case 'network': return <Wifi className="h-8 w-8" />;
      case 'security': return <Shield className="h-8 w-8" />;
      case 'ai': return <Brain className="h-8 w-8" />;
      case 'consulting': return <Briefcase className="h-8 w-8" />;
      case 'data': return <Database className="h-8 w-8" />;
      case 'training': return <GraduationCap className="h-8 w-8" />;
      default: return <Server className="h-8 w-8" />;
    }
  };

  return (
    <div className="py-24 bg-[#fcfcfd] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 relative">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em]">
             {isRTL ? 'حلولنا التقنية' : 'Technical Solutions'}
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-6">
            {TRANSLATIONS[lang].sections.latestServices}
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto font-medium">
            {lang === 'en' 
              ? 'Browse our catalog of professional digital services designed to scale your business.' 
              : 'تصفح قائمة خدماتنا الرقمية المصممة خصيصاً لتنمية أعمالك.'}
          </p>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 blur-[100px] -z-10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.filter(s => s.status === 'active').map((service) => (
            <div key={service.id} className="bg-white rounded-[2.5rem] p-10 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 {getIcon(service.icon)}
              </div>
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {isRTL ? service.title_ar : service.title_en}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-1 font-medium">
                {isRTL ? service.description_ar : service.description_en}
              </p>
              <div className="pt-8 border-t border-gray-50 mt-auto">
                <button 
                  onClick={() => onNavigate('contact')}
                  className="w-full px-6 py-4 bg-gray-900 hover:bg-blue-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-gray-200"
                >
                  {lang === 'en' ? 'Start Project' : 'ابدأ مشروعك'}
                  <ChevronRight className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
